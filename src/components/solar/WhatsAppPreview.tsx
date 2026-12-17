import { useEffect, useState } from "react";
import { business } from "@/config/business";
import { useI18n } from "@/lib/i18n";
import { confirmWhatsApp } from "@/lib/whatsapp";

export function WhatsAppPreview() {
  const { t } = useI18n();
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const onPreview = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (typeof detail === "string" && detail.trim()) setMessage(detail);
    };
    window.addEventListener("mamta-wa-preview", onPreview);
    return () => window.removeEventListener("mamta-wa-preview", onPreview);
  }, []);

  if (!message) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="wa-preview-title">
      <div className="w-full max-w-lg bg-white p-5 text-mamta-ink shadow-xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-green">Demo mode</p>
        <h2 id="wa-preview-title" className="mt-1 font-hind text-2xl font-bold">
          {t({ hi: "WhatsApp संदेश देखें", en: "Preview the WhatsApp message" })}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-mamta-mute">
          {t({
            hi: "यह संदेश अभी नहीं भेजा गया। खोलने पर WhatsApp, प्रस्तावित नंबर पर खुलेगा। लाइव लॉन्च से पहले नंबर की पुष्टि करें।",
            en: "This message has not been sent. Opening WhatsApp uses the proposed number. Confirm that number before a live launch.",
          })}
        </p>
        <p className="mt-3 text-sm font-semibold">{business.phones.primaryDisplay}</p>
        <textarea className="mt-3 min-h-36 w-full border border-black/15 p-3 text-sm leading-relaxed" value={message} onChange={(event) => setMessage(event.target.value)} />
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="min-h-11 bg-[#128C7E] px-4 text-sm font-bold text-white" onClick={() => confirmWhatsApp(message)}>
            {t({ hi: "WhatsApp खोलें", en: "Open WhatsApp" })}
          </button>
          <button
            type="button"
            className="min-h-11 border border-mamta-navy px-4 text-sm font-bold"
            onClick={() => navigator.clipboard?.writeText(message)}
          >
            {t({ hi: "Copy", en: "Copy" })}
          </button>
          <button type="button" className="min-h-11 px-4 text-sm font-semibold text-mamta-mute" onClick={() => setMessage(null)}>
            {t({ hi: "बंद करें", en: "Close" })}
          </button>
        </div>
      </div>
    </div>
  );
}
