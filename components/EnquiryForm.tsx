"use client";

import { CircleCheck } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type HTMLInputTypeAttribute } from "react";
import { businessTypes, readValues, requiredFields, validate, type EnquiryKind, type Field, type FieldError } from "@/lib/enquiry";
import { pick, type Lang } from "@/lib/i18n";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

const states = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];
type Errors = Partial<Record<Field, FieldError>>;

export function EnquiryForm({ lang, kind }: { lang: Lang; kind: EnquiryKind }) {
  const t = pick(lang);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unavailable" | "rate_limited" | "failed">("idle");

  // "Become a Distributor" and "Wholesale Enquiry" links preselect the business type, from another page (?type=) or this one (data-business-type).
  useEffect(() => {
    const choose = (type?: string | null) => {
      const select = form.current?.elements.namedItem("businessType");
      if (type && type in businessTypes && select instanceof HTMLSelectElement) select.value = type;
    };
    choose(new URLSearchParams(window.location.search).get("type"));
    const onClick = (e: MouseEvent) => choose((e.target as Element).closest?.<HTMLElement>("[data-business-type]")?.dataset.businessType);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => { if (status === "sent") done.current?.focus(); }, [status]);

  const messages: Record<FieldError, string> = {
    required: t("Please fill this in.", "இதை நிரப்பவும்."),
    mobile: t("Enter a mobile number with at least 10 digits.", "குறைந்தது 10 இலக்க எண்ணை உள்ளிடவும்."),
    email: t("Enter an email address like name@example.com.", "name@example.com போன்ற மின்னஞ்சலை உள்ளிடவும்."),
    long: t("This is too long. Please shorten it.", "மிக நீளமாக உள்ளது. சுருக்கவும்."),
    choice: t("Choose one from the list.", "பட்டியலிலிருந்து தேர்ந்தெடுக்கவும்."),
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const found = validate(kind, readValues(raw));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return void (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...raw, kind, lang }) });
      if (res.ok) return setStatus("sent");
      const data: { errors?: Errors } = await res.json().catch(() => ({}));
      if (res.status === 422 && data.errors) { setErrors(data.errors); return setStatus("idle"); }
      setStatus(res.status === 503 ? "unavailable" : res.status === 429 ? "rate_limited" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="page-in py-10 outline-none">
        <CircleCheck className="size-14 text-leaf" strokeWidth={1.5} aria-hidden />
        <h3 className="type-1 mt-5">{t("Thank you. We have your enquiry.", "நன்றி. உங்கள் விசாரணை கிடைத்தது.")}</h3>
        <p className="lede mt-3 max-w-[44ch] text-bark-soft">{t("Someone from the team will get back to you on the number or email you gave.", "நீங்கள் கொடுத்த எண் அல்லது மின்னஞ்சலில் எங்கள் குழுவினர் தொடர்பு கொள்வார்கள்.")}</p>
        <button type="button" className="btn btn-line mt-7" onClick={() => setStatus("idle")}>{t("Send another enquiry", "மற்றொரு விசாரணை அனுப்ப")}</button>
      </div>
    );

  const wrap = (name: Field, label: string, control: (p: { id: string; name: Field; className: string; "aria-invalid"?: true; "aria-describedby"?: string; required: boolean; onChange: () => void }) => React.ReactNode, wide = false) => {
    const id = `${kind}-${name}`, err = errors[name], required = requiredFields[kind].includes(name);
    return (
      <div className={wide ? "sm:col-span-2" : ""}>
        <label htmlFor={id} className="label block">{label}{!required && <span className="font-normal text-bark-soft"> ({t("optional", "விருப்பம்")})</span>}</label>
        {control({ id, name, className: "field", "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-error` : undefined, required, onChange: () => { if (err) setErrors((x) => ({ ...x, [name]: undefined })); } })}
        {err && <p id={`${id}-error`} className="mt-1.5 text-[0.98rem] font-medium text-[#a3150b]">{messages[err]}</p>}
      </div>
    );
  };
  const input = (name: Field, label: string, autoComplete: string, type: HTMLInputTypeAttribute = "text", list?: string, wide = false) =>
    wrap(name, label, (p) => <input {...p} type={type} autoComplete={autoComplete} list={list} inputMode={type === "tel" ? "tel" : undefined} />, wide);

  const trouble = {
    unavailable: t("The form is not connected yet, so nothing was sent. Please message us on WhatsApp.", "படிவம் இன்னும் இணைக்கப்படவில்லை; எதுவும் அனுப்பப்படவில்லை. வாட்ஸ்அப்பில் செய்தி அனுப்பவும்."),
    rate_limited: t("Too many attempts. Please wait a few minutes, or message us on WhatsApp.", "பலமுறை முயன்றுள்ளீர்கள். சில நிமிடங்கள் காத்திருக்கவும் அல்லது வாட்ஸ்அப்பில் செய்தி அனுப்பவும்."),
    failed: t("That did not go through. Check your connection and try again, or message us on WhatsApp.", "அனுப்ப முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலவும் அல்லது வாட்ஸ்அப்பில் செய்தி அனுப்பவும்."),
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      {input("fullName", t("Full Name", "முழுப் பெயர்"), "name")}
      {kind === "business" && input("businessName", t("Business Name", "நிறுவனத்தின் பெயர்"), "organization")}
      {input("mobile", t("Mobile Number", "கைபேசி எண்"), "tel", "tel")}
      {input("email", t("Email Address", "மின்னஞ்சல் முகவரி"), "email", "email", undefined, kind === "contact")}
      {kind === "business" && (
        <>
          {input("state", t("State", "மாநிலம்"), "address-level1", "text", "states")}
          <datalist id="states">{states.map((s) => <option key={s} value={s} />)}</datalist>
          {input("city", t("City", "நகரம்"), "address-level2")}
          {wrap("businessType", t("Business Type", "வணிக வகை"), (p) => (
            <select {...p} defaultValue=""><option value="" disabled>{t("Choose one", "தேர்ந்தெடுக்கவும்")}</option>{Object.entries(businessTypes).map(([k, v]) => <option key={k} value={k}>{v[lang]}</option>)}</select>
          ))}
          {input("orderQuantity", t("Expected Order Quantity", "எதிர்பார்க்கும் ஆர்டர் அளவு"), "off")}
        </>
      )}
      {wrap("message", kind === "business" ? t("Additional Message", "கூடுதல் செய்தி") : t("Message", "செய்தி"), (p) => <textarea {...p} rows={kind === "contact" ? 4 : 5} />, true)}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        {(status === "unavailable" || status === "rate_limited" || status === "failed") && (
          <p role="alert" className="mb-4 border-l-2 border-[#a3150b] bg-white px-4 py-3">{trouble[status]} <a className="link" href={whatsappUrl(generalMessage(lang))} target="_blank" rel="noopener noreferrer">{t("Open WhatsApp", "வாட்ஸ்அப்பைத் திற")}</a></p>
        )}
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto sm:min-w-48">{status === "sending" ? t("Sending…", "அனுப்புகிறது…") : t("Send enquiry", "விசாரணையை அனுப்பு")}</button>
      </div>
    </form>
  );
}
