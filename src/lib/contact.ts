export const CALL_NUMBERS = [
  {
    e164: "+919335641377",
    display: "+91 9335641377",
    href: "tel:+919335641377",
  },
] as const;

export const PHONE_E164 = CALL_NUMBERS[0].e164;
export const PHONE_DISPLAY = CALL_NUMBERS[0].display;
export const CALL_HREF = CALL_NUMBERS[0].href;

export const EMAIL = "support.bijlibhai@gmail.com";
export const EMAIL_HREF = `mailto:${EMAIL}`;

export const WHATSAPP_NUMBER = "919335641377";
export const WHATSAPP_DISPLAY = "+91 9335641377";

export const DEFAULT_WHATSAPP_TEXT = `Namaste BijliBhai, mujhe electrician service chahiye.

Location:
Problem:
Preferred Time:`;

export function whatsappHref(text: string = DEFAULT_WHATSAPP_TEXT) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function visitRequestMessage({
  name,
  mobile,
  area,
  address,
  problem,
}: {
  name?: string;
  mobile: string;
  area?: string;
  address?: string;
  problem?: string;
}) {
  return `Namaste BijliBhai, appointment book karna hai. Mera number +91 ${mobile} hai.

Name: ${name?.trim() || "—"}
Location: ${area?.trim() || "—"}
Address: ${address?.trim() || "—"}
Problem: ${problem?.trim() || "—"}
Preferred Time:`;
}

/** Open WhatsApp from a click. A real link is more reliable than window.open on mobile. */
export function openWhatsApp(text?: string) {
  const href = whatsappHref(text);
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
  return href;
}

export const DEFAULT_WHATSAPP_HREF = whatsappHref();

export const EMERGENCY_WHATSAPP_HREF = whatsappHref(
  `Namaste BijliBhai, mujhe urgent electrical issue ke liye electrician chahiye.

Location:
Problem:
Preferred Time:`,
);

export const PARTNER_WHATSAPP_HREF = whatsappHref(
  `Namaste BijliBhai, main electrician hoon aur BijliBhai ke saath partner banna chahta hoon.

Name:
Area:
Experience:`,
);

export const PRICE_WHATSAPP_HREF = whatsappHref(
  `Namaste BijliBhai, mujhe electrician service ki price puchhni hai.

Location:
Problem:
Preferred Time:`,
);

export const AREA_WHATSAPP_HREF = whatsappHref(
  `Namaste BijliBhai, kya aap Kanpur / Shuklaganj / Unnao / mere nearby area me electrician service dete hain? Area confirm karna hai.

Location:
Problem:
Preferred Time:`,
);

export const DIWALI_WHATSAPP_HREF = whatsappHref(
  `Namaste BijliBhai! Mujhe Diwali lighting installation karwani hai.

Property:
Service:
Location:
Preferred Date:
Please share availability and estimated charges.`,
);

export function serviceWhatsAppMessage(serviceName: string) {
  return `Namaste BijliBhai, mujhe ${serviceName} service chahiye.

Location:
Problem:
Preferred Time:`;
}

export type CtaEvent =
  | "call_clicked"
  | "whatsapp_clicked"
  | "service_clicked"
  | "partner_clicked"
  | "appointment_clicked"
  | "review_started"
  | "review_submitted"
  | "location_clicked"
  | "diwali_banner_clicked"
  | "diwali_page_viewed"
  | "diwali_service_selected"
  | "diwali_booking_started"
  | "diwali_whatsapp_clicked"
  | "diwali_call_clicked";

type TrackPayload = {
  event: CtaEvent;
  label?: string;
  href?: string;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackCta({ event, label, href }: TrackPayload) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("bijlibhai:cta", { detail: { event, label, href } }),
  );

  window.dataLayer?.push({ event, label, href });
  window.gtag?.("event", event, { event_label: label, href });
}
