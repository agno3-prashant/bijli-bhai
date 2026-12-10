import { useEffect } from "react";
import { business } from "@/config/business";

export interface SeoProps {
  title: string;
  description: string;
  path: string;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function absoluteUrl(path: string) {
  const origin = business.siteUrl?.replace(/\/$/, "") || window.location.origin;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function Seo({ title, description, path }: SeoProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta(
      "name",
      "robots",
      business.allowIndexing ? "index, follow" : "noindex, nofollow",
    );
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", absoluteUrl(path));
    upsertMeta("property", "og:image", absoluteUrl("/images/projects/barra-rooftop.webp"));
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    if (business.siteUrl) upsertLink("canonical", absoluteUrl(path));
  }, [title, description, path]);

  return null;
}

export function LocalBusinessJson() {
  const origin = typeof window !== "undefined" ? absoluteUrl("/") : business.siteUrl || "";
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description:
      "Rooftop solar, inverters, batteries and installation assistance in Kanpur, Uttar Pradesh.",
    telephone: business.phones.primaryTel,
    url: origin || undefined,
    image: origin ? absoluteUrl("/images/brand/logo.webp") : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.line1,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      addressCountry: "IN",
    },
    areaServed: business.areas.map((name) => ({ "@type": "Place", name })),
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
