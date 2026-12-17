import { Link, useParams } from "react-router-dom";
import { SiteShell } from "@/components/solar/Chrome";
import { EnquiryForm } from "@/components/solar/EnquiryForm";
import { PageHero } from "@/components/solar/PageHero";
import { ProductGrid } from "@/components/solar/ProductGrid";
import { comparisonRows, getSolution, solutions } from "@/content/solutions";
import { getProduct, panelTechnologies, products } from "@/content/products";
import { useI18n } from "@/lib/i18n";
import { Seo } from "@/lib/seo";
import { openWhatsApp, productEnquiry } from "@/lib/whatsapp";

export function ProductsPage() {
  const { t, lang } = useI18n();
  return (
    <SiteShell>
      <Seo
        title={lang === "hi" ? "Solar Products in Kanpur | Mamta Green Infra Energy" : "Solar Products in Kanpur | Mamta Green Infra Energy"}
        description={t({
          hi: "Kanpur में solar panels, grid-tie inverter, hybrid inverter, off-grid inverter, lead-acid और lithium battery। कीमत quotation पर।",
          en: "Solar panels, grid-tie, hybrid and off-grid inverters, lead-acid and lithium batteries in Kanpur. Price on quotation.",
        })}
        path="/products"
      />
      <PageHero
        title={t({ hi: "Solar की हर जरूरत, एक ही जगह।", en: "Every solar need, in one place." })}
        lede={t({
          hi: "छह श्रेणियाँ। कोई model number या stock का दावा नहीं। जो लगेगा, वह quote में लिखा जाएगा।",
          en: "Six categories. No model numbers and no stock claim. What is installed is written in the quote.",
        })}
        crumbs={[{ href: "/", label: t({ hi: "Home", en: "Home" }) }, { label: "Products" }]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProductGrid />
        <section className="mt-14">
          <h2 className="font-hind text-3xl font-bold leading-[1.3]">{t({ hi: "Lead-acid और Lithium", en: "Lead-acid and lithium" })}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead className="bg-mamta-navy text-white">
                <tr>
                  <th className="p-3 font-semibold">{t({ hi: "बात", en: "Point" })}</th>
                  <th className="p-3 font-semibold">Lead-acid</th>
                  <th className="p-3 font-semibold">Lithium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [t({ hi: "शुरुआती खर्च", en: "Starting cost" }), t({ hi: "अक्सर कम", en: "Often lower" }), t({ hi: "अक्सर ज्यादा", en: "Often higher" })],
                  [t({ hi: "जगह", en: "Space" }), t({ hi: "भारी और बड़ा", en: "Heavier and larger" }), t({ hi: "ज्यादा compact", en: "More compact" })],
                  [t({ hi: "देखभाल", en: "Care" }), t({ hi: "पानी और हवा, मॉडल पर", en: "Water and air, depending on model" }), t({ hi: "BMS संभालती है, जगह हवादार रहे", en: "A BMS manages it; keep the space ventilated" })],
                  [t({ hi: "मिलान", en: "Match" }), t({ hi: "Inverter support देखें", en: "Check inverter support" }), t({ hi: "Protocol और voltage मेल खाएँ", en: "Protocol and voltage must match" })],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-black/10">
                    {row.map((cell) => (
                      <td key={cell} className="p-3 align-top">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6">
            <Link className="font-bold text-mamta-green" to="/products/solar-panels">
              {t({ hi: "Panel technologies की तुलना", en: "Compare panel technologies" })}
            </Link>
          </p>
        </section>
      </div>
    </SiteShell>
  );
}

export function ProductPage() {
  const { slug } = useParams();
  const product = getProduct(slug || "");
  const { t, lang } = useI18n();
  if (!product) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="font-hind text-3xl font-bold">{t({ hi: "यह product नहीं मिला", en: "This product was not found" })}</h1>
          <Link to="/products" className="mt-4 inline-flex font-bold text-mamta-green">{t({ hi: "सारे products", en: "All products" })}</Link>
        </div>
      </SiteShell>
    );
  }
  return (
    <SiteShell>
      <Seo
        title={`${t(product.title)} in Kanpur | Mamta Green Infra Energy`}
        description={t(product.card)}
        path={`/products/${product.slug}`}
      />
      <PageHero
        title={t(product.heading)}
        lede={t(product.card)}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/products", label: "Products" },
          { label: t(product.title) },
        ]}
        image={product.image || "/images/projects/naubasta-rooftop.webp"}
        imageAlt={product.imageAlt ? t(product.imageAlt) : undefined}
      />
      <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-sm font-semibold text-mamta-green">{t({ hi: "Quote पाएं · Price on request", en: "Price on request" })}</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            {product.sections.map((section) => (
              <section key={section.title.en}>
                <h2 className="font-hind text-2xl font-bold leading-snug">{t(section.title)}</h2>
                <p className="mt-3 text-base leading-relaxed">{t(section.body)}</p>
              </section>
            ))}
            {product.cautions.map((note) => (
              <p key={note.en} className="border-l-2 border-mamta-sun pl-3 text-sm leading-relaxed text-mamta-mute">{t(note)}</p>
            ))}
            {product.slug === "solar-panels" ? (
              <section>
                <h2 className="font-hind text-2xl font-bold">{t({ hi: "Technologies — enquiry के विकल्प", en: "Technologies — options to enquire about" })}</h2>
                <div className="mt-4 grid gap-3">
                  {panelTechnologies.map((tech) => (
                    <article key={tech.id} className="border border-black/10 bg-white p-4">
                      <h3 className="font-bold">{tech.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed">{t(tech.summary)}</p>
                      <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed text-mamta-mute">
                        {tech.points.map((point) => (
                          <li key={point.en}>{t(point)}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
                <figure className="mt-6">
                  <img src="/images/products/panels-detail-illustrative.webp" alt={t({ hi: "सौर पैनल का उदाहरण फोटो, कंपनी का project नहीं", en: "Illustrative solar panel photograph, not a company project" })} className="w-full object-cover" loading="lazy" />
                  <figcaption className="mt-2 text-xs text-mamta-mute">{t({ hi: "Illustrative photograph। यह Mamta Green का project नहीं है।", en: "Illustrative photograph. This is not a Mamta Green project." })}</figcaption>
                </figure>
              </section>
            ) : null}
            {product.slug === "grid-tie-inverters" || product.slug === "hybrid-inverters" ? (
              <section>
                <h2 className="font-hind text-2xl font-bold">{t({ hi: "Grid-tie और Hybrid", en: "Grid-tie and hybrid" })}</h2>
                <p className="mt-3 text-sm leading-relaxed">
                  {t({
                    hi: "Grid-tie बिल घटाता है और cut में रुकता है। Hybrid battery जोड़कर चुने हुए load चला सकता है, खर्च बढ़ाकर। दोनों की wiring और approval अलग होते हैं।",
                    en: "Grid-tie reduces the bill and stops during a cut. Hybrid can run selected loads by adding a battery, at a higher cost. Wiring and approvals differ.",
                  })}
                </p>
              </section>
            ) : null}
          </div>
          <aside className="h-fit border border-black/10 bg-white p-4 sm:p-5">
            <h2 className="font-hind text-xl font-bold">{t({ hi: "इस श्रेणी के लिए पूछें", en: "Ask about this category" })}</h2>
            <button type="button" className="mt-3 inline-flex min-h-11 items-center bg-[#128C7E] px-4 text-sm font-bold text-white" onClick={() => openWhatsApp(productEnquiry(lang, t(product.title)))}>
              WhatsApp
            </button>
            <div className="mt-6">
              <EnquiryForm interestDefault={t(product.title)} />
            </div>
          </aside>
        </div>
        <p className="mt-10 text-sm">
          {t({ hi: "और श्रेणियाँ: ", en: "Other categories: " })}
          {products.filter((item) => item.slug !== product.slug).map((item) => (
            <Link key={item.slug} to={`/products/${item.slug}`} className="mr-3 font-semibold text-mamta-green">{t(item.title)}</Link>
          ))}
        </p>
      </article>
    </SiteShell>
  );
}

export function SolutionsPage() {
  const { t, lang } = useI18n();
  return (
    <SiteShell>
      <Seo
        title={lang === "hi" ? "On-grid, Off-grid और Hybrid Solar in Kanpur" : "On-grid, Off-grid and Hybrid Solar in Kanpur"}
        description={t({
          hi: "Kanpur में on-grid, off-grid और hybrid solar की साफ तुलना। Backup, battery और grid निर्भरता बिना बढ़ा-चढ़ाए।",
          en: "A clear comparison of on-grid, off-grid and hybrid solar in Kanpur, including backup, battery and grid dependence.",
        })}
        path="/solar-solutions"
      />
      <PageHero
        title={t({ hi: "तीन solar रास्ते, साफ फर्क के साथ", en: "Three solar paths, with the differences kept clear" })}
        lede={t({
          hi: "बिल घटाना अलग बात है, cut में रोशनी रखना अलग। सिस्टम वही चुनें जो जरूरत से मेल खाए।",
          en: "Cutting the bill is one job. Keeping lights on during a cut is another. Choose the system that matches the need.",
        })}
        crumbs={[{ href: "/", label: "Home" }, { label: t({ hi: "Solar Solutions", en: "Solar Solutions" }) }]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {solutions.map((solution) => (
            <article key={solution.slug} className="border border-black/10 bg-white p-5">
              <h2 className="font-hind text-2xl font-bold leading-snug">{t(solution.headline)}</h2>
              <p className="mt-3 text-sm leading-relaxed">{t(solution.summary)}</p>
              <Link to={`/solar-solutions/${solution.slug}`} className="mt-4 inline-flex font-bold text-mamta-green">
                {t({ hi: "पूरा विवरण", en: "Full detail" })}
              </Link>
            </article>
          ))}
        </div>
        <h2 className="mt-12 font-hind text-3xl font-bold">{t({ hi: "साथ में तुलना", en: "Side by side" })}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-mamta-navy text-white">
              <tr>
                <th className="p-3">{t({ hi: "बिंदु", en: "Point" })}</th>
                <th className="p-3">On-grid</th>
                <th className="p-3">Off-grid</th>
                <th className="p-3">Hybrid</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label.en} className="border-b border-black/10">
                  <th className="p-3 font-semibold" scope="row">{t(row.label)}</th>
                  <td className="p-3">{t(row.values["on-grid"])}</td>
                  <td className="p-3">{t(row.values["off-grid"])}</td>
                  <td className="p-3">{t(row.values.hybrid)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SiteShell>
  );
}

export function SolutionPage() {
  const { slug } = useParams();
  const solution = getSolution(slug || "");
  const { t, lang } = useI18n();
  if (!solution) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-3xl px-4 py-20">
          <h1 className="font-hind text-3xl font-bold">{t({ hi: "यह solution नहीं मिला", en: "This solution was not found" })}</h1>
        </div>
      </SiteShell>
    );
  }
  return (
    <SiteShell>
      <Seo title={`${t(solution.title)} in Kanpur | Mamta Green Infra Energy`} description={t(solution.summary)} path={`/solar-solutions/${solution.slug}`} />
      <PageHero
        title={t(solution.headline)}
        lede={t(solution.summary)}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/solar-solutions", label: t({ hi: "Solutions", en: "Solutions" }) },
          { label: t(solution.title) },
        ]}
        image={solution.slug === "hybrid" ? "/images/projects/jarauli-structure.webp" : "/images/projects/barra-rooftop.webp"}
      />
      <article className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <dl className="grid gap-3 sm:grid-cols-2">
            {[
              [t({ hi: "किसके लिए", en: "For whom" }), t(solution.fit)],
              [t({ hi: "Battery", en: "Battery" }), t(solution.battery)],
              [t({ hi: "Grid", en: "Grid" }), t(solution.grid)],
              [t({ hi: "Backup", en: "Backup" }), t(solution.backup)],
            ].map(([k, v]) => (
              <div key={k} className="border border-black/10 bg-white p-4">
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-mamta-mute">{k}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 space-y-2 text-sm leading-relaxed">
            {solution.points.map((point) => (
              <li key={point.en} className="border-l-2 border-mamta-green pl-3">{t(point)}</li>
            ))}
          </ul>
          {solution.body.map((block) => (
            <section key={block.title.en} className="mt-8">
              <h2 className="font-hind text-2xl font-bold">{t(block.title)}</h2>
              <p className="mt-3 leading-relaxed">{t(block.text)}</p>
            </section>
          ))}
          <h2 className="mt-8 font-hind text-2xl font-bold">{t({ hi: "सीमाएँ", en: "Limits" })}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {solution.limits.map((limit) => (
              <li key={limit.en}>{t(limit)}</li>
            ))}
          </ul>
          {solution.slug !== "on-grid" ? (
            <figure className="mt-8">
              <img src="/images/products/commercial-illustrative.webp" alt={t({ hi: "व्यावसायिक छत पर solar का उदाहरण फोटो", en: "Illustrative photograph of solar on a commercial roof" })} className="w-full object-cover" loading="lazy" />
              <figcaption className="mt-2 text-xs text-mamta-mute">{t({ hi: "Illustrative photograph। Mamta Green का Kanpur project नहीं।", en: "Illustrative photograph. Not a Mamta Green Kanpur project." })}</figcaption>
            </figure>
          ) : null}
        </div>
        <aside className="border border-black/10 bg-white p-4 sm:p-5">
          <h2 className="font-hind text-xl font-bold">{t({ hi: "इस system के लिए पूछें", en: "Ask about this system" })}</h2>
          <button type="button" className="mt-3 inline-flex min-h-11 items-center bg-mamta-sun px-4 text-sm font-bold text-mamta-navy" onClick={() => openWhatsApp(productEnquiry(lang, t(solution.title)))}>WhatsApp</button>
          <div className="mt-6">
            <EnquiryForm interestDefault={t(solution.title)} />
          </div>
        </aside>
      </article>
    </SiteShell>
  );
}
