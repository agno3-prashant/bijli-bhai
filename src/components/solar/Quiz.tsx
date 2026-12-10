import { useState } from "react";
import { Link } from "react-router-dom";
import {
  recommendSystem,
  type QuizAnswers,
  type QuizBattery,
  type QuizBill,
  type QuizBudget,
  type QuizCuts,
  type QuizProperty,
  type QuizRoof,
  type ReasonCode,
  type RecommendCode,
} from "@/lib/recommend";
import { useI18n, type Copy } from "@/lib/i18n";
import { openWhatsApp } from "@/lib/whatsapp";

const empty: Partial<QuizAnswers> = {};

const steps: {
  key: keyof QuizAnswers;
  q: Copy;
  options: { value: string; label: Copy }[];
}[] = [
  {
    key: "property",
    q: { hi: "आपका घर है या Business?", en: "Is this a home or a business?" },
    options: [
      { value: "home", label: { hi: "घर", en: "Home" } },
      { value: "shop", label: { hi: "दुकान", en: "Shop" } },
      { value: "business", label: { hi: "Office / Business", en: "Office / business" } },
    ],
  },
  {
    key: "bill",
    q: { hi: "हर महीने बिजली का बिल कितना आता है?", en: "What is the monthly electricity bill?" },
    options: [
      { value: "under-1500", label: { hi: "₹1,500 से कम", en: "Under ₹1,500" } },
      { value: "1500-4000", label: { hi: "₹1,500 – ₹4,000", en: "₹1,500 – ₹4,000" } },
      { value: "4000-8000", label: { hi: "₹4,000 – ₹8,000", en: "₹4,000 – ₹8,000" } },
      { value: "above-8000", label: { hi: "₹8,000 से ज्यादा", en: "Above ₹8,000" } },
    ],
  },
  {
    key: "cuts",
    q: { hi: "Power cut कितनी बार होता है?", en: "How often does the power cut?" },
    options: [
      { value: "rare", label: { hi: "कभी-कभी ही", en: "Rarely" } },
      { value: "sometimes", label: { hi: "हफ्ते में कभी", en: "Some weeks" } },
      { value: "often", label: { hi: "अक्सर", en: "Often" } },
      { value: "very-often", label: { hi: "लगभग रोज", en: "Almost daily" } },
    ],
  },
  {
    key: "battery",
    q: { hi: "क्या आपको Battery Backup चाहिए?", en: "Do you want battery backup?" },
    options: [
      { value: "yes", label: { hi: "हाँ", en: "Yes" } },
      { value: "no", label: { hi: "नहीं, बिल कम करना है", en: "No, I want a lower bill" } },
      { value: "unsure", label: { hi: "पक्का नहीं", en: "Not sure" } },
    ],
  },
  {
    key: "roof",
    q: { hi: "छत पर कितनी जगह उपलब्ध है?", en: "How much roof is free?" },
    options: [
      { value: "small", label: { hi: "थोड़ी — टंकी और छाया ज्यादा", en: "A little — tank and shade" } },
      { value: "medium", label: { hi: "एक कमरे जितनी खुली छत", en: "About one room of open roof" } },
      { value: "large", label: { hi: "खुली बड़ी छत", en: "A large open roof" } },
      { value: "unknown", label: { hi: "अभी नाप नहीं पता", en: "I have not measured it" } },
    ],
  },
  {
    key: "budget",
    q: { hi: "आपका अनुमानित Budget क्या है?", en: "What budget are you thinking of?" },
    options: [
      { value: "tight", label: { hi: "कम खर्च से शुरुआत", en: "Start with a lower spend" } },
      { value: "medium", label: { hi: "संतुलित", en: "Balanced" } },
      { value: "flexible", label: { hi: "सही सिस्टम पर जोर", en: "The right system matters more" } },
      { value: "unknown", label: { hi: "अभी तय नहीं", en: "Not decided" } },
    ],
  },
];

const titles: Record<RecommendCode, Copy> = {
  "on-grid": { hi: "On-Grid Solar आपकी बात के करीब है", en: "On-grid solar is the closer fit" },
  hybrid: { hi: "Hybrid Solar देखना उचित है", en: "Hybrid solar is worth a proper look" },
  "off-grid": { hi: "Off-Grid की बात बन सकती है", en: "Off-grid may be the conversation" },
  assessment: { hi: "Site assessment जरूरी है", en: "A site assessment is needed" },
};

const reasonCopy: Record<ReasonCode, Copy> = {
  "rare-cuts": {
    hi: "Cut कम हैं और backup प्राथमिक नहीं है, इसलिए battery के बिना bill relief की बात बनती है।",
    en: "Cuts are limited and backup is not the priority, so bill relief without a battery fits.",
  },
  backup: {
    hi: "आपने backup माँगा है। Standard on-grid cut में बंद हो जाता है।",
    en: "You asked for backup. Standard on-grid switches off during a cut.",
  },
  unreliable: {
    hi: "Supply अक्सर जाती है। Battery वाला design बिना site के अन्दाज़ा नहीं होना चाहिए।",
    en: "Supply fails often. A battery design should not be guessed without a site visit.",
  },
  "tight-budget": {
    hi: "कम बजट और रोज के cut एक साथ हों तो छोटी battery या phased plan site पर तय होगी।",
    en: "A tight budget and daily cuts together need a smaller battery or a phased plan, decided on site.",
  },
  "small-roof": {
    hi: "छत छोटी बताई गई है। ऊँचा बिल पूरी तरह solar से नहीं घट सकता।",
    en: "The roof was described as small. A high bill may not fall fully with solar.",
  },
  "high-bill": {
    hi: "बिल बड़ा है। Capacity छत और दिन के load दोनों से बँधेगी।",
    en: "The bill is high. Capacity will be tied to both the roof and the daytime load.",
  },
  unsure: {
    hi: "कुछ जवाब खुले हैं। गलत सिस्टम सुझाने से survey बेहतर है।",
    en: "Some answers are open. A survey is better than suggesting the wrong system.",
  },
  survey: {
    hi: "यह नियम पर बना उदाहरण है, इंजीनियरिंग डिजाइन नहीं।",
    en: "This is an example from rules, not an engineering design.",
  },
  "offgrid-option": {
    hi: "अगर grid पर भरोसा बिल्कुल नहीं, तो off-grid भी survey में तुलना करें। Kanpur में grid हो तो hybrid अक्सर व्यावहारिक रहता है।",
    en: "If the grid cannot be trusted at all, compare off-grid in the survey too. Where Kanpur has a grid, hybrid is often the practical one.",
  },
};

const links: Record<RecommendCode, string> = {
  "on-grid": "/solar-solutions/on-grid",
  hybrid: "/solar-solutions/hybrid",
  "off-grid": "/solar-solutions/off-grid",
  assessment: "/contact",
};

export function Quiz() {
  const { t, lang } = useI18n();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>(empty);
  const current = steps[step];
  const done = step >= steps.length;
  const ready = done && isComplete(answers);
  const result = ready ? recommendSystem(answers) : null;

  function pick(value: string) {
    const next = { ...answers, [current.key]: value };
    setAnswers(next);
    setStep((valueStep) => valueStep + 1);
  }

  function share() {
    if (!result || !isComplete(answers)) return;
    const lines = steps.map((item) => {
      const selected = item.options.find((option) => option.value === answers[item.key]);
      return `${t(item.q)} ${selected ? t(selected.label) : ""}`;
    });
    const message =
      lang === "hi"
        ? `नमस्ते Mamta Green Infra Energy, website quiz का उदाहरण सुझाव: ${t(titles[result.code])}\n\n${lines.join("\n")}\n\nकृपया site survey से सही सिस्टम बताएं। यह quotation नहीं है।`
        : `Hello Mamta Green Infra Energy, the website quiz gave this example suggestion: ${t(titles[result.code])}\n\n${lines.join("\n")}\n\nPlease confirm the right system with a site survey. This is not a quotation.`;
    openWhatsApp(message);
  }

  return (
    <div className="border border-black/10 bg-white p-4 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-green">
        {done ? t({ hi: "परिणाम", en: "Result" }) : `${step + 1} / ${steps.length}`}
      </p>
      {!done ? (
        <>
          <div className="mt-3 h-1 bg-black/5">
            <div className="h-1 bg-mamta-green" style={{ width: `${(step / steps.length) * 100}%` }} />
          </div>
          <h3 className="mt-4 font-hind text-2xl font-bold leading-[1.35]">{t(current.q)}</h3>
          <div className="mt-4 grid gap-2">
            {current.options.map((option) => (
              <button
                key={option.value}
                type="button"
                className="min-h-12 border border-black/10 px-4 text-left text-sm font-semibold hover:border-mamta-green hover:bg-mamta-foam"
                onClick={() => pick(option.value)}
              >
                {t(option.label)}
              </button>
            ))}
          </div>
          {step > 0 ? (
            <button type="button" className="mt-4 text-sm font-semibold text-mamta-mute underline-offset-2 hover:underline" onClick={() => setStep((value) => value - 1)}>
              {t({ hi: "पीछे", en: "Back" })}
            </button>
          ) : null}
        </>
      ) : result ? (
        <div>
          <h3 className="mt-3 font-hind text-2xl font-bold leading-[1.35]">{t(titles[result.code])}</h3>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-mamta-ink">
            {result.reasons.map((reason) => (
              <li key={reason} className="border-l-2 border-mamta-sun pl-3">
                {t(reasonCopy[reason])}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className="inline-flex min-h-11 items-center bg-mamta-sun px-4 text-sm font-bold text-mamta-navy" onClick={share}>
              {t({ hi: "WhatsApp पर भेजें", en: "Send on WhatsApp" })}
            </button>
            <Link to={links[result.code]} className="inline-flex min-h-11 items-center border border-mamta-navy px-4 text-sm font-bold text-mamta-navy">
              {t({ hi: "विस्तार पढ़ें", en: "Read more" })}
            </Link>
            <button
              type="button"
              className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-mamta-mute"
              onClick={() => {
                setAnswers({});
                setStep(0);
              }}
            >
              {t({ hi: "दोबारा चलें", en: "Start again" })}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function isComplete(value: Partial<QuizAnswers>): value is QuizAnswers {
  return Boolean(value.property && value.bill && value.cuts && value.battery && value.roof && value.budget);
}

export type { QuizProperty, QuizBill, QuizCuts, QuizBattery, QuizRoof, QuizBudget };
