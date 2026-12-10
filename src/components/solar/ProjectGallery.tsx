import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "@/content/projects";
import { useI18n } from "@/lib/i18n";
import { productEnquiry, whatsappHref } from "@/lib/whatsapp";

export function ProjectGallery({ showAllLink = false }: { showAllLink?: boolean }) {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((value) => (value === null ? value : (value + 1) % projects.length));
      if (event.key === "ArrowLeft") setActive((value) => (value === null ? value : (value + projects.length - 1) % projects.length));
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const project = active === null ? null : projects[active];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((item, index) => (
          <article key={item.id} className={index === 0 ? "md:col-span-2" : ""}>
            <button type="button" className="group block w-full text-left" onClick={() => setActive(index)}>
              <img
                src={item.image}
                srcSet={`${item.imageSmall} 800w, ${item.image} 1600w`}
                sizes={index === 0 ? "(min-width: 768px) 72rem, 100vw" : "(min-width: 768px) 36rem, 100vw"}
                width={item.width}
                height={item.height}
                alt={t(item.alt)}
                loading={index === 0 ? "eager" : "lazy"}
                className={`w-full object-cover ${index === 0 ? "max-h-[520px]" : "h-72"}`}
              />
            </button>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-mamta-green">{t(item.locality)}</p>
                <h3 className="mt-1 font-hind text-xl font-bold leading-snug">{t(item.title)}</h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-mamta-mute">{t(item.caption)}</p>
              </div>
              <a
                className="inline-flex min-h-10 items-center border border-mamta-navy px-3 text-sm font-bold text-mamta-navy"
                href={whatsappHref(productEnquiry(lang, t(item.locality)))}
                target="_blank"
                rel="noreferrer"
              >
                {t({ hi: "इस तरह का सिस्टम पूछें", en: "Ask about a system like this" })}
              </a>
            </div>
          </article>
        ))}
      </div>
      {showAllLink ? (
        <Link to="/projects" className="mt-6 inline-flex min-h-11 items-center font-bold text-mamta-green underline-offset-4 hover:underline">
          {t({ hi: "सारे projects देखें", en: "View all projects" })}
        </Link>
      ) : null}
      {project ? (
        <div className="fixed inset-0 z-[70] bg-black/88 p-4" role="dialog" aria-modal="true" aria-label={t(project.locality)}>
          <button type="button" className="absolute inset-0" aria-label={t({ hi: "बंद करें", en: "Close" })} onClick={() => setActive(null)} />
          <div className="relative mx-auto flex h-full max-w-5xl flex-col justify-center">
            <img src={project.image} alt={t(project.alt)} className="max-h-[75vh] w-full object-contain" />
            <div className="relative mt-3 flex flex-wrap items-center justify-between gap-3 text-white">
              <p>
                <span className="font-bold">{t(project.locality)}</span>
                <span className="mt-1 block text-sm text-white/75">{t(project.caption)}</span>
              </p>
              <button type="button" className="min-h-10 border border-white/40 px-3 text-sm font-bold" onClick={() => setActive(null)}>
                {t({ hi: "बंद करें", en: "Close" })}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
