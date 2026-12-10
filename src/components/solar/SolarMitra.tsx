import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, X } from "lucide-react";
import { useI18n, type Copy } from "@/lib/i18n";
import { defaultEnquiry, openWhatsApp } from "@/lib/whatsapp";

type Topic = "cost" | "savings" | "subsidy" | "battery" | "choose" | "expert";

const replies: Record<Exclude<Topic, "expert">, Copy> = {
  cost: {
    hi: "Solar का खर्च हर छत पर अलग होता है — kW, panel, inverter, structure और battery मिलाकर। इस पेज पर कीमत सूची नहीं है। Calculator अनुमान देता है, quotation site survey के बाद। अभी अपना मासिक बिल calculator में डालकर देख सकते हैं।",
    en: "Solar cost is different on every roof — kW, panel, inverter, structure and battery together. There is no price list on this page. The calculator is an estimate. A quotation follows a site survey. You can put your monthly bill into the calculator now.",
  },
  savings: {
    hi: "बचत इस बात पर है कि दिन में कितनी बिजली आप खुद इस्तेमाल करते हैं। हर unit पूरे बिल दर पर नहीं घटती। Export का credit, अगर net metering हो, अक्सर अलग दर पर होता है। Calculator यही फर्क दिखाता है। असली बचत मौसम और सिस्टम पर निर्भर है।",
    en: "Savings depend on how much electricity you use while the sun is up. Not every unit is offset at the full bill rate. Export credit, if net metering exists, is often at a different rate. The calculator shows that split. Real savings depend on weather and the system.",
  },
  subsidy: {
    hi: "PM Surya Ghar: Muft Bijli Yojana residential कनेक्शन के लिए national portal पर चलती है। हम प्रक्रिया समझा सकते हैं। Subsidy सरकार और eligibility तय करती है। हम यह नहीं कहते कि Mamta Green Infra Energy empanelled vendor है। Subsidy पेज पर आधिकारिक लिंक है।",
    en: "PM Surya Ghar: Muft Bijli Yojana for residential connections runs on the national portal. We can explain the process. The government and eligibility decide the subsidy. We do not say Mamta Green Infra Energy is an empanelled vendor. The subsidy page has the official link.",
  },
  battery: {
    hi: "Backup चाहिए तभी battery जरूरी है। On-grid अकेले cut में बंद हो जाता है। Lead-acid बजट में familiar विकल्प है, देखभाल माँगता है। Lithium compact है और BMS के साथ आती है, कीमत आमतौर पर ज्यादा होती है। Inverter के साथ compatibility जाँचनी होती है।",
    en: "A battery is needed when you want backup. On-grid alone stops during a cut. Lead-acid is a familiar budget option and needs care. Lithium is compact and comes with a BMS; the price is usually higher. Compatibility with the inverter has to be checked.",
  },
  choose: {
    hi: "Grid नियमित है और backup नहीं चाहिए — on-grid। Cut भी होते हैं और कुछ load चलते रहने चाहिए — hybrid। Grid पर भरोसा ही नहीं — off-grid, सही battery के साथ। छत छोटी हो या बात उलझी हो तो site survey बेहतर है। ऊपर quiz भी है।",
    en: "Regular grid and no need for backup — on-grid. Cuts happen and some loads should stay on — hybrid. The grid cannot be trusted — off-grid, with the right battery. If the roof is small or the choice is unclear, a site survey is better. There is also a quiz on this site.",
  },
};

const options: { id: Topic; label: Copy }[] = [
  { id: "cost", label: { hi: "Solar का खर्च", en: "Solar cost" } },
  { id: "savings", label: { hi: "बिजली की बचत", en: "Bill savings" } },
  { id: "subsidy", label: { hi: "Subsidy", en: "Subsidy" } },
  { id: "battery", label: { hi: "Battery Backup", en: "Battery backup" } },
  { id: "choose", label: { hi: "Solar System चुनें", en: "Choose a system" } },
  { id: "expert", label: { hi: "Expert से बात करें", en: "Talk to the team" } },
];

interface Bubble {
  from: "bot" | "user";
  text: string;
}

export function SolarMitra() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openPanel = () => setOpen(true);
    window.addEventListener("mamta-open-mitra", openPanel);
    return () => window.removeEventListener("mamta-open-mitra", openPanel);
  }, []);
  const [messages, setMessages] = useState<Bubble[]>([
    {
      from: "bot",
      text: "",
    },
  ]);

  const opening = t({
    hi: "नमस्ते! मैं आपका Solar Mitra हूँ। बताइए, आपको Solar Panel, Battery, Subsidy या बिजली की बचत के बारे में क्या जानना है?",
    en: "Hello, I am Solar Mitra. What would you like to know about solar panels, batteries, subsidy or bill savings?",
  });

  const shown = messages.map((item, index) =>
    index === 0 && item.text === "" ? { ...item, text: opening } : item,
  );

  function choose(topic: Topic) {
    const label = t(options.find((item) => item.id === topic)!.label);
    if (topic === "expert") {
      setMessages((prev) => [
        ...prev,
        { from: "user", text: label },
        {
          from: "bot",
          text: t({
            hi: "ठीक है। WhatsApp पर तैयार सन्देश खुल रहा है। मैं live व्यक्ति या AI सहायक नहीं हूँ — जवाब पहले से लिखे गए हैं। असली बात टीम से होगी।",
            en: "Alright. A prepared WhatsApp message is opening. I am not a live person or an AI assistant — these replies are written in advance. The real conversation is with the team.",
          }),
        },
      ]);
      openWhatsApp(defaultEnquiry(lang));
      return;
    }
    setMessages((prev) => [...prev, { from: "user", text: label }, { from: "bot", text: t(replies[topic]) }]);
  }

  return (
    <>
      <button
        type="button"
        className="fixed bottom-5 right-24 z-40 hidden min-h-11 items-center gap-2 border border-black/10 bg-white px-3 text-sm font-bold text-mamta-forest shadow-card lg:inline-flex"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">☀️</span>
        Solar Mitra
      </button>
      {open ? (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="mitra-title"
          className="fixed bottom-[8rem] right-3 z-40 flex max-h-[70vh] w-[min(100vw-1.5rem,22rem)] flex-col border border-black/10 bg-white shadow-card lg:bottom-20"
        >
          <header className="flex items-start justify-between gap-3 bg-mamta-navy px-3 py-3 text-white">
            <div>
              <h2 id="mitra-title" className="font-hind text-lg font-bold leading-tight">
                Solar Mitra ☀️
              </h2>
              <p className="mt-1 text-[11px] leading-snug text-white/70">
                {t({
                  hi: "तैयार जवाबों वाला सहायक। Live agent या AI नहीं।",
                  en: "A guided helper with prepared answers. Not a live agent or AI.",
                })}
              </p>
            </div>
            <button type="button" className="inline-flex h-9 w-9 items-center justify-center border border-white/20" onClick={() => setOpen(false)}>
              <X className="h-4 w-4" />
              <span className="sr-only">{t({ hi: "बंद करें", en: "Close" })}</span>
            </button>
          </header>
          <div className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
            {shown.map((bubble, index) => (
              <p
                key={`${bubble.from}-${index}`}
                className={
                  bubble.from === "bot"
                    ? "bg-mamta-foam px-3 py-2 text-sm leading-relaxed text-mamta-ink"
                    : "ml-8 bg-mamta-navy px-3 py-2 text-sm leading-relaxed text-white"
                }
              >
                {bubble.text}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              {options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="border border-mamta-green/30 px-2 py-1.5 text-left text-xs font-semibold text-mamta-forest hover:bg-mamta-foam"
                  onClick={() => choose(option.id)}
                >
                  {t(option.label)}
                </button>
              ))}
            </div>
            <p className="pt-2 text-xs">
              <Link className="font-semibold text-mamta-green underline-offset-2 hover:underline" to="/solar-calculator" onClick={() => setOpen(false)}>
                {t({ hi: "Calculator खोलें", en: "Open the calculator" })}
              </Link>
            </p>
          </div>
          <p className="flex items-center gap-1 border-t border-black/5 px-3 py-2 text-[11px] text-mamta-mute">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {t({ hi: "टीम से बात WhatsApp पर होती है।", en: "The team conversation happens on WhatsApp." })}
          </p>
        </section>
      ) : null}
    </>
  );
}
