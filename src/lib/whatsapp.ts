import { business } from "@/config/business";
import type { Lang } from "@/lib/i18n";

export function whatsappHref(message: string) {
  const phone = business.whatsappE164.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Opens a preview first so a sales demo does not message the client by accident. */
export function openWhatsApp(message: string) {
  window.dispatchEvent(new CustomEvent("mamta-wa-preview", { detail: message }));
}

export function confirmWhatsApp(message: string) {
  window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
}

export function defaultEnquiry(lang: Lang) {
  return business.messages[lang];
}

export function productEnquiry(lang: Lang, product: string) {
  if (lang === "hi") {
    return `नमस्ते Mamta Green Infra Energy, मुझे ${product} के बारे में जानकारी चाहिए। कृपया suitable options, installation और quotation बताएं।`;
  }
  return `Hello Mamta Green Infra Energy, I would like information about ${product}. Please share suitable options, installation and a quotation.`;
}
