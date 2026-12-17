import { useState } from "react";
import { Building2, Factory, Hospital, School, Store, House, Landmark } from "lucide-react";
import { business } from "@/config/business";
import { useI18n, type Copy } from "@/lib/i18n";

const reviews: { quote: Copy; who: Copy; kind: Copy }[] = [
  {
    quote: {
      hi: "पहले हर महीने बिजली के बिल की चिंता रहती थी। Solar लगवाने के बाद अपनी बिजली की खपत और बचत समझना काफी आसान हो गया।",
      en: "The monthly bill used to be a worry. After solar, understanding use and saving became much easier.",
    },
    who: { hi: "Sample Residential Customer, Kanpur", en: "Sample Residential Customer, Kanpur" },
    kind: { hi: "On-grid · घर", en: "On-grid · home" },
  },
  {
    quote: {
      hi: "हम अपनी दुकान के लिए Solar के विकल्प देख रहे थे। अलग-अलग Systems की जानकारी एक ही जगह मिलने से फैसला लेना आसान लगा।",
      en: "We were looking at solar for the shop. Seeing the systems in one place made the decision easier.",
    },
    who: { hi: "Sample Business Customer", en: "Sample Business Customer" },
    kind: { hi: "Commercial · दुकान", en: "Commercial · shop" },
  },
  {
    quote: {
      hi: "Hybrid Solar और Battery Backup के बारे में सरल भाषा में जानकारी मिलना बहुत उपयोगी रहा।",
      en: "Plain-language information on hybrid solar and battery backup was genuinely useful.",
    },
    who: { hi: "Sample Homeowner", en: "Sample Homeowner" },
    kind: { hi: "Hybrid · backup", en: "Hybrid · backup" },
  },
  {
    quote: {
      hi: "Subsidy की प्रक्रिया को कदम-दर-कदम पढ़कर सवाल पूछना आसान हो गया। Approval का वादा किसी ने नहीं किया।",
      en: "Reading the subsidy steps made it easier to ask questions. Nobody promised an approval.",
    },
    who: { hi: "Sample Homeowner, Barra", en: "Sample Homeowner, Barra" },
    kind: { hi: "Subsidy guidance", en: "Subsidy guidance" },
  },
];

const campaigns: { title: Copy; line: Copy }[] = [
  { title: { hi: "Summer Solar Campaign", en: "Summer Solar Campaign" }, line: { hi: "कानपुर की छतों पर, बचत की नई शुरुआत।", en: "A new start for savings on Kanpur roofs." } },
  { title: { hi: "Festive Solar Campaign", en: "Festive Solar Campaign" }, line: { hi: "आज की धूप, कल की बचत।", en: "Today’s sunlight, tomorrow’s saving." } },
  { title: { hi: "Residential awareness", en: "Residential awareness" }, line: { hi: "छत खाली क्यों? उसे काम पर लगाइए!", en: "Why leave the roof idle? Put it to work." } },
  { title: { hi: "Commercial consultation", en: "Commercial consultation" }, line: { hi: "दुकान हो या Factory, Solar है समझदारी।", en: "Shop or factory, solar is the sensible conversation." } },
  { title: { hi: "Battery upgrade", en: "Battery upgrade" }, line: { hi: "Power Cut आए, तैयारी पहले से हो।", en: "When a power cut comes, the preparation is already done." } },
];

const applications = [
  { icon: House, hi: "घर", en: "Homes" },
  { icon: Store, hi: "दुकान", en: "Shops" },
  { icon: Landmark, hi: "Offices", en: "Offices" },
  { icon: School, hi: "Schools", en: "Schools" },
  { icon: Hospital, hi: "Hospitals", en: "Hospitals" },
  { icon: Factory, hi: "Factories", en: "Factories" },
  { icon: Building2, hi: "Commercial buildings", en: "Commercial buildings" },
];

export function Testimonials() {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const item = reviews[index];
  return (
    <section className="bg-mamta-navy px-4 py-16 text-white sm:px-6 lg:py-20" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-mamta-sun">Sample Review — Demo Content</p>
        <h2 id="reviews-heading" className="mt-3 max-w-3xl font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "हमारे ग्राहकों की जुबानी, Solar की कहानी।", en: "Solar, in the words of customers." })}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
          {t({
            hi: "नीचे के अनुभव काल्पनिक हैं, सिर्फ design दिखाने के लिए। असली review admin approval के बाद ही प्रकाशित होगा।",
            en: "The experiences below are fictional, only to show the design. A real review would be published only after admin approval.",
          })}
        </p>
        <figure className="mt-8 border border-white/15 bg-white/5 p-6 sm:p-8">
          <blockquote className="font-hind text-2xl font-semibold leading-[1.45] sm:text-3xl">“{t(item.quote)}”</blockquote>
          <figcaption className="mt-6 text-sm">
            <span className="block font-bold text-mamta-sun">{t(item.who)}</span>
            <span className="text-white/70">{t(item.kind)}</span>
          </figcaption>
        </figure>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" className="min-h-11 border border-white/30 px-4 text-sm font-bold" onClick={() => setIndex((value) => (value + reviews.length - 1) % reviews.length)}>
            {t({ hi: "पिछला", en: "Previous" })}
          </button>
          <button type="button" className="min-h-11 bg-mamta-sun px-4 text-sm font-bold text-mamta-navy" onClick={() => setIndex((value) => (value + 1) % reviews.length)}>
            {t({ hi: "अगला", en: "Next" })}
          </button>
          {reviews.map((review, reviewIndex) => (
            <button key={review.who.en} type="button" aria-label={`${reviewIndex + 1}`} className={`h-2.5 w-2.5 rounded-full ${reviewIndex === index ? "bg-mamta-sun" : "bg-white/30"}`} onClick={() => setIndex(reviewIndex)} />
          ))}
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border border-dashed border-white/25 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-sun">Video testimonial · Demo</p>
            <p className="mt-2 font-hind text-xl font-bold">{t({ hi: "ग्राहक का वीडियो यहाँ चलेगा", en: "A customer video would play here" })}</p>
            <p className="mt-2 text-sm text-white/70">{t({ hi: "कोई असली वीडियो नहीं जोड़ा गया। Production में approved link ही चलेगा।", en: "No real video is attached. Production would play an approved link only." })}</p>
          </div>
          <form className="bg-white p-5 text-mamta-ink" onSubmit={(event) => { event.preventDefault(); }}>
            <h3 className="font-hind text-xl font-bold">{t({ hi: "Share Your Experience", en: "Share Your Experience" })}</h3>
            <p className="mt-1 text-xs text-mamta-mute">{t({ hi: "Demo form — सर्वर पर save नहीं होता।", en: "Demo form — nothing is saved on a server." })}</p>
            <label className="mt-3 block text-sm font-semibold">
              {t({ hi: "आपका अनुभव", en: "Your experience" })}
              <textarea className="mt-1 min-h-24 w-full border border-black/15 p-2 text-sm" name="experience" />
            </label>
            <button type="submit" className="mt-3 min-h-11 bg-mamta-green px-4 text-sm font-bold text-white">
              {t({ hi: "Approval के लिए भेजें (preview)", en: "Send for approval (preview)" })}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function GoogleReviewsPreview() {
  const { t } = useI18n();
  const href = business.googleReviewUrl || "/contact";
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="google-heading">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-green">Sample layout — not a live Google rating</p>
        <h2 id="google-heading" className="mt-3 font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "Google पर पहचान, Customer के मन में भरोसा।", en: "A Google presence customers can trust." })}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-mamta-mute">
          {t({
            hi: "यहाँ कोई review count या star rating गढ़ा नहीं गया। Client का Google Business Profile जुड़ने के बाद असली reviews यहाँ आ सकते हैं।",
            en: "No review count or star rating is invented here. Real reviews can appear after the client’s Google Business Profile is connected.",
          })}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.slice(0, 3).map((review) => (
            <article key={review.who.en} className="border border-black/10 bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-mamta-sun">Sample Review — Demo Content</p>
              <p className="mt-3 text-sm leading-relaxed">{t(review.quote)}</p>
              <p className="mt-4 text-xs font-semibold text-mamta-mute">{t(review.who)}</p>
            </article>
          ))}
        </div>
        <a className="mt-6 inline-flex min-h-11 items-center bg-mamta-navy px-4 text-sm font-bold text-white" href={href} {...(business.googleReviewUrl ? { target: "_blank", rel: "noreferrer" } : {})}>
          {t({ hi: "Google पर अपना अनुभव साझा करें", en: "Share your experience on Google" })}
        </a>
      </div>
    </section>
  );
}

export function BeforeAfter() {
  const { t } = useI18n();
  const [pos, setPos] = useState(58);
  return (
    <section className="bg-mamta-foam px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="compare-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="compare-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "छत पहले और बाद में — एक उदाहरण।", en: "A roof, before and after — an illustration." })}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mamta-mute">
          {t({
            hi: "एक ही छत के matching before-and-after फोटो फाइल में नहीं हैं। यह slider illustrative है। असली तुलना client के फोटो आने पर जोड़ी जा सकती है।",
            en: "Matching before-and-after photos of the same roof are not on file. This slider is illustrative. A real comparison can be added when the client supplies photographs.",
          })}
        </p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden bg-mamta-navy">
          <img src="/images/products/installation-illustrative.webp" alt={t({ hi: "Illustrative installation photograph, stock", en: "Illustrative installation photograph, stock" })} className="absolute inset-0 h-full w-full object-cover" />
          <img
            src="/images/projects/naubasta-rooftop.webp"
            alt={t({ hi: "Kanpur rooftop photograph, client", en: "Kanpur rooftop photograph, client" })}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />
          <span className="absolute left-3 top-3 bg-black/60 px-2 py-1 text-[11px] font-bold uppercase text-white">Illustrative</span>
          <span className="absolute right-3 top-3 bg-black/60 px-2 py-1 text-[11px] font-bold uppercase text-white">Client roof</span>
          <input
            className="absolute inset-x-6 bottom-4"
            type="range"
            min={8}
            max={92}
            value={pos}
            aria-label={t({ hi: "तुलना खिसकाएँ", en: "Drag the comparison" })}
            onChange={(event) => setPos(Number(event.target.value))}
          />
        </div>
      </div>
    </section>
  );
}

export function Applications() {
  const { t } = useI18n();
  return (
    <section className="px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="uses-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="uses-heading" className="font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "घर से Factory तक — संभावित उपयोग।", en: "From homes to factories — possible uses." })}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-mamta-mute">
          {t({
            hi: "ये completed projects नहीं हैं। ये वो जगहें हैं जहाँ solar की बात हो सकती है।",
            en: "These are not completed projects. They are the kinds of places where a solar conversation can start.",
          })}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {applications.map((item) => (
            <li key={item.en} className="flex min-h-28 flex-col justify-between border border-black/10 bg-white p-4">
              <item.icon className="h-6 w-6 text-mamta-green" aria-hidden="true" />
              <span className="mt-4 font-hind text-lg font-bold">{t({ hi: item.hi, en: item.en })}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Campaigns() {
  const { t } = useI18n();
  return (
    <section id="campaigns" className="bg-[#042216] px-4 py-16 text-white sm:px-6 lg:py-20" aria-labelledby="campaign-heading">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-sun">Sample campaign — not an active offer</p>
        <h2 id="campaign-heading" className="mt-3 font-hind text-3xl font-bold leading-[1.3] sm:text-4xl">
          {t({ hi: "मौसम और त्योहार पर बात कैसे दिख सकती है।", en: "How a season or a festival could be talked about." })}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/70">
          {t({ hi: "कोई discount सक्रिय नहीं है। कीमत गढ़ी नहीं गई।", en: "No discount is active. No price has been invented." })}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {campaigns.map((campaign) => (
            <article key={campaign.title.en} className="border border-white/15 bg-white/5 p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-mamta-sun">Sample</p>
              <h3 className="mt-2 font-hind text-2xl font-bold">{t(campaign.title)}</h3>
              <p className="mt-3 font-hind text-lg leading-snug">{t(campaign.line)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
