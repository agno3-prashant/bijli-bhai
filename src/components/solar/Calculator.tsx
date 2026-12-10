import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { assumptions } from "@/config/assumptions";
import { business } from "@/config/business";
import { calculateSolar } from "@/lib/calculator";
import type { PropertyType, SystemType } from "@/lib/calculator-types";
import { formatINR, formatNumber } from "@/lib/format";
import { useI18n, type Copy } from "@/lib/i18n";
import { openWhatsApp } from "@/lib/whatsapp";

const field = "mt-1 w-full min-h-11 border border-black/15 bg-white px-3 text-base text-mamta-ink";
const label = "block text-sm font-semibold text-mamta-ink";

function systemLabel(system: SystemType, lang: "hi" | "en") {
  const map: Record<SystemType, Copy> = {
    "on-grid": { hi: "On-grid", en: "On-grid" },
    hybrid: { hi: "Hybrid", en: "Hybrid" },
    "off-grid": { hi: "Off-grid", en: "Off-grid" },
  };
  return map[system][lang];
}

export function Calculator({ variant = "home" }: { variant?: "home" | "page" }) {
  const { t, lang } = useI18n();
  const [monthlyBill, setMonthlyBill] = useState(4500);
  const [monthlyUnits, setMonthlyUnits] = useState("");
  const [tariff, setTariff] = useState(assumptions.tariffPerUnit);
  const [city, setCity] = useState("Kanpur");
  const [roof, setRoof] = useState(450);
  const [property, setProperty] = useState<PropertyType>("residential");
  const [system, setSystem] = useState<SystemType>("on-grid");
  const [battery, setBattery] = useState(false);
  const [selfUse, setSelfUse] = useState(assumptions.selfConsumptionResidential);
  const [exportRate, setExportRate] = useState(assumptions.exportRatePerUnit);
  const [installCost, setInstallCost] = useState("");
  const [subsidy, setSubsidy] = useState(0);
  const [maintenance, setMaintenance] = useState(assumptions.maintenanceRate);
  const [yieldUnits, setYieldUnits] = useState(assumptions.unitsPerKwPerDay);
  const [sqftPerKw, setSqftPerKw] = useState(assumptions.roofSqftPerKw);
  const [slider, setSlider] = useState(3);

  const unitsValue = monthlyUnits.trim() === "" ? null : Number(monthlyUnits);
  const costValue = installCost.trim() === "" ? null : Number(installCost);

  const base = useMemo(
    () =>
      calculateSolar({
        monthlyBill,
        monthlyUnits: unitsValue,
        tariffPerUnit: tariff,
        city,
        roofSqft: roof,
        propertyType: property,
        systemType: system,
        batteryBackup: battery,
        selfConsumption: selfUse,
        exportRatePerUnit: exportRate,
        installationCost: costValue,
        subsidyAmount: subsidy,
        maintenanceRate: maintenance,
        unitsPerKwPerDay: yieldUnits,
        roofSqftPerKw: sqftPerKw,
      }),
    [monthlyBill, unitsValue, tariff, city, roof, property, system, battery, selfUse, exportRate, costValue, subsidy, maintenance, yieldUnits, sqftPerKw],
  );

  useEffect(() => {
    if (base.ok) setSlider(base.suggestedKw);
  }, [base.ok, base.suggestedKw]);

  const result = useMemo(
    () =>
      calculateSolar({
        monthlyBill,
        monthlyUnits: unitsValue,
        tariffPerUnit: tariff,
        city,
        roofSqft: roof,
        propertyType: property,
        systemType: system,
        batteryBackup: battery,
        selfConsumption: selfUse,
        exportRatePerUnit: exportRate,
        installationCost: costValue,
        subsidyAmount: subsidy,
        maintenanceRate: maintenance,
        unitsPerKwPerDay: yieldUnits,
        roofSqftPerKw: sqftPerKw,
        capacityOverride: slider,
      }),
    [monthlyBill, unitsValue, tariff, city, roof, property, system, battery, selfUse, exportRate, costValue, subsidy, maintenance, yieldUnits, sqftPerKw, slider],
  );

  function onProperty(next: PropertyType) {
    setProperty(next);
    setSelfUse(next === "commercial" ? assumptions.selfConsumptionCommercial : assumptions.selfConsumptionResidential);
  }

  function share() {
    if (!result.ok) return;
    const hi = lang === "hi";
    const message = hi
      ? `नमस्ते Mamta Green Infra Energy, मैंने website calculator का अनुमान देखा है। कृपया personalised quote दें।\n\nशहर: ${city}\nमासिक बिल: ${formatINR(monthlyBill)}\nSystem: ${systemLabel(system, lang)}\nचुनी capacity: ${result.sizedKw} kW\nअनुमानित मासिक generation: ${formatNumber(result.monthlyGeneration, 0)} units\nअनुमानित मासिक बचत: ${formatINR(result.monthlySavings)}\nअनुमानित सालाना बचत: ${formatINR(result.annualSavings)}\nअनुमानित खर्च: ${formatINR(result.grossSystemCost)}${result.costIsIllustrative ? " (illustrative)" : ""}\nPayback अनुमान: ${result.paybackYears === null ? "स्पष्ट नहीं" : `${result.paybackYears} वर्ष`}\n\nयह quotation नहीं है।`
      : `Hello Mamta Green Infra Energy, I reviewed the website calculator and would like a personalised quote.\n\nCity: ${city}\nMonthly bill: ${formatINR(monthlyBill)}\nSystem: ${systemLabel(system, lang)}\nSelected capacity: ${result.sizedKw} kW\nEstimated monthly generation: ${formatNumber(result.monthlyGeneration, 0)} units\nEstimated monthly savings: ${formatINR(result.monthlySavings)}\nEstimated annual savings: ${formatINR(result.annualSavings)}\nEstimated cost: ${formatINR(result.grossSystemCost)}${result.costIsIllustrative ? " (illustrative)" : ""}\nPayback estimate: ${result.paybackYears === null ? "not clear" : `${result.paybackYears} years`}\n\nThis is not a quotation.`;
    openWhatsApp(message);
  }

  const maxBar = Math.max(monthlyBill, result.monthlySavings, 1);
  const sizes = [1, 2, 3, 4, 5, 6, 8, 10];

  return (
    <div className={variant === "page" ? "" : "scroll-mt-28"} id={variant === "home" ? "calculator" : undefined}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <form className="border border-black/10 bg-white p-4 sm:p-6" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              {t({ hi: "मासिक बिजली बिल (₹)", en: "Monthly electricity bill (₹)" })}
              <input className={field} inputMode="decimal" min={0} type="number" value={monthlyBill} onChange={(event) => setMonthlyBill(Number(event.target.value))} />
            </label>
            <label className={label}>
              {t({ hi: "मासिक units (optional)", en: "Monthly units (optional)" })}
              <input className={field} inputMode="decimal" min={0} type="number" value={monthlyUnits} placeholder={t({ hi: "खाली छोड़ सकते हैं", en: "You can leave this blank" })} onChange={(event) => setMonthlyUnits(event.target.value)} />
            </label>
            <label className={label}>
              {t({ hi: "बिजली दर (₹ / unit)", en: "Tariff (₹ / unit)" })}
              <input className={field} inputMode="decimal" min={0.1} step={0.1} type="number" value={tariff} onChange={(event) => setTariff(Number(event.target.value))} />
            </label>
            <label className={label}>
              {t({ hi: "शहर / इलाका", en: "City / locality" })}
              <select className={field} value={city} onChange={(event) => setCity(event.target.value)}>
                {business.areas.map((area) => (
                  <option key={area}>{area}</option>
                ))}
                <option value="Nearby">{t({ hi: "आसपास का इलाका", en: "A nearby area" })}</option>
              </select>
            </label>
            <label className={label}>
              {t({ hi: "खाली छत (वर्ग फुट)", en: "Open roof (sq. ft.)" })}
              <input className={field} inputMode="decimal" min={1} type="number" value={roof} onChange={(event) => setRoof(Number(event.target.value))} />
            </label>
            <label className={label}>
              {t({ hi: "जगह", en: "Property" })}
              <select className={field} value={property} onChange={(event) => onProperty(event.target.value as PropertyType)}>
                <option value="residential">{t({ hi: "घर", en: "Home" })}</option>
                <option value="commercial">{t({ hi: "दुकान / Business", en: "Shop / business" })}</option>
              </select>
            </label>
            <label className={label}>
              {t({ hi: "पसंदीदा system", en: "Preferred system" })}
              <select className={field} value={system} onChange={(event) => setSystem(event.target.value as SystemType)}>
                <option value="on-grid">On-grid</option>
                <option value="hybrid">Hybrid</option>
                <option value="off-grid">Off-grid</option>
              </select>
            </label>
            <label className={label}>
              {t({ hi: "Battery backup", en: "Battery backup" })}
              <select className={field} value={battery ? "yes" : "no"} onChange={(event) => setBattery(event.target.value === "yes")}>
                <option value="no">{t({ hi: "अभी नहीं", en: "Not now" })}</option>
                <option value="yes">{t({ hi: "हाँ, चाहिए", en: "Yes, I want it" })}</option>
              </select>
            </label>
            <label className={`${label} sm:col-span-2`}>
              {t({ hi: "अनुमानित installation cost (₹, optional)", en: "Estimated installation cost (₹, optional)" })}
              <input className={field} inputMode="decimal" min={0} type="number" value={installCost} placeholder={t({ hi: "खाली हो तो illustrative दर चलेगी", en: "Leave blank to use an illustrative rate" })} onChange={(event) => setInstallCost(event.target.value)} />
            </label>
            <label className={`${label} sm:col-span-2`}>
              {t({ hi: "Confirmed subsidy राशि, अगर पता हो (₹)", en: "Confirmed subsidy amount, if you know it (₹)" })}
              <input className={field} inputMode="decimal" min={0} type="number" value={subsidy} onChange={(event) => setSubsidy(Number(event.target.value))} />
            </label>
          </div>

          <details className="mt-5 border-t border-black/10 pt-4">
            <summary className="cursor-pointer text-sm font-bold text-mamta-green">
              {t({ hi: "अनुमान बदलें — ये गारंटी नहीं हैं", en: "Edit the assumptions — they are not guarantees" })}
            </summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className={label}>
                {t({ hi: "Generation, units / kW / day", en: "Generation, units / kW / day" })}
                <input className={field} type="number" min={1} step={0.1} value={yieldUnits} onChange={(event) => setYieldUnits(Number(event.target.value))} />
              </label>
              <label className={label}>
                {t({ hi: "छत, वर्ग फुट / kW", en: "Roof, sq. ft. / kW" })}
                <input className={field} type="number" min={40} step={1} value={sqftPerKw} onChange={(event) => setSqftPerKw(Number(event.target.value))} />
              </label>
              <label className={label}>
                {t({ hi: "खुद इस्तेमाल (%)", en: "Self-consumption (%)" })}
                <input className={field} type="number" min={0} max={100} value={Math.round(selfUse * 100)} onChange={(event) => setSelfUse(Number(event.target.value) / 100)} />
              </label>
              <label className={label}>
                {t({ hi: "Export compensation (₹ / unit)", en: "Export compensation (₹ / unit)" })}
                <input className={field} type="number" min={0} step={0.1} value={exportRate} onChange={(event) => setExportRate(Number(event.target.value))} />
              </label>
              <label className={`${label} sm:col-span-2`}>
                {t({ hi: "सालाना maintenance, system cost का %", en: "Yearly maintenance, % of system cost" })}
                <input className={field} type="number" min={0} max={25} step={0.1} value={Math.round(maintenance * 1000) / 10} onChange={(event) => setMaintenance(Number(event.target.value) / 100)} />
              </label>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-mamta-mute">
              {t({
                hi: "शुरुआती उदाहरण: ₹7.5 प्रति unit, 4 units प्रति kW प्रति दिन, लगभग 80–100 वर्ग फुट प्रति kW। ये Kanpur DISCOM की आधिकारिक दर या मापी हुई generation नहीं हैं।",
                en: "Starting examples: ₹7.5 per unit, 4 units per kW per day, about 80–100 sq. ft. per kW. These are not an official Kanpur DISCOM tariff or measured generation.",
              })}
            </p>
          </details>
        </form>

        <div className="bg-mamta-navy p-4 text-white sm:p-6" aria-live="polite">
          {!result.ok ? (
            <p className="font-hind text-xl leading-snug">
              {t({ hi: "बिल या units, दर और छत — तीनों शून्य से ऊपर रखें।", en: "Keep the bill or units, the tariff and the roof above zero." })}
            </p>
          ) : (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mamta-sun">
                {t({ hi: "अनुमान", en: "Estimate" })} · {city}
              </p>
              <p className="mt-2 font-hind text-lg leading-snug text-white/80">
                {t({ hi: "सुझाव लगभग", en: "Suggested about" })}{" "}
                <strong className="text-white">{formatNumber(base.suggestedKw, 1)} kW</strong>
                {base.roofLimited ? t({ hi: " — छत size रोक रही है", en: " — the roof is limiting the size" }) : ""}
              </p>
              <label className="mt-4 block text-sm font-semibold">
                {t({ hi: "System size बदलकर बचत देखें", en: "Move system size to see savings" })}
                <input
                  className="mt-2 w-full accent-[#FFC107]"
                  type="range"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={slider}
                  onChange={(event) => setSlider(Number(event.target.value))}
                />
              </label>
              <p className="font-hind text-4xl font-bold leading-none text-mamta-sun sm:text-5xl">
                {formatNumber(result.sizedKw, 1)} kW
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <Stat k={t({ hi: "मासिक generation", en: "Monthly generation" })} v={`${formatNumber(result.monthlyGeneration, 0)} ${t({ hi: "units", en: "units" })}`} />
                <Stat k={t({ hi: "सालाना generation", en: "Annual generation" })} v={`${formatNumber(result.annualGeneration, 0)}`} />
                <Stat k={t({ hi: "छत, लगभग", en: "Roof, about" })} v={`${formatNumber(result.roofSqftMin, 0)}–${formatNumber(result.roofSqftMax, 0)} sq.ft`} />
                <Stat k={t({ hi: "मासिक बचत", en: "Monthly savings" })} v={formatINR(result.monthlySavings)} />
                <Stat k={t({ hi: "सालाना बचत", en: "Annual savings" })} v={formatINR(result.annualSavings)} />
                <Stat k={t({ hi: "System cost", en: "System cost" })} v={formatINR(result.grossSystemCost)} />
                <Stat k={t({ hi: "Payback", en: "Payback" })} v={result.paybackYears === null ? "—" : `${result.paybackYears} ${t({ hi: "वर्ष", en: "yrs" })}`} />
                <Stat k={t({ hi: `${result.horizonYears} वर्ष gross`, en: `${result.horizonYears}-yr gross` })} v={formatINR(result.grossSavingsHorizon)} />
              </dl>
              <div className="mt-5 space-y-2">
                <Bar label={t({ hi: "अभी का बिल", en: "Current bill" })} width={(monthlyBill / maxBar) * 100} value={formatINR(monthlyBill)} tone="sun" />
                <Bar label={t({ hi: "अनुमानित बचत", en: "Estimated savings" })} width={(result.monthlySavings / maxBar) * 100} value={formatINR(result.monthlySavings)} tone="green" />
              </div>
              <div className="mt-4 flex h-16 items-end gap-1" aria-hidden="true">
                {sizes.map((size) => {
                  const sample = calculateSolar({
                    monthlyBill,
                    monthlyUnits: unitsValue,
                    tariffPerUnit: tariff,
                    city,
                    roofSqft: roof,
                    propertyType: property,
                    systemType: system,
                    batteryBackup: battery,
                    selfConsumption: selfUse,
                    exportRatePerUnit: exportRate,
                    installationCost: costValue,
                    subsidyAmount: subsidy,
                    maintenanceRate: maintenance,
                    unitsPerKwPerDay: yieldUnits,
                    roofSqftPerKw: sqftPerKw,
                    capacityOverride: size,
                  });
                  const h = sample.ok ? Math.max(8, (sample.monthlySavings / (monthlyBill * 1.2 || 1)) * 64) : 8;
                  return <div key={size} className="flex-1 bg-mamta-sun/80" style={{ height: Math.min(h, 64) }} title={`${size} kW`} />;
                })}
              </div>
              <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-white/75">
                {result.costIsIllustrative ? <li>{t({ hi: "खर्च illustrative दर है, battery शामिल नहीं, quotation नहीं।", en: "Cost uses an illustrative rate, excludes the battery, and is not a quotation." })}</li> : null}
                {system === "on-grid" && battery ? <li>{t({ hi: "Standard on-grid backup नहीं देता। Backup के लिए hybrid देखें।", en: "Standard on-grid does not provide backup. Look at hybrid for backup." })}</li> : null}
                {system === "off-grid" ? <li>{t({ hi: "Off-grid में export income नहीं जोड़ी गई। Battery loss का उदाहरण काटा गया है।", en: "Off-grid includes no export income. An example battery loss is deducted." })}</li> : null}
                {result.roofLimited ? <li>{t({ hi: "इतनी capacity के लिए छत कम पड़ सकती है।", en: "The roof may be short for this capacity." })}</li> : null}
                <li>{t({ hi: "Payback में subsidy (जो आपने डाली), maintenance और net cost का सरल हिसाब है। Panel degradation, inverter replacement और tariff बदलाव शामिल नहीं।", en: "Payback is a simple sum of the subsidy you entered, maintenance and net cost. Panel degradation, inverter replacement and tariff changes are excluded." })}</li>
                <li>{t({ hi: `${result.horizonYears} वर्ष का gross आंकड़ा सिर्फ सालाना बचत × वर्ष है। Net आंकड़ा ${formatINR(result.netPositionHorizon)} — cost और maintenance काटने के बाद।`, en: `The ${result.horizonYears}-year gross figure is only annual savings × years. Net after cost and maintenance is ${formatINR(result.netPositionHorizon)}.` })}</li>
              </ul>
              <button type="button" className="mt-5 inline-flex min-h-11 w-full items-center justify-center bg-mamta-sun px-4 text-sm font-bold text-mamta-navy" onClick={share}>
                {t({ hi: "इस Calculation का Personalised Quote पाएं", en: "Get a personalised quote for this calculation" })}
              </button>
              {variant === "home" ? (
                <Link to="/solar-calculator" className="mt-3 block text-center text-sm font-semibold text-mamta-sun underline-offset-2 hover:underline">
                  {t({ hi: "पूरा calculator पेज", en: "Full calculator page" })}
                </Link>
              ) : null}
            </>
          )}
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-mamta-mute">
        {t({
          hi: "यह अनुमान आपकी बिजली खपत, छत की दिशा, मौसम, बिजली दर और Solar System के प्रकार पर आधारित है। वास्तविक बचत अलग हो सकती है।",
          en: "This estimate depends on your consumption, roof direction, weather, tariff and the type of solar system. Real savings can differ.",
        })}
      </p>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="border border-white/10 px-3 py-2">
      <dt className="text-[11px] uppercase tracking-wide text-white/55">{k}</dt>
      <dd className="mt-1 font-semibold">{v}</dd>
    </div>
  );
}

function Bar({ label, width, value, tone }: { label: string; width: number; value: string; tone: "sun" | "green" }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2 bg-white/10">
        <div className={tone === "sun" ? "h-2 bg-mamta-sun" : "h-2 bg-[#3DDC67]"} style={{ width: `${Math.max(4, Math.min(100, width))}%` }} />
      </div>
    </div>
  );
}
