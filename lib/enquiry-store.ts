import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import { businessTypes, type EnquiryKind, type EnquiryValues } from "./enquiry";
import type { Lang } from "./i18n";

export type Enquiry = EnquiryValues & { kind: EnquiryKind; lang: Lang };

const globalPool = globalThis as unknown as { enquiryPool?: Pool };
const pool = () => (globalPool.enquiryPool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 5000 }));

/** Returns false when no storage is configured. Throws when storage is configured but fails. */
export async function storeEnquiry(e: Enquiry): Promise<boolean> {
  const row = [e.kind, e.lang, e.fullName, e.mobile, e.email, e.businessName || null, e.state || null, e.city || null, e.businessType || null, e.orderQuantity || null, e.message || null];
  if (process.env.DATABASE_URL) {
    await pool().query(
      `INSERT INTO enquiries (kind, lang, full_name, mobile, email, business_name, state, city, business_type, order_quantity, message)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      row,
    );
    return true;
  }
  if (process.env.NODE_ENV === "development") {
    // Local development without a database: keep enquiries in a git-ignored file.
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "enquiries.jsonl"), `${JSON.stringify({ at: new Date().toISOString(), ...e })}\n`);
    return true;
  }
  return false;
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Returns false when Resend is not configured. Throws when sending fails. */
export async function emailEnquiry(e: Enquiry): Promise<boolean> {
  const { RESEND_API_KEY: key, ENQUIRY_EMAIL_TO: to, ENQUIRY_EMAIL_FROM: from } = process.env;
  if (!key || !to || !from) return false;
  const rows: [string, string][] = [
    ["Name", e.fullName], ["Business", e.businessName], ["Mobile", e.mobile], ["Email", e.email], ["State", e.state], ["City", e.city],
    ["Business type", e.businessType in businessTypes ? businessTypes[e.businessType as keyof typeof businessTypes].en : ""],
    ["Expected order quantity", e.orderQuantity], ["Message", e.message],
  ];
  const filled = rows.filter(([, v]) => v);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: [to], reply_to: e.email,
      subject: `${e.kind === "business" ? "Business enquiry" : "Website enquiry"}: ${(e.businessName || e.fullName).replace(/[\r\n]+/g, " ")}`,
      text: filled.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="6">${filled.map(([k, v]) => `<tr><th align="left" valign="top">${k}</th><td>${escape(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}
