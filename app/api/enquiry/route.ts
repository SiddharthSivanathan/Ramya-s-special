import { NextResponse, type NextRequest } from "next/server";
import { readValues, validate, type EnquiryKind } from "@/lib/enquiry";
import { emailEnquiry, storeEnquiry } from "@/lib/enquiry-store";

export const runtime = "nodejs";

// Best-effort limit per server instance; put a WAF rule in front for anything stronger.
const WINDOW = 10 * 60_000, LIMIT = 8;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: NextRequest) {
  const text = await req.text();
  if (text.length > 12_000) return NextResponse.json({ error: "too_large" }, { status: 413 });
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  // Hidden field that people never see. Bots get a success they cannot learn from.
  if (body.website) return NextResponse.json({ ok: true });

  const kind: EnquiryKind = body.kind === "business" ? "business" : "contact";
  const values = readValues(body);
  const errors = validate(kind, values);
  if (Object.keys(errors).length) return NextResponse.json({ error: "invalid", errors }, { status: 422 });
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const enquiry = { ...values, kind, lang: body.lang === "ta" ? ("ta" as const) : ("en" as const) };
  const [stored, emailed] = await Promise.allSettled([storeEnquiry(enquiry), emailEnquiry(enquiry)]);
  for (const r of [stored, emailed]) if (r.status === "rejected") console.error("Enquiry delivery failed:", r.reason instanceof Error ? r.reason.message : r.reason);

  // Success only if the business can actually read it somewhere.
  const reached = [stored, emailed].some((r) => r.status === "fulfilled" && r.value);
  return reached ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "unavailable" }, { status: 503 });
}
