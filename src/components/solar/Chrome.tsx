import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { business, telHref } from "@/config/business";
import { products } from "@/content/products";
import { solutions } from "@/content/solutions";
import { useI18n, type Copy } from "@/lib/i18n";
import { LocalBusinessJson } from "@/lib/seo";
import { defaultEnquiry, openWhatsApp } from "@/lib/whatsapp";
import { WhatsAppPreview } from "@/components/solar/WhatsAppPreview";
import { SolarMitra } from "@/components/solar/SolarMitra";
import { cn } from "@/lib/utils";

const nav: { to: string; label: Copy; end?: boolean; mega?: boolean }[] = [
  { to: "/", label: { hi: "Home", en: "Home" }, end: true },
  { to: "/solar-solutions", label: { hi: "Solar Solutions", en: "Solar Solutions" } },
  { to: "/products", label: { hi: "Products", en: "Products" }, mega: true },
  { to: "/solar-calculator", label: { hi: "Solar Calculator", en: "Solar Calculator" } },
  { to: "/projects", label: { hi: "Our Projects", en: "Our Projects" } },
  { to: "/solar-subsidy", label: { hi: "Subsidy", en: "Subsidy" } },
  { to: "/about", label: { hi: "About Us", en: "About Us" } },
  { to: "/contact", label: { hi: "Contact", en: "Contact" } },
];

function Logo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <img
      src="/images/brand/logo.webp"
      alt="Mamta Green Infra Energy"
      width={640}
      height={640}
      className={className}
    />
  );
}

function LangSwitch() {
  const { lang, setLang, t } = useI18n();
  const item = (active: boolean) =>
    cn(
      "min-h-9 min-w-9 px-2 text-xs font-bold",
      active ? "bg-mamta-navy text-white" : "text-mamta-ink hover:bg-mamta-foam",
    );
  return (
    <div role="group" aria-label={t({ hi: "भाषा", en: "Language" })} className="flex border border-black/15">
      <button type="button" className={item(lang === "hi")} aria-pressed={lang === "hi"} onClick={() => setLang("hi")}>
        हिं
      </button>
      <button type="button" className={item(lang === "en")} aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
    </div>
  );
}

function Announcement() {
  const { t } = useI18n();
  const promo = business.promo.enabled
    ? t({ hi: business.promo.hi, en: business.promo.en })
    : "";
  return (
    <div className="bg-mamta-forest text-white">
      {promo ? (
        <Link to={business.promo.href} className="block bg-mamta-sun px-4 py-2 text-center text-sm font-semibold text-mamta-navy">
          {promo}
        </Link>
      ) : null}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-[13px] leading-relaxed sm:justify-between">
        <p className="text-center sm:text-left">
          <span aria-hidden="true">☀️ </span>
          {t({
            hi: "हर घर सोलर, हर घर खुशहाली",
            en: "Solar for every home, comfort for every home",
          })}
          <span className="mx-2 text-white/40">|</span>
          {t({
            hi: "Solar Subsidy की जानकारी के लिए संपर्क करें",
            en: "Ask today for solar subsidy information",
          })}
        </p>
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1 text-white/80">
            <MapPin className="h-3.5 w-3.5 text-mamta-sun" aria-hidden="true" />
            Kanpur
          </span>
          <a className="font-semibold text-mamta-sun underline-offset-2 hover:underline" href={telHref(business.phones.primaryTel)}>
            {business.phones.primaryDisplay}
          </a>
          <Link to="/contact" className="font-semibold underline-offset-2 hover:underline">
            {t({ hi: "Enquiry", en: "Enquiry" })}
          </Link>
        </p>
      </div>
    </div>
  );
}

function Header() {
  const { t } = useI18n();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-40 border-b bg-white/95 backdrop-blur", scrolled ? "border-black/10 shadow-sm" : "border-transparent")}>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <Logo className="h-11 w-11 shrink-0 sm:h-14 sm:w-14" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-sans text-sm font-extrabold tracking-tight text-mamta-forest sm:text-base">
              Mamta Green
            </span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-mamta-mute sm:block">
              Infra Energy · Kanpur
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-0.5 xl:flex" aria-label={t({ hi: "मुख्य मेनू", en: "Primary" })}>
          {nav.map((item) =>
            item.mega ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setMega(true)}
                onMouseLeave={() => setMega(false)}
              >
                <div className="flex items-center">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn("whitespace-nowrap px-1.5 py-3 text-[12.5px] font-semibold", isActive ? "text-mamta-green" : "text-mamta-ink hover:text-mamta-green")
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                  <button
                    type="button"
                    className="px-1 py-3 text-mamta-ink"
                    aria-expanded={mega}
                    aria-controls="product-mega"
                    onClick={() => setMega((value) => !value)}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{t({ hi: "उत्पाद मेनू", en: "Product menu" })}</span>
                  </button>
                </div>
                {mega ? (
                  <div id="product-mega" className="absolute left-0 top-full z-50 w-[34rem] border border-black/10 bg-white p-4 shadow-card">
                    <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-mamta-mute">
                      {t({ hi: "छह श्रेणियाँ", en: "Six categories" })}
                    </p>
                    <ul className="grid grid-cols-2 gap-1">
                      {products.map((product) => (
                        <li key={product.slug}>
                          <Link
                            to={`/products/${product.slug}`}
                            className="block px-2 py-2 hover:bg-mamta-foam"
                            onClick={() => setMega(false)}
                          >
                            <span className="block text-sm font-bold text-mamta-ink">{t(product.title)}</span>
                            <span className="mt-0.5 block font-hind text-[13px] leading-snug text-mamta-mute">{t(product.heading)}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn("whitespace-nowrap px-1.5 py-3 text-[12.5px] font-semibold", isActive ? "text-mamta-green" : "text-mamta-ink hover:text-mamta-green")
                }
              >
                {t(item.label)}
              </NavLink>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-3">
          <LangSwitch />
          <a
            href={telHref(business.phones.primaryTel)}
            className="hidden min-h-10 items-center gap-1 border border-mamta-navy px-3 text-sm font-semibold text-mamta-navy sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t({ hi: "Call करें", en: "Call" })}
          </a>
          <Link
            to="/contact"
            className="inline-flex min-h-10 items-center bg-mamta-sun px-2.5 text-xs font-bold text-mamta-navy sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">Solar</span>
            <span className="hidden sm:inline">{t({ hi: "Solar लगवाएं", en: "Get solar" })}</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-black/15 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">{t({ hi: "मेनू खोलें", en: "Open menu" })}</span>
          </button>
        </div>
      </div>

      {open
        ? createPortal(
            <div id="mobile-nav" role="dialog" aria-modal="true" aria-label={t({ hi: "मेनू", en: "Menu" })} className="fixed inset-0 z-[60] overflow-y-auto bg-mamta-navy text-white xl:hidden">
              <div className="flex items-center justify-between px-4 py-3">
                <Logo className="h-12 w-12" />
                <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-white/20" onClick={() => setOpen(false)}>
                  <X className="h-5 w-5" />
                  <span className="sr-only">{t({ hi: "बंद करें", en: "Close" })}</span>
                </button>
              </div>
              <nav className="flex flex-col px-4 pb-28" aria-label={t({ hi: "मुख्य मेनू", en: "Primary" })}>
                {nav.map((item) => (
                  <NavLink key={item.to} to={item.to} end={item.end} className="border-b border-white/10 py-3 font-hind text-xl font-semibold" onClick={() => setOpen(false)}>
                    {t(item.label)}
                  </NavLink>
                ))}
                <button
                  type="button"
                  className="mt-4 min-h-11 border border-mamta-sun px-3 text-left text-sm font-bold text-mamta-sun"
                  onClick={() => {
                    setOpen(false);
                    window.dispatchEvent(new Event("mamta-open-mitra"));
                  }}
                >
                  Solar Mitra ☀️
                </button>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-mamta-sun">
                  {t({ hi: "Products", en: "Products" })}
                </p>
                {products.map((product) => (
                  <Link key={product.slug} to={`/products/${product.slug}`} className="py-2 text-sm text-white/85" onClick={() => setOpen(false)}>
                    {t(product.title)}
                  </Link>
                ))}
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}

function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="bg-[#042216] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="h-16 w-16" />
          <p className="mt-4 font-hind text-lg font-semibold leading-snug">{business.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {t({
              hi: "Mamta Green Infra Energy, Kanpur — घर और business के लिए solar panels, inverters, batteries और installation assistance।",
              en: "Mamta Green Infra Energy, Kanpur — solar panels, inverters, batteries and installation assistance for homes and businesses.",
            })}
          </p>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-sun">{t({ hi: "Products", en: "Products" })}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {products.map((product) => (
              <li key={product.slug}>
                <Link className="text-white/80 hover:text-white" to={`/products/${product.slug}`}>
                  {t(product.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-sun">{t({ hi: "Solutions", en: "Solutions" })}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link className="text-white/80 hover:text-white" to={`/solar-solutions/${solution.slug}`}>
                  {t(solution.title)}
                </Link>
              </li>
            ))}
            <li><Link className="text-white/80 hover:text-white" to="/solar-calculator">{t({ hi: "Solar Calculator", en: "Solar Calculator" })}</Link></li>
            <li><Link className="text-white/80 hover:text-white" to="/solar-subsidy">{t({ hi: "Subsidy", en: "Subsidy" })}</Link></li>
            <li><Link className="text-white/80 hover:text-white" to="/solar-insurance">{t({ hi: "Solar Insurance", en: "Solar Insurance" })}</Link></li>
            <li><Link className="text-white/80 hover:text-white" to="/faq">FAQ</Link></li>
            <li><Link className="text-white/80 hover:text-white" to="/projects">{t({ hi: "Projects", en: "Projects" })}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-sun">{t({ hi: "संपर्क", en: "Contact" })}</h2>
          <address className="mt-4 space-y-2 text-sm not-italic text-white/80">
            <p className="font-semibold text-white">{business.name}</p>
            <p>{business.address.full}</p>
            <p><a className="hover:text-mamta-sun" href={telHref(business.phones.primaryTel)}>{business.phones.primaryDisplay}</a></p>
            <p><a className="hover:text-mamta-sun" href={telHref(business.phones.secondaryTel)}>{business.phones.secondaryDisplay}</a></p>
            <p><a className="hover:text-mamta-sun" href={telHref(business.phones.additionalTel)}>{business.phones.additionalDisplay}</a></p>
            <p>
              <a className="font-semibold text-mamta-sun hover:underline" href={business.mapsUrl} target="_blank" rel="noreferrer">
                {t({ hi: "दिशा देखें", en: "Get directions" })}
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs leading-relaxed text-white/60 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. {t({
              hi: "बचत और generation के आंकड़े अनुमान हैं, वचन नहीं।",
              en: "Savings and generation figures are estimates, not promises.",
            })}
          </p>
          <p className="flex flex-wrap gap-4">
            <Link className="hover:text-white" to="/business-demo">{t({ hi: "Business demo", en: "Business demo" })}</Link>
            <Link className="hover:text-white" to="/privacy-policy">{t({ hi: "Privacy Policy", en: "Privacy Policy" })}</Link>
            <Link className="hover:text-white" to="/terms-and-conditions">{t({ hi: "Terms", en: "Terms" })}</Link>
            <span>{lang === "hi" ? "Kanpur, उत्तर प्रदेश" : "Kanpur, Uttar Pradesh"}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  const { t, lang } = useI18n();
  return (
    <button
      type="button"
      onClick={() => openWhatsApp(defaultEnquiry(lang))}
      className="fixed bottom-5 right-5 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg lg:inline-flex"
      aria-label={t({ hi: "WhatsApp पर बात करें", en: "Chat on WhatsApp" })}
    >
      <MessageCircle className="h-7 w-7" />
    </button>
  );
}

function MobileActionBar() {
  const { t, lang } = useI18n();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid grid-cols-3">
        <a href={telHref(business.phones.primaryTel)} className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold text-mamta-navy">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {t({ hi: "Call करें", en: "Call" })}
        </a>
        <button type="button" onClick={() => openWhatsApp(defaultEnquiry(lang))} className="flex min-h-14 flex-col items-center justify-center gap-0.5 bg-[#128C7E] text-[11px] font-bold text-white">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </button>
        <Link to="/contact" className="flex min-h-14 flex-col items-center justify-center gap-0.5 bg-mamta-sun text-[11px] font-bold text-mamta-navy">
          {t({ hi: "Quote पाएं", en: "Get a quote" })}
        </Link>
      </div>
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="solar-root min-h-screen bg-mamta-foam pb-16 text-mamta-ink lg:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[80] focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
      >
        {t({ hi: "मुख्य सामग्री पर जाएँ", en: "Skip to content" })}
      </a>
      <Announcement />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <WhatsAppPreview />
      <SolarMitra />
      <MobileActionBar />
      <LocalBusinessJson />
    </div>
  );
}
