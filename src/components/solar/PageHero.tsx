import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";

export function PageHero({
  title,
  lede,
  crumbs,
  image = "/images/projects/barra-rooftop.webp",
  imageAlt,
}: {
  title: string;
  lede?: string;
  crumbs: { href?: string; label: string }[];
  image?: string;
  imageAlt?: string;
}) {
  const { t } = useI18n();
  return (
    <section className="bg-mamta-navy text-white">
      <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-white/70">
            <ol className="flex flex-wrap gap-2">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex gap-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {crumb.href ? <Link className="hover:text-white" to={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-4 font-hind text-[2rem] font-bold leading-[1.28] sm:text-5xl">{title}</h1>
          {lede ? <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">{lede}</p> : null}
        </div>
        <img
          src={image}
          alt={imageAlt || t({ hi: "Kanpur की छत पर solar installation", en: "Solar installation on a Kanpur roof" })}
          className="h-48 w-full object-cover sm:h-64"
          width={1200}
          height={1056}
        />
      </div>
    </section>
  );
}
