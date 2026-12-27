/** Shared by the form (instant feedback) and the API (source of truth). */
export const businessTypes = {
  distributor: { en: "Distributor", ta: "விநியோகஸ்தர்" },
  wholesaler: { en: "Wholesaler", ta: "மொத்த வியாபாரி" },
  retailer: { en: "Retailer", ta: "சில்லறை வியாபாரி" },
  supermarket: { en: "Supermarket", ta: "சூப்பர் மார்க்கெட்" },
  grocery: { en: "Grocery Store", ta: "மளிகைக் கடை" },
  horeca: { en: "Hotel or Restaurant", ta: "ஹோட்டல் அல்லது உணவகம்" },
  other: { en: "Other", ta: "மற்றவை" },
} as const;

export const fields = ["fullName", "businessName", "mobile", "email", "state", "city", "businessType", "orderQuantity", "message"] as const;
export type Field = (typeof fields)[number];
export type EnquiryKind = "business" | "contact";
export type EnquiryValues = Record<Field, string>;
export type FieldError = "required" | "mobile" | "email" | "long" | "choice";

export const requiredFields: Record<EnquiryKind, readonly Field[]> = {
  business: ["fullName", "businessName", "mobile", "email", "state", "city", "businessType", "orderQuantity"],
  contact: ["fullName", "mobile", "email", "message"],
};

export function readValues(input: unknown): EnquiryValues {
  const src = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  return Object.fromEntries(fields.map((f) => [f, typeof src[f] === "string" ? (src[f] as string).trim() : ""])) as EnquiryValues;
}

export function validate(kind: EnquiryKind, v: EnquiryValues): Partial<Record<Field, FieldError>> {
  const errors: Partial<Record<Field, FieldError>> = {};
  for (const f of fields) {
    if (!v[f]) {
      if (requiredFields[kind].includes(f)) errors[f] = "required";
    } else if (v[f].length > (f === "message" ? 2000 : 160)) errors[f] = "long";
  }
  const digits = v.mobile.replace(/\D/g, "").length;
  if (!errors.mobile && v.mobile && (!/^\+?[\d\s()-]+$/.test(v.mobile) || digits < 10 || digits > 15)) errors.mobile = "mobile";
  if (!errors.email && v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = "email";
  if (!errors.businessType && v.businessType && !(v.businessType in businessTypes)) errors.businessType = "choice";
  return errors;
}
