import { Link } from "react-router-dom";
import {
  BatteryCharging,
  ClipboardCheck,
  House,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Sun,
  Wrench,
} from "lucide-react";
import { assumptions } from "@/config/assumptions";
import { business, telHref } from "@/config/business";
import { Calculator } from "@/components/solar/Calculator";
import { EmiCalculator } from "@/components/solar/EmiCalculator";
import { Applications, BeforeAfter, Campaigns, GoogleReviewsPreview, Testimonials } from "@/components/solar/GrowthSections";
import { EnergyFlow } from "@/components/solar/EnergyFlow";
import { FaqList } from "@/components/solar/FaqList";
import { ProductGrid } from "@/components/solar/ProductGrid";
import { ProjectGallery } from "@/components/solar/ProjectGallery";
import { Quiz } from "@/components/solar/Quiz";
import { calculateSolar } from "@/lib/calculator";
import { formatINR } from "@/lib/format";
import { useI18n, type Copy } from "@/lib/i18n";
import { defaultEnquiry, openWhatsApp } from "@/lib/whatsapp";
import { solutions } from "@/content/solutions";

const example = calculateSolar({
  monthlyBill: 4500,
  monthlyUnits: null,
  tariffPerUnit: assumptions.tariffPerUnit,
  city: "Kanpur",
  roofSqft: 500,
  propertyType: "residential",
  systemType: "on-grid",
  batteryBackup: false,
  selfConsumption: assumptions.selfConsumptionResidential,
  exportRatePerUnit: assumptions.exportRatePerUnit,
  installationCost: null,
  subsidyAmount: 0,
  maintenanceRate: assumptions.maintenanceRate,
  unitsPerKwPerDay: assumptions.unitsPerKwPerDay,
  roofSqftPerKw: assumptions.roofSqftPerKw,
});

export function HomeView() {
  const { t, lang } = useI18n();
  return (
    <>
      <Hero />
      <Trust />
      <Problem />
      <section id="calculator" className="bg-panel-grid px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="calc-heading">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-mamta-green">{t({ hi: "अपना अनुमान", en: "Your estimate" })}</p>
          <h2 id="calc-heading" className="mt-3 max-w-3xl font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "देखें आपके घर में कितनी बचत हो सकती है", en: "See what kind of saving your home might make" })}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-mamta-mute">
            {t({
              hi: "शुरुआती बिल उदाहरण के तौर पर भरा है। अपना आंकड़ा डालें। नतीजा quotation नहीं है।",
              en: "The starting bill is filled in as an example. Put in your own figure. The result is not a quotation.",
            })}
          </p>
          <div className="mt-8">
            <Calculator />
          </div>
        </div>
      </section>
      <section className="px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="emi-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="emi-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "Solar का Investment, आसान किस्तों की Planning.", en: "Plan the investment in instalments." })}
          </h2>
          <p className="mt-3 max-w-2xl text-mamta-mute">
            {t({
              hi: "किस्त का अनुमान। यह बैंक का offer नहीं है और company की तरफ से financing का दावा नहीं।",
              en: "An instalment estimate. It is not a bank offer, and the company is not claiming to finance it.",
            })}
          </p>
          <div className="mt-8">
            <EmiCalculator />
          </div>
        </div>
      </section>
      <Applications />
      <Solutions />
      <section className="px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="products-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="products-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "Solar की हर जरूरत, एक ही जगह।", en: "Every solar need, in one place." })}
          </h2>
          <p className="mt-3 max-w-2xl text-mamta-mute">
            {t({
              hi: "Model, brand और stock यहाँ सूचीबद्ध नहीं। Price on request — quote के साथ तय होगा।",
              en: "Models, brands and stock are not listed here. Price on request — it is fixed with the quote.",
            })}
          </p>
          <div className="mt-8">
            <ProductGrid />
          </div>
        </div>
      </section>
      <section className="bg-mamta-navy px-4 py-16 text-white sm:px-6 lg:py-20" aria-labelledby="flow-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="flow-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "बिजली का रास्ता, आसान भाषा में", en: "The path of the power, in plain words" })}
          </h2>
          <div className="mt-8">
            <EnergyFlow />
          </div>
        </div>
      </section>
      <Subsidy />
      <Process />
      <section className="px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="projects-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="projects-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "Kanpur में Solar की नई शुरुआत।", en: "A new solar start in Kanpur." })}
          </h2>
          <p className="mt-3 max-w-2xl text-mamta-mute">
            {t({
              hi: "ये तीनों फोटो Kanpur की छतों के हैं। इलाका मोटे तौर पर लिखा है। Capacity और ग्राहक का नाम प्रकाशित नहीं।",
              en: "These three photographs are Kanpur roofs. The locality is broad. Capacity and the customer name are not published.",
            })}
          </p>
          <div className="mt-8">
            <ProjectGallery showAllLink />
          </div>
        </div>
      </section>
      <BeforeAfter />
      <Testimonials />
      <GoogleReviewsPreview />
      <Campaigns />
      <Mounting />
      <Insurance />
      <Why />
      <section className="bg-panel-grid px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="quiz-heading">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="quiz-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
              {t({ hi: "कौन सा Solar आपके करीब है?", en: "Which solar is closer to you?" })}
            </h2>
            <p className="mt-3 text-mamta-mute">
              {t({
                hi: "छह छोटे सवाल। जवाब एक उदाहरण है, site survey की जगह नहीं।",
                en: "Six short questions. The answer is an example, not a substitute for a site survey.",
              })}
            </p>
          </div>
          <Quiz />
        </div>
      </section>
      <About />
      <section className="px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq-heading" className="font-hind text-3xl font-bold leading-[1.3]">
            {t({ hi: "अक्सर पूछे जाने वाले सवाल", en: "Questions people ask" })}
          </h2>
          <div className="mt-6">
            <FaqList limit={6} />
          </div>
          <Link to="/faq" className="mt-4 inline-flex font-bold text-mamta-green underline-offset-4 hover:underline">
            {t({ hi: "सारे सवाल", en: "All questions" })}
          </Link>
        </div>
      </section>
      <Final langHint={lang} />
    </>
  );
}

function Hero() {
  const { t, lang } = useI18n();
  return (
    <section className="bg-mamta-navy text-white">
      <div className="mx-auto grid max-w-6xl lg:min-h-[calc(100svh-8.75rem)] lg:grid-cols-2">
        <div className="relative order-1 min-h-[250px] overflow-hidden sm:min-h-[340px] lg:order-2 lg:min-h-full">
          <img
            src="/images/projects/naubasta-rooftop.webp"
            srcSet="/images/projects/naubasta-rooftop-800.webp 800w, /images/projects/naubasta-rooftop.webp 1600w"
            sizes="(min-width: 1024px) 50vw, 100vw"
            width={1600}
            height={743}
            alt={t({
              hi: "Kanpur की छत पर धूप में लगे solar panels",
              en: "Solar panels in sunlight on a Kanpur rooftop",
            })}
            className="hero-ken absolute inset-0 h-full w-full object-cover object-[center_35%]"
            fetchPriority="high"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-mamta-navy to-transparent lg:block" />
          <div className="absolute right-4 top-4 h-16 w-16 rounded-full bg-mamta-sun/30 blur-2xl animate-sun-pulse" aria-hidden="true" />
        </div>
        <div className="order-2 flex flex-col justify-center px-4 py-10 sm:px-6 lg:order-1 lg:py-16 lg:pr-10">
          <p className="inline-flex w-fit items-center gap-2 border border-white/25 px-3 py-1 text-xs font-semibold text-mamta-sun">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {t({ hi: "आपके अपने Kanpur का Solar Partner", en: "Kanpur's own solar partner" })}
          </p>
          <h1 className="mt-5 font-hind text-[2.05rem] font-bold leading-[1.25] sm:text-5xl lg:text-[3.25rem]">
            {lang === "hi" ? (
              <>
                अब <span className="text-mamta-sun">सूरज</span> भरेगा
                <span className="mt-1 block">
                  आपका <span className="underline decoration-[#FFC107] decoration-[3px] underline-offset-[7px]">बिजली का बिल!</span>
                </span>
              </>
            ) : (
              <>
                Let the <span className="text-mamta-sun">sun</span> pay
                <span className="mt-1 block">
                  your <span className="underline decoration-[#FFC107] decoration-[3px] underline-offset-[7px]">electricity bill.</span>
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 font-hind text-lg font-semibold text-mamta-sun sm:text-xl">
            {t({ hi: "धूप आपकी, बिजली आपकी, बचत भी आपकी!", en: "Your sunlight, your power, your saving." })}
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t({
              hi: "अपने घर, दुकान या Business के लिए सही Solar Solution चुनें। बिजली के बढ़ते खर्च से राहत पाएं और अपनी छत को बनाएं अपनी Power Station.",
              en: "Choose a solar setup that fits your home, shop or business. Ease the rising electricity spend, and let the roof work as your own power station.",
            })}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-12 items-center bg-mamta-sun px-4 text-sm font-bold text-mamta-navy">
              {t({ hi: "☀️ Solar Quote पाएं", en: "☀️ Get a solar quote" })}
            </Link>
            <a href="#calculator" className="inline-flex min-h-12 items-center border border-white/30 px-4 text-sm font-bold">
              {t({ hi: "अपनी बचत Calculate करें", en: "Calculate your saving" })}
            </a>
            <button type="button" onClick={() => openWhatsApp(defaultEnquiry(lang))} className="inline-flex min-h-12 items-center gap-2 px-2 text-sm font-semibold text-mamta-sun">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t({ hi: "WhatsApp पर बात करें", en: "Talk on WhatsApp" })}
            </button>
          </div>
          <div className="mt-8 border border-white/15 bg-white text-mamta-ink">
            <div className="flex items-center justify-between gap-3 border-b border-black/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-mamta-mute">
              <span>{t({ hi: "उदाहरण बिल", en: "Example bill" })}</span>
              <span>{t({ hi: "Illustrative", en: "Illustrative" })}</span>
            </div>
            <div className="grid grid-cols-2">
              <div className="px-4 py-4">
                <p className="text-xs text-mamta-mute">{t({ hi: "अभी", en: "Today" })}</p>
                <p className="font-hind text-3xl font-bold">₹4,500</p>
                <p className="text-xs text-mamta-mute">{t({ hi: "मासिक बिल", en: "monthly bill" })}</p>
              </div>
              <div className="bg-mamta-foam px-4 py-4">
                <p className="text-xs text-mamta-green">{t({ hi: "अनुमानित शेष", en: "Estimated left" })}</p>
                <p className="font-hind text-3xl font-bold text-mamta-green">{example.ok ? formatINR(example.remainingBill) : "—"}</p>
                <p className="text-xs text-mamta-mute">{t({ hi: "इसी उदाहरण में", en: "in this example" })}</p>
              </div>
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-white/60">
            {t({
              hi: "उदाहरण: ₹4,500 बिल, on-grid, default assumptions। वास्तविक बचत अलग होगी। Go Green. Go Solar. Live Better.",
              en: "Example: a ₹4,500 bill, on-grid, default assumptions. Real savings will differ. Go Green. Go Solar. Live Better.",
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  const { t } = useI18n();
  const items: { icon: typeof Sun; label: Copy }[] = [
    { icon: House, label: { hi: "Residential और Commercial Solar", en: "Residential and commercial solar" } },
    { icon: MapPin, label: { hi: "Site Survey Assistance", en: "Site survey assistance" } },
    { icon: ClipboardCheck, label: { hi: "Subsidy Guidance", en: "Subsidy guidance" } },
    { icon: Wrench, label: { hi: "Installation और Maintenance", en: "Installation and maintenance" } },
    { icon: BatteryCharging, label: { hi: "Battery Backup Solutions", en: "Battery backup solutions" } },
    { icon: Shield, label: { hi: "Solar Insurance Assistance", en: "Solar insurance assistance" } },
  ];
  return (
    <section className="bg-mamta-forest text-white" aria-label={t({ hi: "सेवाएँ", en: "Services" })}>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {items.map((item) => (
          <li key={item.label.en} className="flex flex-col gap-2 border-b border-white/10 px-4 py-5 md:border-r">
            <item.icon className="h-5 w-5 text-mamta-sun" aria-hidden="true" />
            <span className="text-sm font-semibold leading-snug">{t(item.label)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Problem() {
  const { t } = useI18n();
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "हर महीने बिजली का बिल देखकर परेशान हो जाते हैं?", en: "Does the monthly electricity bill stop you in your tracks?" })}
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="bg-mamta-navy p-6 text-white">
            <h3 className="font-hind text-2xl font-bold">{t({ hi: "Solar से पहले", en: "Before solar" })}</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/85">
              <li>{t({ hi: "बढ़ता बिजली खर्च", en: "A rising electricity spend" })}</li>
              <li>{t({ hi: "Grid पर निर्भरता", en: "Dependence on the grid" })}</li>
              <li>{t({ hi: "Power cut की परेशानी", en: "The trouble of power cuts" })}</li>
              <li>{t({ hi: "हर महीने का बिजली बिल", en: "An electricity bill every month" })}</li>
            </ul>
          </article>
          <article className="border border-mamta-green/30 bg-white p-6">
            <h3 className="font-hind text-2xl font-bold text-mamta-forest">{t({ hi: "सही Solar System के साथ", en: "With a suitable solar system" })}</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              <li>{t({ hi: "बिजली खर्च में संभावित बचत", en: "A possible reduction in electricity spend" })}</li>
              <li>{t({ hi: "अपनी बिजली का उत्पादन", en: "Electricity you generate yourself" })}</li>
              <li>{t({ hi: "Backup के विकल्प, जहाँ design में हों", en: "Backup options, where the design includes them" })}</li>
              <li>{t({ hi: "Clean energy", en: "Clean energy" })}</li>
            </ul>
          </article>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-mamta-mute">
          {t({
            hi: "असली फायदा system के प्रकार, खपत, धूप और installation की हालत पर निर्भर करता है।",
            en: "The real benefit depends on the system type, consumption, sunlight and how the installation is done.",
          })}
        </p>
        <a href="#calculator" className="mt-5 inline-flex min-h-11 items-center bg-mamta-green px-4 text-sm font-bold text-white">
          {t({ hi: "देखें आपके घर में कितनी बचत हो सकती है", en: "See what saving your home might make" })}
        </a>
      </div>
    </section>
  );
}

function Solutions() {
  const { t } = useI18n();
  const tones = ["bg-white text-mamta-ink", "bg-mamta-navy text-white", "bg-mamta-forest text-white"];
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="solutions-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="solutions-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "तीन रास्ते। एक छत।", en: "Three paths. One roof." })}
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <article key={solution.slug} className={`flex flex-col p-6 ${tones[index]}`}>
              <h3 className="font-hind text-2xl font-bold leading-snug">{t(solution.headline)}</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] opacity-70">{t(solution.title)}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed opacity-90">{t(solution.summary)}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div><dt className="inline font-semibold">{t({ hi: "कौन: ", en: "Who: " })}</dt><dd className="inline">{t(solution.fit)}</dd></div>
                <div><dt className="inline font-semibold">{t({ hi: "Battery: ", en: "Battery: " })}</dt><dd className="inline">{t(solution.battery)}</dd></div>
                <div><dt className="inline font-semibold">{t({ hi: "Backup: ", en: "Backup: " })}</dt><dd className="inline">{t(solution.backup)}</dd></div>
              </dl>
              <Link to={`/solar-solutions/${solution.slug}`} className="mt-5 inline-flex min-h-10 items-center font-bold underline-offset-4 hover:underline">
                {t({ hi: "Enquiry के लिए पढ़ें", en: "Read and enquire" })}
              </Link>
            </article>
          ))}
        </div>
        <Link to="/solar-solutions" className="mt-6 inline-flex font-bold text-mamta-green">
          {t({ hi: "तुलना तालिका देखें", en: "See the comparison table" })}
        </Link>
      </div>
    </section>
  );
}

function Subsidy() {
  const { t } = useI18n();
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 border border-black/10 bg-white p-6 lg:grid-cols-[1.2fr_0.8fr] sm:p-10">
        <div>
          <h2 className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "सरकारी Solar Subsidy का फायदा उठाएं!", en: "Use the government solar subsidy." })}
          </h2>
          <p className="mt-4 text-base leading-relaxed">
            {t({
              hi: "PM Surya Ghar: Muft Bijli Yojana residential उपभोक्ताओं के लिए national portal पर चलती है। आवेदन, installation और subsidy claim की प्रक्रिया पोर्टल और DISCOM तय करते हैं। हम रास्ता समझा सकते हैं। हम empanelled vendor होने का दावा नहीं करते।",
              en: "PM Surya Ghar: Muft Bijli Yojana for residential consumers runs on the national portal. The portal and the DISCOM set the application, installation and claim process. We can explain the path. We do not claim to be an empanelled vendor.",
            })}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/solar-subsidy" className="inline-flex min-h-11 items-center bg-mamta-green px-4 text-sm font-bold text-white">
              {t({ hi: "Subsidy की जानकारी लें", en: "Read about the subsidy" })}
            </Link>
            <a href={business.subsidyPortal} className="inline-flex min-h-11 items-center border border-mamta-navy px-4 text-sm font-bold" target="_blank" rel="noreferrer">
              pmsuryaghar.gov.in
            </a>
          </div>
        </div>
        <ol className="space-y-3 text-sm leading-relaxed">
          {[
            { hi: "Portal पर registration", en: "Register on the portal" },
            { hi: "Site survey और capacity", en: "Site survey and capacity" },
            { hi: "Installation", en: "Installation" },
            { hi: "Net metering, जहाँ लागू हो", en: "Net metering, where it applies" },
            { hi: "Subsidy processing", en: "Subsidy processing" },
          ].map((step, index) => (
            <li key={step.en} className="flex gap-3">
              <span className="font-hind text-2xl font-bold text-mamta-green">{index + 1}</span>
              <span className="pt-1">{t(step)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Process() {
  const { t } = useI18n();
  const steps: Copy[] = [
    { hi: "हमें Call या WhatsApp करें", en: "Call or WhatsApp us" },
    { hi: "Site Survey और जरूरत समझें", en: "Survey the site and the need" },
    { hi: "सही Solar System चुनें", en: "Choose the right solar system" },
    { hi: "Quotation और Planning", en: "Quotation and planning" },
    { hi: "Professional Installation", en: "Professional installation" },
    { hi: "Testing और System Handover", en: "Testing and handover" },
  ];
  return (
    <section className="bg-mamta-foam px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "Solar लगवाना अब मुश्किल नहीं!", en: "Getting solar done does not have to feel difficult." })}
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((step, index) => (
            <li key={step.en} className="border-t-2 border-mamta-sun bg-white p-4">
              <span className="font-hind text-3xl font-bold text-mamta-green">{index + 1}</span>
              <p className="mt-2 text-sm font-semibold leading-snug">{t(step)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Mounting() {
  const { t } = useI18n();
  const points: Copy[] = [
    { hi: "छत के हिसाब से structure design", en: "Structure design that follows the roof" },
    { hi: "छत कितना भार संभाले, यह survey में", en: "What load the roof can take, checked in the survey" },
    { hi: "जंग से बचाव — material quotation में लिखा जाएगा", en: "Corrosion resistance — the material will be named in the quote" },
    { hi: "मजबूत फिक्सिंग", en: "A secure fixing" },
    { hi: "हवा का भार डिजाइन का हिस्सा है। कोई wind-speed अंक बिना दस्तावेज के नहीं बताया जाएगा।", en: "Wind load is part of the design. No wind-speed number is published without documents." },
    { hi: "सफाई के लिए पहुँच बनी रहे", en: "Access remains for cleaning" },
  ];
  return (
    <section className="bg-mamta-navy px-4 py-16 text-white sm:px-6 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
        <img
          src="/images/projects/jarauli-structure.webp"
          alt={t({ hi: "Kanpur में solar mounting structure", en: "Solar mounting structure in Kanpur" })}
          className="h-80 w-full object-cover sm:h-[28rem]"
          width={1224}
          height={1077}
          loading="lazy"
        />
        <div>
          <h2 className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "सिर्फ Solar Panel नहीं, मजबूत Foundation भी।", en: "Not only the panel. A sound foundation too." })}
          </h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/85">
            {points.map((point) => (
              <li key={point.en} className="border-l-2 border-mamta-sun pl-3">{t(point)}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Insurance() {
  const { t } = useI18n();
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="flex h-48 items-center justify-center bg-mamta-forest text-mamta-sun lg:h-full lg:min-h-64">
          <Shield className="h-16 w-16" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "Solar में Investment कीजिए, सुरक्षा की जानकारी भी लीजिए।", en: "Invest in solar, and also ask about protection." })}
          </h2>
          <p className="mt-4 leading-relaxed text-mamta-ink/90">
            {t({
              hi: "Solar insurance कुछ covered risks — आँधी, आग, electrical या equipment damage — में repair या replacement में मदद कर सकती है। क्या cover है, क्या नहीं, यह insurer और policy तय करते हैं। हम गारंटी नहीं देते।",
              en: "Solar insurance may help with repair or replacement for some covered risks — storm, fire, electrical or equipment damage. What is covered is decided by the insurer and the policy. We do not guarantee it.",
            })}
          </p>
          <Link to="/solar-insurance" className="mt-5 inline-flex min-h-11 items-center bg-mamta-navy px-4 text-sm font-bold text-white">
            {t({ hi: "Solar Insurance की जानकारी लें", en: "Read about solar insurance" })}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const { t } = useI18n();
  const items: Copy[] = [
    { hi: "Kanpur में आसानी से बात", en: "Easy to reach in Kanpur" },
    { hi: "Solar solution की सलाह", en: "Solar solution consultation" },
    { hi: "On-grid, off-grid और hybrid", en: "On-grid, off-grid and hybrid" },
    { hi: "Installation assistance", en: "Installation assistance" },
    { hi: "Battery और inverter options", en: "Battery and inverter options" },
    { hi: "Subsidy की जानकारी", en: "Subsidy guidance" },
    { hi: "Maintenance और AMC की enquiry", en: "Maintenance and AMC enquiries" },
    { hi: "सीधी, ग्राहक वाली बातचीत", en: "Straight, customer-first conversation" },
  ];
  return (
    <section className="bg-mamta-foam px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "क्यों चुनें अपने Kanpur के Solar Partner को?", en: "Why talk to your Kanpur solar partner?" })}
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <li key={item.en} className="bg-white p-4">
              <span className="font-hind text-2xl font-bold text-mamta-sun">0{index + 1}</span>
              <p className="mt-2 text-sm font-semibold leading-snug">{t(item)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  const { t } = useI18n();
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
        <div>
          <img src="/images/brand/logo.webp" alt="" width={640} height={640} className="h-20 w-20" />
          <h2 className="mt-4 font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
            {t({ hi: "Kanpur से एक हरित भविष्य की ओर।", en: "From Kanpur, toward a greener everyday." })}
          </h2>
          <p className="mt-4 text-base leading-relaxed">
            {t({
              hi: "Mamta Green Infra Energy का उद्देश्य घरों और Businesses तक Solar Energy के विकल्प पहुंचाना है। Solar Panels, Inverters, Batteries और Installation Solutions के माध्यम से हम ग्राहकों को उनकी जरूरत के अनुसार सही Energy Solution चुनने में मदद करना चाहते हैं।",
              en: "Mamta Green Infra Energy wants to bring solar options to homes and businesses. Through solar panels, inverters, batteries and installation support, we help customers choose an energy setup that fits their need.",
            })}
          </p>
          <p className="mt-3 text-sm text-mamta-mute">
            {business.address.full}
          </p>
          <Link to="/about" className="mt-5 inline-flex font-bold text-mamta-green underline-offset-4 hover:underline">
            {t({ hi: "कंपनी के बारे में", en: "About the company" })}
          </Link>
        </div>
        <figure>
          <img
            src="/images/brand/showroom-concept.webp"
            alt={t({
              hi: "Mamta Green Infra Energy का showroom concept visual",
              en: "Showroom concept visual for Mamta Green Infra Energy",
            })}
            className="w-full object-cover"
            width={1600}
            height={900}
            loading="lazy"
          />
          <figcaption className="mt-2 text-xs leading-relaxed text-mamta-mute">
            {t({
              hi: "Showroom concept / brand visual। इसकी भौतिक दुकान की पुष्टि अलग से होनी है।",
              en: "Showroom concept / brand visual. A physical shop still needs to be confirmed.",
            })}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Final({ langHint }: { langHint: "hi" | "en" }) {
  const { t } = useI18n();
  return (
    <section className="bg-mamta-forest px-4 py-16 text-white sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Sun className="h-8 w-8 text-mamta-sun" aria-hidden="true" />
        <h2 className="mt-4 max-w-3xl font-hind text-4xl font-bold leading-[1.25] sm:text-6xl">
          {t({ hi: "कल का इंतजार क्यों? आज ही सूरज से दोस्ती करें!", en: "Why wait for tomorrow? Make friends with the sun today." })}
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
          {t({
            hi: "अपने घर या Business के लिए सही Solar Solution की जानकारी आज ही पाएं।",
            en: "Get the right solar information for your home or business today.",
          })}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={telHref(business.phones.primaryTel)} className="inline-flex min-h-12 items-center gap-2 bg-mamta-sun px-4 text-sm font-bold text-mamta-navy">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t({ hi: "Call Now", en: "Call now" })}
          </a>
          <button type="button" onClick={() => openWhatsApp(defaultEnquiry(langHint))} className="inline-flex min-h-12 items-center border border-white/30 px-4 text-sm font-bold">
            {t({ hi: "WhatsApp करें", en: "WhatsApp" })}
          </button>
          <Link to="/contact" className="inline-flex min-h-12 items-center px-2 text-sm font-bold text-mamta-sun">
            {t({ hi: "Site Survey की जानकारी लें", en: "Ask about a site survey" })}
          </Link>
        </div>
      </div>
    </section>
  );
}
