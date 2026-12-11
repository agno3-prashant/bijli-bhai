# Test report

Checked on 11 December 2026 against the local Vite server at http://127.0.0.1:8080/.

| Check | Result |
| --- | --- |
| `npx vite build` | Passed. Business demo chunk about 26 kB gzip 7.7 kB |
| Typecheck of the solar files | No errors reported in `src/components/solar`, `src/pages/solar`, pricing, EMI, or the demo store |
| Homepage at 1440×900 | Hindi hero, slogan, ₹4,500 example, rooftop photo, nav, Solar Mitra |
| Homepage at 390×844 | Announcement, hero, bottom Call / WhatsApp / Quote bar. Header CTA shortens to “Solar” so it is not cut off |
| `/business-demo` | Sample banner, eight sample metrics, locality bars, reset and public-website actions |
| Package prices | ₹84,999, ₹1,19,999, ₹1,74,999 in `src/config/pricing.ts`, the demo, the deck, the brochure and the proposal |
| WhatsApp | Public buttons open a preview. They do not message the shop until “Open WhatsApp” |

Not measured: Lighthouse scores. Not claimed.

Pre-existing TypeScript errors in the unused electrician `Review.tsx` file were left as they were. They are outside this solar demo.
