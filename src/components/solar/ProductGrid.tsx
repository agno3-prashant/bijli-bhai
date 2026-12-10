import { useState } from "react";
import { Link } from "react-router-dom";
import { productGroups, products, type Product } from "@/content/products";
import { useI18n } from "@/lib/i18n";
import { productEnquiry, whatsappHref } from "@/lib/whatsapp";

export function ProductGrid() {
  const { t, lang } = useI18n();
  const [group, setGroup] = useState<(typeof productGroups)[number]["id"]>("all");
  const visible = products.filter((item) => group === "all" || item.group === group);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="toolbar" aria-label={t({ hi: "श्रेणी छानें", en: "Filter categories" })}>
        {productGroups.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={group === item.id}
            className={
              group === item.id
                ? "min-h-10 bg-mamta-navy px-3 text-sm font-bold text-white"
                : "min-h-10 border border-black/15 px-3 text-sm font-semibold"
            }
            onClick={() => setGroup(item.id)}
          >
            {t(item.label)}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((product) => (
          <article key={product.slug} className="flex flex-col border border-black/10 bg-white">
            {product.image ? (
              <img src={product.image} alt={product.imageAlt ? t(product.imageAlt) : ""} className="h-48 w-full object-cover" width={1200} height={1056} />
            ) : (
              <ProductArt product={product} />
            )}
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-hind text-2xl font-bold leading-snug">{t(product.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mamta-ink/90">{t(product.card)}</p>
              <ul className="mt-3 space-y-1 text-sm text-mamta-mute">
                {product.features.slice(0, 3).map((feature) => (
                  <li key={feature.en}>• {t(feature)}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm">
                <span className="font-semibold">{t({ hi: "उपयुक्त: ", en: "Suitable: " })}</span>
                {t(product.suitable)}
              </p>
              <p className="mt-3 text-sm font-bold text-mamta-green">{t({ hi: "Quote पाएं", en: "Price on request" })}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={`/products/${product.slug}`} className="inline-flex min-h-10 items-center bg-mamta-green px-3 text-sm font-bold text-white">
                  {t({ hi: "और जानें", en: "Learn more" })}
                </Link>
                <a
                  href={whatsappHref(productEnquiry(lang, t(product.title)))}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center border border-mamta-navy px-3 text-sm font-bold"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProductArt({ product }: { product: Product }) {
  const { t } = useI18n();
  return (
    <div className={`relative h-48 overflow-hidden ${product.group === "batteries" ? "bg-mamta-forest" : "bg-mamta-navy"}`}>
      <div className="absolute inset-0 bg-panel-grid opacity-40" aria-hidden="true" />
      <svg viewBox="0 0 240 140" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {product.group === "inverters" ? (
          <>
            <rect x="28" y="28" width="78" height="84" fill="#063D25" stroke="#FFC107" strokeWidth="2" />
            <circle cx="48" cy="50" r="7" fill="#087F23" />
            <path d="M64 46h30M64 58h22M64 70h28M64 82h18" stroke="#fff" strokeWidth="2" />
            <path d="M118 70h28" stroke="#FFC107" strokeWidth="2" strokeDasharray="4 4" className="animate-flow" />
            <path d="M150 40h52v60H150z" fill="none" stroke="#fff" strokeWidth="2" />
            <path d="M162 78h28M176 66v24" stroke="#FFC107" strokeWidth="2" />
          </>
        ) : (
          <>
            <rect x="46" y="24" width="46" height="92" rx="3" fill="#042216" stroke="#FFC107" strokeWidth="2" />
            <rect x="108" y="36" width="46" height="80" rx="3" fill="#042216" stroke="#fff" strokeWidth="2" />
            <path d="M58 44h22M58 58h22M58 72h22M120 54h22M120 68h22M120 82h22" stroke="#3DDC67" strokeWidth="3" />
            <rect x="62" y="16" width="14" height="8" fill="#FFC107" />
            <rect x="124" y="28" width="14" height="8" fill="#FFC107" />
          </>
        )}
      </svg>
      <p className="absolute bottom-3 left-3 text-[11px] font-bold uppercase tracking-[0.16em] text-mamta-sun">
        {t({ hi: "श्रेणी चित्र", en: "Category diagram" })}
      </p>
    </div>
  );
}
