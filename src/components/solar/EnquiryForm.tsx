import { useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { business, telHref } from "@/config/business";
import { products } from "@/content/products";
import { services } from "@/content/faq";
import { useI18n, type Lang } from "@/lib/i18n";
import { openWhatsApp } from "@/lib/whatsapp";

interface EnquiryValues {
  name: string;
  mobile: string;
  area: string;
  bill: string;
  property: "residential" | "commercial";
  interest: string;
  battery: "yes" | "no" | "not-sure";
  contactMethod: "whatsapp" | "call";
  message: string;
}

function normalizeMobile(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

function schema(lang: Lang) {
  const hi = lang === "hi";
  return z.object({
    name: z.string().trim().min(2, hi ? "नाम कम से कम 2 अक्षरों का लिखें।" : "Enter at least 2 characters for the name."),
    mobile: z.string().trim().refine((value) => /^[6-9]\d{9}$/.test(normalizeMobile(value)), hi ? "10 अंकों का सही mobile नंबर डालें।" : "Enter a valid 10-digit mobile number."),
    area: z.string().trim().min(2, hi ? "इलाका या locality लिखें।" : "Enter your locality."),
    bill: z.string().trim().refine((value) => value === "" || (Number.isFinite(Number(value)) && Number(value) >= 0), hi ? "बिल संख्या में लिखें, या खाली छोड़ें।" : "Enter the bill as a number, or leave it blank."),
    property: z.enum(["residential", "commercial"]),
    interest: z.string().min(1, hi ? "किस चीज़ में रुचि है, चुनें।" : "Choose what you are interested in."),
    battery: z.enum(["yes", "no", "not-sure"]),
    contactMethod: z.enum(["whatsapp", "call"]),
    message: z.string().max(500, hi ? "सन्देश 500 अक्षरों तक रखें।" : "Keep the message within 500 characters."),
  });
}

function compose(values: EnquiryValues, lang: Lang) {
  const mobile = normalizeMobile(values.mobile);
  if (lang === "hi") {
    return `नमस्ते Mamta Green Infra Energy, मेरी enquiry:\nनाम: ${values.name}\nMobile: ${mobile}\nइलाका: ${values.area}\nमासिक बिल: ${values.bill || "नहीं बताया"}\nजगह: ${values.property === "residential" ? "घर" : "Commercial"}\nरुचि: ${values.interest}\nBattery: ${values.battery}\nसंपर्क: ${values.contactMethod === "call" ? "Call पसंद है" : "WhatsApp"}\n${values.message ? `सन्देश: ${values.message}` : ""}\nकृपया solar solution, price और subsidy की जानकारी दें।`;
  }
  return `Hello Mamta Green Infra Energy, my enquiry:\nName: ${values.name}\nMobile: ${mobile}\nLocality: ${values.area}\nMonthly bill: ${values.bill || "not shared"}\nProperty: ${values.property}\nInterest: ${values.interest}\nBattery: ${values.battery}\nPreferred contact: ${values.contactMethod}\n${values.message ? `Message: ${values.message}` : ""}\nPlease share solar options, price and subsidy information.`;
}

export function EnquiryForm({ interestDefault = "" }: { interestDefault?: string }) {
  const { t, lang } = useI18n();
  const langRef = useRef(lang);
  langRef.current = lang;
  const [ready, setReady] = useState<string | null>(null);
  const [preferCall, setPreferCall] = useState(false);

  const form = useForm<EnquiryValues>({
    defaultValues: {
      name: "",
      mobile: "",
      area: "",
      bill: "",
      property: "residential",
      interest: interestDefault,
      battery: "not-sure",
      contactMethod: "whatsapp",
      message: "",
    },
    resolver: async (values) => {
      const parsed = schema(langRef.current).safeParse(values);
      if (parsed.success) return { values: parsed.data, errors: {} };
      const errors: Record<string, { type: string; message: string }> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        if (!errors[key]) errors[key] = { type: "zod", message: issue.message };
      });
      return { values: {}, errors };
    },
  });

  const { register, handleSubmit, formState } = form;

  function onValid(values: EnquiryValues) {
    const message = compose(values, langRef.current);
    setReady(message);
    setPreferCall(values.contactMethod === "call");
    if (values.contactMethod === "whatsapp") openWhatsApp(message);
  }

  const input = "mt-1 w-full min-h-11 border border-black/15 bg-white px-3 text-base";
  const interests = [
    ...products.map((item) => t(item.title)),
    ...services.map((item) => t(item.title)),
  ];

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(onValid)} noValidate>
      <Field label={t({ hi: "नाम", en: "Name" })} error={formState.errors.name?.message} id="enq-name">
        <input id="enq-name" className={input} autoComplete="name" aria-invalid={Boolean(formState.errors.name)} {...register("name")} />
      </Field>
      <Field label={t({ hi: "Mobile नंबर", en: "Mobile number" })} error={formState.errors.mobile?.message} id="enq-mobile">
        <input id="enq-mobile" className={input} inputMode="tel" autoComplete="tel" aria-invalid={Boolean(formState.errors.mobile)} {...register("mobile")} />
      </Field>
      <Field label={t({ hi: "इलाका / Locality", en: "Area / locality" })} error={formState.errors.area?.message} id="enq-area">
        <input id="enq-area" className={input} aria-invalid={Boolean(formState.errors.area)} {...register("area")} />
      </Field>
      <Field label={t({ hi: "मासिक बिजली बिल (₹, optional)", en: "Monthly electricity bill (₹, optional)" })} error={formState.errors.bill?.message} id="enq-bill">
        <input id="enq-bill" className={input} inputMode="decimal" aria-invalid={Boolean(formState.errors.bill)} {...register("bill")} />
      </Field>
      <Field label={t({ hi: "घर या commercial", en: "Home or commercial" })} id="enq-property">
        <select id="enq-property" className={input} {...register("property")}>
          <option value="residential">{t({ hi: "घर", en: "Home" })}</option>
          <option value="commercial">{t({ hi: "Commercial", en: "Commercial" })}</option>
        </select>
      </Field>
      <Field label={t({ hi: "किसमें रुचि है", en: "Interested in" })} error={formState.errors.interest?.message} id="enq-interest">
        <select id="enq-interest" className={input} aria-invalid={Boolean(formState.errors.interest)} {...register("interest")}>
          <option value="">{t({ hi: "चुनें", en: "Choose" })}</option>
          {interests.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </Field>
      <Field label={t({ hi: "Battery backup", en: "Battery backup" })} id="enq-battery">
        <select id="enq-battery" className={input} {...register("battery")}>
          <option value="not-sure">{t({ hi: "पक्का नहीं", en: "Not sure" })}</option>
          <option value="yes">{t({ hi: "हाँ", en: "Yes" })}</option>
          <option value="no">{t({ hi: "नहीं", en: "No" })}</option>
        </select>
      </Field>
      <fieldset>
        <legend className="text-sm font-semibold">{t({ hi: "संपर्क कैसे करें", en: "Preferred contact" })}</legend>
        <label className="mr-4 mt-2 inline-flex items-center gap-2 text-sm">
          <input type="radio" value="whatsapp" {...register("contactMethod")} /> WhatsApp
        </label>
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="radio" value="call" {...register("contactMethod")} /> {t({ hi: "Call", en: "Call" })}
        </label>
      </fieldset>
      <Field label={t({ hi: "और कुछ बताना हो", en: "Anything else" })} error={formState.errors.message?.message} id="enq-message">
        <textarea id="enq-message" className={`${input} min-h-28 py-2`} {...register("message")} />
      </Field>
      <button type="submit" className="inline-flex min-h-12 items-center justify-center bg-mamta-sun px-4 text-sm font-bold text-mamta-navy">
        {t({ hi: "WhatsApp enquiry तैयार करें", en: "Prepare WhatsApp enquiry" })}
      </button>
      {ready ? (
        <div className="border border-mamta-green/30 bg-mamta-foam p-4 text-sm leading-relaxed" role="status">
          <p className="font-semibold text-mamta-forest">
            {t({
              hi: "Enquiry अभी server पर save नहीं हुई। यह सन्देश WhatsApp पर भेजने के लिए तैयार है।",
              en: "The enquiry is not saved on a server. This message is ready to send on WhatsApp.",
            })}
          </p>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-xs text-mamta-ink">{ready}</pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="inline-flex min-h-10 items-center bg-[#128C7E] px-3 text-sm font-bold text-white" onClick={() => openWhatsApp(ready)}>
              {t({ hi: "WhatsApp संदेश देखें", en: "Preview WhatsApp message" })}
            </button>
            {preferCall ? (
              <a className="inline-flex min-h-10 items-center border border-mamta-navy px-3 text-sm font-bold" href={telHref(business.phones.primaryTel)}>
                {t({ hi: "Call करें", en: "Call now" })} {business.phones.primaryDisplay}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </form>
  );
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold" htmlFor={id}>
      {label}
      {children}
      {error ? <span className="mt-1 block text-xs font-medium text-red-700" id={`${id}-error`}>{error}</span> : null}
    </label>
  );
}
