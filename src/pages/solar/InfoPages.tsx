import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { SiteShell } from "@/components/solar/Chrome";
import { Calculator } from "@/components/solar/Calculator";
import { EmiCalculator } from "@/components/solar/EmiCalculator";
import { EnquiryForm } from "@/components/solar/EnquiryForm";
import { FaqList } from "@/components/solar/FaqList";
import { PageHero } from "@/components/solar/PageHero";
import { ProjectGallery } from "@/components/solar/ProjectGallery";
import { business, telHref } from "@/config/business";
import { services } from "@/content/faq";
import { useI18n, type Copy } from "@/lib/i18n";
import { Seo } from "@/lib/seo";

function ShellPage({
  title,
  description,
  path,
  heading,
  lede,
  crumbs,
  children,
  image,
}: {
  title: string;
  description: string;
  path: string;
  heading: string;
  lede?: string;
  crumbs: { href?: string; label: string }[];
  children: ReactNode;
  image?: string;
}) {
  return (
    <SiteShell>
      <Seo title={title} description={description} path={path} />
      <PageHero title={heading} lede={lede} crumbs={crumbs} image={image} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">{children}</div>
    </SiteShell>
  );
}

export function CalculatorPage() {
  const { t, lang } = useI18n();
  return (
    <ShellPage
      title={lang === "hi" ? "Solar Calculator Kanpur | Mamta Green Infra Energy" : "Solar Savings Calculator | Mamta Green Infra Energy"}
      description={t({
        hi: "Kanpur के लिए illustrative solar calculator — capacity, generation, बचत और payback। यह quotation नहीं है।",
        en: "An illustrative solar calculator for Kanpur — capacity, generation, savings and payback. It is not a quotation.",
      })}
      path="/solar-calculator"
      heading={t({ hi: "अपनी बचत का अनुमान लगाएँ", en: "Estimate what you might save" })}
      lede={t({
        hi: "दर, धूप और खुद इस्तेमाल बदलने पर नतीजा बदलता है। Kanpur का मापा हुआ generation आंकड़ा इसमें दर्ज नहीं।",
        en: "The result changes when you change the tariff, sunlight and self-use. Measured Kanpur generation is not entered here.",
      })}
      crumbs={[{ href: "/", label: "Home" }, { label: t({ hi: "Calculator", en: "Calculator" }) }]}
      image="/images/projects/naubasta-rooftop.webp"
    >
      <Calculator variant="page" />
      <section className="mt-12">
        <h2 className="font-hind text-2xl font-bold text-mamta-ink">{t({ hi: "EMI planning calculator", en: "EMI planning calculator" })}</h2>
        <div className="mt-4"><EmiCalculator /></div>
      </section>
      <section className="mt-10 max-w-3xl space-y-3 text-sm leading-relaxed text-mamta-mute">
        <h2 className="font-hind text-2xl font-bold text-mamta-ink">{t({ hi: "हिसाब में क्या है, क्या नहीं", en: "What the sum includes" })}</h2>
        <p>{t({ hi: "खुद इस्तेमाल हुई units पूरे tariff पर गिनी गई हैं। बची units export rate पर — off-grid में export शून्य है। हर unit को retail rate पर नहीं घटाया गया।", en: "Units you use yourself are counted at the full tariff. The rest use the export rate — zero for off-grid. Not every unit is offset at the retail rate." })}</p>
        <p>{t({ hi: "Payback = (illustrative या आपका cost − subsidy) ÷ (सालाना बचत − maintenance)। Degradation, inverter बदलना, loan interest और tariff बदलाव बाहर हैं।", en: "Payback = (illustrative or your cost − subsidy) ÷ (annual savings − maintenance). Degradation, inverter replacement, loan interest and tariff changes are outside it." })}</p>
      </section>
    </ShellPage>
  );
}

export function SubsidyPage() {
  const { t, lang } = useI18n();
  const blocks: { title: Copy; text: Copy }[] = [
    {
      title: { hi: "योजना क्या है?", en: "What the scheme is" },
      text: {
        hi: "PM Surya Ghar: Muft Bijli Yojana फरवरी 2024 में शुरू हुई केंद्र सरकार की residential rooftop योजना है। MNRE के 2025-26 annual report के अनुसार यह grid से जुड़े residential उपभोक्ताओं के लिए national portal पर चलती है। लक्ष्य और आंकड़े समय के साथ अपडेट होते हैं, इसलिए आखिरी शब्द आधिकारिक पोर्टल का है।",
        en: "PM Surya Ghar: Muft Bijli Yojana is the central residential rooftop scheme launched in February 2024. According to the MNRE annual report 2025-26, it runs on the national portal for residential consumers with a grid connection. Targets and figures are updated over time, so the official portal has the last word.",
      },
    },
    {
      title: { hi: "कौन सोच सकता है?", en: "Who can look at it" },
      text: {
        hi: "आमतौर पर वही घर, जिसका DISCOM वाला residential connection हो और छत या terrace पर system लग सके। दूसरी solar subsidy न ली हो, यह भी शर्तों में आता है। Commercial कनेक्शन को यही household CFA नहीं मिलता। Special category states की दर अलग है। उत्तर प्रदेश उस सूची में नहीं है।",
        en: "Generally a home with a residential DISCOM connection and a roof or terrace that can take a system. Not having taken another solar subsidy is also part of the conditions. A commercial connection does not get this household assistance. Special-category states have a different rate. Uttar Pradesh is not in that list.",
      },
    },
    {
      title: { hi: "सहायता की published राशि", en: "The published assistance" },
      text: {
        hi: "MNRE annual report 2025-26 और PIB नोट के अनुसार, special category के अलावा, पहले 2 kW पर ₹30,000 प्रति kW और अगले 1 kW पर ₹18,000। 3 kW से ऊपर की अतिरिक्त capacity पर extra CFA नहीं। इस तरह 3 kW या अधिक पर अधिकतम ₹78,000। यह वेबसाइट की अपनी स्कीम नहीं है। पोर्टल पर जाँचें, क्योंकि नियम बदल सकते हैं। Calculator में राशि अपने आप नहीं भरी जाती।",
        en: "According to the MNRE annual report 2025-26 and a PIB note, outside special-category states the assistance is ₹30,000 per kW for the first 2 kW and ₹18,000 for the next 1 kW. There is no extra central assistance above 3 kW. That caps the amount at ₹78,000 for 3 kW or more. This is not a scheme of this website. Check the portal, because rules can change. The calculator does not fill the amount in by itself.",
      },
    },
    {
      title: { hi: "Modules की शर्त", en: "The module condition" },
      text: {
        hi: "उसी report के अनुसार CFA के लिए देश में बने solar cells वाले modules और ALMM सूची के modules मांगे जाते हैं। कौन सा module आपके quote में होगा, उपलब्धता पर निर्भर है। हम हर technology के stock का दावा नहीं करते।",
        en: "The same report says central assistance requires modules that use solar cells made in the country, and modules on the ALMM list. Which module is in your quote depends on availability. We do not claim stock of every technology.",
      },
    },
    {
      title: { hi: "आगे का रास्ता", en: "The path ahead" },
      text: {
        hi: "पोर्टल पर राज्य और DISCOM चुनकर registration, vendor का चयन, site survey, installation, DISCOM की inspection और net meter जहाँ लागू हो, फिर subsidy claim। Vendor को DISCOM के पास पंजीकरण और bank guarantee की अपनी प्रक्रिया होती है। Mamta Green Infra Energy जानकारी और कागजों में मदद कर सकती है। हम यह नहीं कहते कि company आज empanelled vendor है।",
        en: "Registration on the portal by choosing the state and DISCOM, vendor selection, a site survey, installation, DISCOM inspection and a net meter where it applies, then the subsidy claim. Vendors have their own registration and bank-guarantee process with the DISCOM. Mamta Green Infra Energy can help explain the papers. We do not say the company is an empanelled vendor today.",
      },
    },
  ];
  return (
    <ShellPage
      title="PM Surya Ghar Subsidy Kanpur | Mamta Green Infra Energy"
      description={t({
        hi: "Kanpur में PM Surya Ghar Muft Bijli Yojana की सरल जानकारी। आधिकारिक पोर्टल का लिंक। Empanelment का दावा नहीं।",
        en: "Plain information on PM Surya Ghar Muft Bijli Yojana for Kanpur, with the official portal link. No empanelment claim.",
      })}
      path="/solar-subsidy"
      heading={t({ hi: "सरकारी Solar Subsidy का फायदा उठाएं!", en: "Use the government solar subsidy." })}
      lede={t({ hi: "जानकारी यहाँ है। मंजूरी पोर्टल और DISCOM देती है।", en: "The information is here. The approval comes from the portal and the DISCOM." })}
      crumbs={[{ href: "/", label: "Home" }, { label: "Subsidy" }]}
    >
      <div className="max-w-3xl space-y-8">
        {blocks.map((block) => (
          <section key={block.title.en}>
            <h2 className="font-hind text-2xl font-bold leading-snug">{t(block.title)}</h2>
            <p className="mt-3 text-base leading-relaxed">{t(block.text)}</p>
          </section>
        ))}
        <a className="inline-flex min-h-11 items-center bg-mamta-green px-4 text-sm font-bold text-white" href={business.subsidyPortal} target="_blank" rel="noreferrer">
          pmsuryaghar.gov.in
        </a>
        <div className="border border-black/10 bg-white p-4">
          <h2 className="font-hind text-xl font-bold">{t({ hi: "Subsidy की जानकारी लें", en: "Ask about the subsidy" })}</h2>
          <div className="mt-4"><EnquiryForm interestDefault={lang === "hi" ? "Subsidy guidance" : "Subsidy guidance"} /></div>
        </div>
      </div>
    </ShellPage>
  );
}

export function InsurancePage() {
  const { t } = useI18n();
  const risks: Copy[] = [
    { hi: "आँधी, ओला या बाढ़ जैसे natural events — अगर policy cover करे", en: "Storm, hail or flood — if the policy covers them" },
    { hi: "आग", en: "Fire" },
    { hi: "Electrical damage", en: "Electrical damage" },
    { hi: "Equipment damage", en: "Equipment damage" },
    { hi: "Repair या replacement, limit के अंदर", en: "Repair or replacement, within the limit" },
  ];
  return (
    <ShellPage
      title={t({ hi: "Solar Insurance की जानकारी | Kanpur", en: "Solar Insurance Information | Kanpur" })}
      description={t({
        hi: "Solar insurance क्या cover कर सकती है, बिना गारंटी के। शर्तें insurer की policy पर निर्भर हैं।",
        en: "What solar insurance may cover, without a guarantee. Terms depend on the insurer's policy.",
      })}
      path="/solar-insurance"
      heading={t({ hi: "Solar में Investment कीजिए, सुरक्षा की जानकारी भी लीजिए।", en: "Invest in solar, and also ask about protection." })}
      lede={t({ hi: "हम insurance बेचने वाली company नहीं हैं। हम बात को साफ रखते हैं।", en: "We are not an insurance company. We keep the explanation plain." })}
      crumbs={[{ href: "/", label: "Home" }, { label: t({ hi: "Insurance", en: "Insurance" }) }]}
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="leading-relaxed">
            {t({
              hi: "Solar system एक खर्च है जो छत पर सालों रहता है। Insurance एक अलग उत्पाद है, जो covered risks में आर्थिक मदद कर सकता है। हर नुकसान, हर brand और हर पुराना सिस्टम automatically cover नहीं होता। Waiting period, exclusion और claim की कागजी प्रक्रिया policy में लिखी होती है।",
              en: "A solar system is a spend that stays on the roof for years. Insurance is a separate product that may help financially for covered risks. Not every loss, every brand and every older system is covered automatically. Waiting periods, exclusions and claim paperwork are written in the policy.",
            })}
          </p>
          <ul className="mt-6 space-y-2">
            {risks.map((risk) => (
              <li key={risk.en} className="border-l-2 border-mamta-sun pl-3 text-sm leading-relaxed">{t(risk)}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-mamta-mute">
            {t({
              hi: "कोई coverage, premium या insurer partnership यहाँ घोषित नहीं। पॉलिसी दस्तावेज ही अंतिम है।",
              en: "No coverage, premium or insurer partnership is declared here. The policy document is final.",
            })}
          </p>
        </div>
        <div className="border border-black/10 bg-white p-4">
          <h2 className="font-hind text-xl font-bold">{t({ hi: "Solar Insurance की जानकारी लें", en: "Ask about solar insurance" })}</h2>
          <div className="mt-4"><EnquiryForm interestDefault="Solar insurance assistance" /></div>
        </div>
      </div>
    </ShellPage>
  );
}

export function ProjectsPage() {
  const { t } = useI18n();
  return (
    <ShellPage
      title={t({ hi: "Solar Projects in Kanpur | Mamta Green Infra Energy", en: "Solar Projects in Kanpur | Mamta Green Infra Energy" })}
      description={t({
        hi: "Naubasta, Jarauli और Barra, Kanpur की छतों पर वास्तविक solar फोटो। पता और capacity सार्वजनिक नहीं।",
        en: "Actual solar photographs from roofs in Naubasta, Jarauli and Barra, Kanpur. Addresses and capacity are not published.",
      })}
      path="/projects"
      heading={t({ hi: "Kanpur में Solar की नई शुरुआत।", en: "A new solar start in Kanpur." })}
      lede={t({
        hi: "तीन installation फोटो। इलाका चौड़ा रखा गया है ताकि घर का नंबर सार्वजनिक न हो।",
        en: "Three installation photographs. The locality is kept broad so the house number is not public.",
      })}
      crumbs={[{ href: "/", label: "Home" }, { label: t({ hi: "Projects", en: "Projects" }) }]}
      image="/images/projects/jarauli-structure.webp"
    >
      <ProjectGallery />
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-mamta-mute">
        {t({
          hi: "इन तस्वीरों से system का kW, खर्च या मासिक बचत नहीं निकाली जा सकती। और परियोजनाएँ जुड़ेंगी जब ग्राहक सार्वजनिक उपयोग की अनुमति देंगे।",
          en: "System kW, cost or monthly savings cannot be read from these pictures. More projects will be added when customers allow public use.",
        })}
      </p>
    </ShellPage>
  );
}

export function AboutPage() {
  const { t } = useI18n();
  return (
    <ShellPage
      title={t({ hi: "Mamta Green Infra Energy | Solar Company in Barra, Kanpur", en: "About Mamta Green Infra Energy | Kanpur" })}
      description={t({
        hi: "Damodar Nagar, Barra, Kanpur से solar panels, inverters, batteries और installation assistance।",
        en: "Solar panels, inverters, batteries and installation assistance from Damodar Nagar, Barra, Kanpur.",
      })}
      path="/about"
      heading={t({ hi: "Kanpur से एक हरित भविष्य की ओर।", en: "From Kanpur, toward a greener everyday." })}
      lede={t({
        hi: "स्थानीय पहुँच। साफ बात। जो पुष्ट नहीं, वह वेबसाइट पर दावा नहीं।",
        en: "Local access. Plain speech. What is not confirmed is not claimed on the website.",
      })}
      crumbs={[{ href: "/", label: "Home" }, { label: t({ hi: "About", en: "About" }) }]}
      image="/images/brand/showroom-concept.webp"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 text-base leading-relaxed">
          <img src="/images/brand/logo.webp" alt="Mamta Green Infra Energy" className="h-24 w-24" width={640} height={640} />
          <p>{t({
            hi: "Mamta Green Infra Energy का उद्देश्य घरों और Businesses तक Solar Energy के विकल्प पहुंचाना है। Solar Panels, Inverters, Batteries और Installation Solutions के माध्यम से हम ग्राहकों को उनकी जरूरत के अनुसार सही Energy Solution चुनने में मदद करना चाहते हैं।",
            en: "Mamta Green Infra Energy wants to bring solar options to homes and businesses. Through panels, inverters, batteries and installation support, we help customers choose an energy setup that fits the need.",
          })}</p>
          <p>{t({
            hi: "पता Plot No. 436, Damodar Nagar, Barra, Kanpur है। सेवा की बात Kanpur, Barra, Damodar Nagar, Naubasta, Kanpur South और Kanpur Nagar के आसपास होती है। दूर का इलाका call पर पुष्ट करें।",
            en: "The address is Plot No. 436, Damodar Nagar, Barra, Kanpur. Conversations are around Kanpur, Barra, Damodar Nagar, Naubasta, Kanpur South and Kanpur Nagar. Confirm a farther locality on a call.",
          })}</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.title.en} className="border border-black/10 bg-white p-3 text-sm">
                <span className="font-bold">{t(service.title)}</span>
                <span className="mt-1 block text-mamta-mute">{t(service.text)}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <img src="/images/brand/showroom-concept.webp" alt={t({ hi: "Showroom concept visual", en: "Showroom concept visual" })} className="w-full object-cover" />
          <figcaption className="mt-2 text-xs leading-relaxed text-mamta-mute">
            {t({
              hi: "यह showroom concept और brand visual है। दुकान का भौतिक पता इसी plot से अलग हो तो उसे अलग से पुष्ट किया जाएगा। संस्थापक, स्थापना वर्ष या प्रमाणपत्र यहाँ नहीं जोड़े गए, क्योंकि वे पुष्ट नहीं हैं।",
              en: "This is a showroom concept and brand visual. If the physical shop differs from this plot, that will be confirmed separately. Founder, year of establishment and certificates are not added here, because they are not confirmed.",
            })}
          </figcaption>
        </figure>
      </div>
    </ShellPage>
  );
}

export function ContactPage() {
  const { t, lang } = useI18n();
  return (
    <ShellPage
      title={t({ hi: "Contact Solar Company in Kanpur | Mamta Green", en: "Contact a Solar Company in Kanpur | Mamta Green" })}
      description={t({
        hi: "Mamta Green Infra Energy, Plot 436, Damodar Nagar, Barra, Kanpur. Call +91 8707066820 या WhatsApp enquiry।",
        en: "Mamta Green Infra Energy, Plot 436, Damodar Nagar, Barra, Kanpur. Call +91 8707066820 or send a WhatsApp enquiry.",
      })}
      path="/contact"
      heading={t({ hi: "आज बात कर लीजिए।", en: "Have the conversation today." })}
      lede={t({ hi: "Form server पर नहीं जाता। वह WhatsApp सन्देश तैयार करता है।", en: "The form does not go to a server. It prepares a WhatsApp message." })}
      crumbs={[{ href: "/", label: "Home" }, { label: t({ hi: "Contact", en: "Contact" }) }]}
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4 text-sm leading-relaxed">
          <p className="font-hind text-2xl font-bold">{business.name}</p>
          <p>{business.address.full}</p>
          <p><a className="font-bold text-mamta-green" href={telHref(business.phones.primaryTel)}>{business.phones.primaryDisplay}</a> · {t({ hi: "मुख्य नंबर", en: "Primary" })}</p>
          <p><a href={telHref(business.phones.secondaryTel)}>{business.phones.secondaryDisplay}</a></p>
          <p><a href={telHref(business.phones.additionalTel)}>{business.phones.additionalDisplay}</a></p>
          <p><a className="font-semibold underline-offset-2 hover:underline" href={business.mapsUrl} target="_blank" rel="noreferrer">{t({ hi: "Google Maps पर दिशा", en: "Directions on Google Maps" })}</a></p>
          <iframe title={t({ hi: "दफ्तर का नक्शा", en: "Map of the address" })} src={business.mapsEmbed} className="h-64 w-full border border-black/10" loading="lazy" />
          <p className="text-xs text-mamta-mute">{lang === "hi" ? "Email और business hours अभी प्रकाशित नहीं, क्योंकि पुष्ट नहीं।" : "Email and business hours are not published yet, because they are not confirmed."}</p>
        </div>
        <div className="border border-black/10 bg-white p-4 sm:p-6">
          <EnquiryForm />
        </div>
      </div>
    </ShellPage>
  );
}

export function FaqPage() {
  const { t } = useI18n();
  return (
    <ShellPage
      title={t({ hi: "Solar FAQ Kanpur | Mamta Green Infra Energy", en: "Solar FAQ | Mamta Green Infra Energy" })}
      description={t({
        hi: "Kanpur में solar लागत, kW, subsidy, battery, बारिश और maintenance के सीधे जवाब।",
        en: "Straight answers on solar cost, kW, subsidy, batteries, rain and maintenance in Kanpur.",
      })}
      path="/faq"
      heading={t({ hi: "सवाल छोटे रखिए। जवाब साफ हैं।", en: "Keep the question short. The answers are plain." })}
      crumbs={[{ href: "/", label: "Home" }, { label: "FAQ" }]}
    >
      <div className="max-w-3xl">
        <FaqList />
      </div>
    </ShellPage>
  );
}

export function PrivacyPage() {
  const { t } = useI18n();
  return (
    <ShellPage
      title="Privacy Policy | Mamta Green Infra Energy"
      description={t({ hi: "Mamta Green Infra Energy वेबसाइट आपकी enquiry को server पर save नहीं करती।", en: "The Mamta Green Infra Energy website does not save your enquiry on a server." })}
      path="/privacy-policy"
      heading={t({ hi: "Privacy Policy", en: "Privacy Policy" })}
      crumbs={[{ href: "/", label: "Home" }, { label: "Privacy" }]}
      image="/images/projects/barra-rooftop.webp"
    >
      <div className="max-w-3xl space-y-4 text-sm leading-relaxed">
        <p>{t({ hi: "यह वेबसाइट Mamta Green Infra Energy, Plot No. 436, Damodar Nagar, Barra, Kanpur की जानकारी दिखाती है।", en: "This website shows information for Mamta Green Infra Energy, Plot No. 436, Damodar Nagar, Barra, Kanpur." })}</p>
        <p>{t({ hi: "Enquiry form आपके browser में रहता है। Submit करने पर हम उसे अपने database में नहीं लिखते। आप चाहें तो वही पाठ WhatsApp पर खुलता है। WhatsApp अपनी नीति से चलता है।", en: "The enquiry form stays in your browser. On submit we do not write it to our database. If you choose, the same text opens in WhatsApp. WhatsApp runs under its own policy." })}</p>
        <p>{t({ hi: "भाषा की पसंद localStorage में रखी जाती है। यह विज्ञापन प्रोफाइल नहीं है।", en: "The language choice is kept in localStorage. It is not an advertising profile." })}</p>
        <p>{t({ hi: "कॉल लिंक आपके फोन ऐप को खोलते हैं। नक्शा Google को खोलता है।", en: "Call links open your phone app. The map opens Google." })}</p>
        <p>{t({ hi: "Privacy का सवाल हो तो मुख्य नंबर पर बात करें। अलग email प्रकाशित नहीं है।", en: "If you have a privacy question, speak on the primary number. A separate email is not published." })}</p>
      </div>
    </ShellPage>
  );
}

export function TermsPage() {
  const { t } = useI18n();
  return (
    <ShellPage
      title="Terms and Conditions | Mamta Green Infra Energy"
      description={t({ hi: "वेबसाइट के अनुमान quotation नहीं हैं। Solar की शर्तें site survey और लिखित quote पर हैं।", en: "Website estimates are not quotations. Solar terms sit in the site survey and the written quote." })}
      path="/terms-and-conditions"
      heading={t({ hi: "Terms and Conditions", en: "Terms and Conditions" })}
      crumbs={[{ href: "/", label: "Home" }, { label: "Terms" }]}
    >
      <div className="max-w-3xl space-y-4 text-sm leading-relaxed">
        <p>{t({ hi: "इस वेबसाइट का उपयोग जानकारी के लिए है। Calculator, quiz और उदाहरण बिल इंजीनियरिंग डिजाइन या कीमत की पेशकश नहीं हैं।", en: "This website is for information. The calculator, quiz and example bill are not an engineering design or a price offer." })}</p>
        <p>{t({ hi: "Generation, बचत, payback और छत का क्षेत्र editable assumptions पर है। Kanpur DISCOM की आधिकारिक दर होने का दावा नहीं।", en: "Generation, savings, payback and roof area sit on editable assumptions. They are not claimed as the official Kanpur DISCOM tariff." })}</p>
        <p>{t({ hi: "Subsidy सरकार और eligibility की विषय है। Insurance insurer की policy की विषय है। Net metering DISCOM की विषय है।", en: "Subsidy is a matter for the government and eligibility. Insurance is a matter for the insurer's policy. Net metering is a matter for the DISCOM." })}</p>
        <p>{t({ hi: "Product की brand, warranty, stock और कीमत लिखित quotation में आएगी। वेबसाइट पर उनकी अनुपस्थिति जानबूझकर है।", en: "Product brand, warranty, stock and price will come in a written quotation. Their absence on the website is deliberate." })}</p>
        <p>{t({ hi: "Project फोटो Kanpur की छतों के हैं। उनसे क्षमता या ग्राहक पहचान न निकालें।", en: "Project photographs are Kanpur roofs. Do not read capacity or customer identity from them." })}</p>
        <p>{t({ hi: "विवाद की स्थिति में बातचीत Kanpur, उत्तर प्रदेश से जुड़ी मानी जाएगी। कंपनी का कानूनी रूप और GSTIN यहाँ दर्ज नहीं, क्योंकि पुष्ट प्रतिलिपि वेबसाइट पर नहीं जोड़ी गई।", en: "If a dispute arises, the conversation is treated as connected to Kanpur, Uttar Pradesh. The legal form of the company and GSTIN are not recorded here, because a confirmed copy was not added to the website." })}</p>
        <p><Link className="font-semibold text-mamta-green" to="/contact">{t({ hi: "संपर्क करें", en: "Contact" })}</Link></p>
      </div>
    </ShellPage>
  );
}

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <Seo title="Page not found | Mamta Green Infra Energy" description="The page was not found." path="/404" />
      <div className="mx-auto max-w-3xl px-4 py-24">
        <h1 className="font-hind text-4xl font-bold">{t({ hi: "यह पेज नहीं मिला।", en: "This page was not found." })}</h1>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center bg-mamta-sun px-4 text-sm font-bold text-mamta-navy">{t({ hi: "Home पर जाएँ", en: "Go home" })}</Link>
      </div>
    </SiteShell>
  );
}
