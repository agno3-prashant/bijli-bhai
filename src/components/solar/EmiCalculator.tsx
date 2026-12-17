import { useMemo, useState } from "react";
import { assumptions } from "@/config/assumptions";
import { calculateEmi } from "@/lib/emi";
import { formatINR } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { openWhatsApp } from "@/lib/whatsapp";

const field = "mt-1 w-full border border-black/15 bg-white px-3 py-2 text-sm";

export function EmiCalculator() {
  const { t, lang } = useI18n();
  const [cost, setCost] = useState(250000);
  const [down, setDown] = useState(50000);
  const [rate, setRate] = useState(10.5);
  const [months, setMonths] = useState(36);
  const result = useMemo(
    () => calculateEmi({ systemCost: cost, downPayment: down, annualInterestPercent: rate, tenureMonths: months }),
    [cost, down, rate, months],
  );
  const illustrativeBill = 4500;
  const share = () => {
    const text =
      lang === "hi"
        ? `नमस्ते Mamta Green Infra Energy, मैंने EMI planner में देखा: system cost ₹${cost}, down payment ₹${down}, ${rate}% , ${months} महीने। अनुमानित EMI ₹${Math.round(result.emi)}। यह loan offer नहीं है। कृपया सही quotation बताएं।`
        : `Hello Mamta Green Infra Energy, I tried the EMI planner: system cost Rs ${cost}, down payment Rs ${down}, ${rate}%, ${months} months. Estimated EMI Rs ${Math.round(result.emi)}. This is not a loan offer. Please share a proper quotation.`;
    openWhatsApp(text);
  };

  return (
    <div id="emi" className="grid gap-6 border border-black/10 bg-white p-4 sm:p-6 lg:grid-cols-[1fr_0.9fr]">
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
        <p className="sm:col-span-2 text-sm leading-relaxed text-mamta-mute">
          {t({
            hi: "यह financial planning calculator है। Mamta Green loan या EMI की सुविधा का दावा नहीं करता। ब्याज और किस्त बैंक की शर्तों पर बदलेंगे।",
            en: "This is a financial planning calculator. Mamta Green does not claim to offer a loan or EMI. Interest and instalments follow the lender’s terms.",
          })}
        </p>
        <label className="text-sm font-semibold">
          {t({ hi: "System cost (₹)", en: "System cost (₹)" })}
          <input className={field} type="number" min={0} value={cost} onChange={(event) => setCost(Number(event.target.value))} />
        </label>
        <label className="text-sm font-semibold">
          {t({ hi: "Down payment (₹)", en: "Down payment (₹)" })}
          <input className={field} type="number" min={0} value={down} onChange={(event) => setDown(Number(event.target.value))} />
        </label>
        <label className="text-sm font-semibold">
          {t({ hi: "Annual interest %", en: "Annual interest %" })}
          <input className={field} type="number" min={0} step={0.1} value={rate} onChange={(event) => setRate(Number(event.target.value))} />
        </label>
        <label className="text-sm font-semibold">
          {t({ hi: "Tenure (months)", en: "Tenure (months)" })}
          <input className={field} type="number" min={1} max={120} value={months} onChange={(event) => setMonths(Number(event.target.value))} />
        </label>
      </form>
      <div className="bg-mamta-navy p-5 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-sun">{t({ hi: "अनुमान", en: "Estimate" })}</p>
        <p className="mt-3 text-sm text-white/70">{t({ hi: "मासिक EMI", en: "Monthly EMI" })}</p>
        <p className="font-hind text-4xl font-bold">{formatINR(result.emi)}</p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-white/70">{t({ hi: "Principal", en: "Principal" })}</dt><dd>{formatINR(result.principal)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-white/70">{t({ hi: "कुल ब्याज", en: "Total interest" })}</dt><dd>{formatINR(result.totalInterest)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-white/70">{t({ hi: "कुल चुकाना", en: "Total repayment" })}</dt><dd>{formatINR(result.totalRepayment)}</dd></div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-white/70">
          {t({
            hi: `तुलना के लिए उदाहरण बिल ${formatINR(illustrativeBill)} / माह है। यह ${assumptions.tariffPerUnit} ₹/unit वाली calculator धारणा से जुड़ा वचन नहीं है।`,
            en: `For comparison only, an example bill is ${formatINR(illustrativeBill)} / month. That is not a promise tied to the ₹${assumptions.tariffPerUnit}/unit calculator assumption.`,
          })}
        </p>
        <button type="button" className="mt-4 min-h-11 bg-mamta-sun px-4 text-sm font-bold text-mamta-navy" onClick={share}>
          {t({ hi: "यह अनुमान WhatsApp पर देखें", en: "Preview this estimate on WhatsApp" })}
        </button>
      </div>
    </div>
  );
}
