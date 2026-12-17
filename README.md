# Mamta Green Infra Energy

Hindi-first website for a Kanpur solar company: rooftop solar, inverters, batteries, a savings calculator, and WhatsApp enquiries.

The public site is a demonstration. Search engines are asked not to index it until the client approves a launch. See `CLIENT-VERIFICATION.md` before going live.

## Run locally

```bash
pnpm install
pnpm dev
```

Vite serves the site at [http://127.0.0.1:8080](http://127.0.0.1:8080).

```bash
pnpm build
pnpm preview
```

## Deploy the demonstration

The app is a static Vite build (`dist/`). It does not need an API key, database, or paid service.

**Vercel:** import the repository, framework preset Vite, output `dist`. No environment variables are required for this demo.

**Netlify:** build command `pnpm build`, publish directory `dist`. `netlify.toml` is already in the repo.

Before a public launch:

1. Set `siteUrl` in `src/config/business.ts` to the real domain, with no trailing slash.
2. Set `allowIndexing` to `true` only after the client agrees.
3. Replace `https://REPLACE-WITH-DOMAIN` in `public/sitemap.xml` and `public/robots.txt`, and remove the `Disallow: /` rule.
4. Confirm every item in `CLIENT-VERIFICATION.md`.

## Where to change business details

| What | File |
| --- | --- |
| Phones, address, WhatsApp number, default message, promo banner, indexing | `src/config/business.ts` |
| Calculator assumptions (tariff, generation, roof area, illustrative ₹/kW) | `src/config/assumptions.ts` |
| Hindi and English copy | `src/content/` |

`whatsappE164` is separate from the calling number. The demo uses `918707066820` for both until the client confirms which SIM has WhatsApp.

The promo banner stays off (`promo.enabled: false`). Turn it on only with a real campaign message. Do not invent a discount.

## What the site does

- Hindi / Hinglish by default, with an English toggle stored in the browser
- Homepage, product and solution pages, savings calculator, EMI planner, subsidy, insurance, projects, quiz, sample testimonials, FAQ, contact, privacy, and terms
- Owner demo at [http://127.0.0.1:8080/business-demo](http://127.0.0.1:8080/business-demo) — sample CRM, surveys, quotations, and packages. Data stays in the browser
- Solar Mitra: prepared answers, not a live person and not an AI chat
- WhatsApp opens only after a preview, so a rehearsal does not message the client by accident. Nothing is stored on a server
- Three Kanpur rooftop photographs, with house numbers and GPS stamps removed from the public copies

Original client files, including the GPS stamps, are in `client-assets/` and are not served by Vite.

## Photographs

Public project photos are the client’s own Kanpur roofs. A few Unsplash images are used only as labelled illustrations, never as company projects:

- `photo-1509391366360-2e959784a276`
- `photo-1521618755572-156ae0cdd74d`
- `photo-1559302504-64aae6ca6b6d`
- `photo-1613665813446-82a78c468a1d`

## Sales pack

Indicative packages, with ₹50,000 of discount room already inside each figure, are in `demo/PRICING-CONFIG.md` and `src/config/pricing.ts`. Show the client ₹84,999, ₹1,19,999 and ₹1,74,999. Do not mention the headroom.

| File | What it is |
| --- | --- |
| `demo/presentations/Mamta-Green-Infra-Energy-Digital-Growth-Proposal.pptx` | Editable 32-slide deck |
| `demo/presentations/Mamta-Green-Infra-Energy-Digital-Growth-Proposal.pdf` | Same story as a PDF |
| `demo/brochures/Mamta-Green-Infra-Energy-Digital-Solutions-Brochure.pdf` | 8-page leave-behind |
| `demo/proposals/Commercial-Proposal-Editable.docx` | Editable quotation |
| `demo/proposals/Commercial-Proposal.pdf` | Proposal to send |
| `demo/PRESENTER-SCRIPT.md` | What to say on each slide |
| `demo/DEMO-GUIDE.md` | 10–15 minute website walkthrough |

## Preview images

Desktop and phone screenshots from the local demo are in `docs/preview/`.
