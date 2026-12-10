# Details to confirm before a public launch

This file is for the client and the project team. It is not part of the public website.

## Contact

- Confirm that **+91 8707066820** is the main calling number.
- Confirm which number actually has WhatsApp. The site proposes `918707066820` in `src/config/business.ts` (`whatsappE164`). Change that value if another SIM is used.
- Secondary **+91 9219791788** and additional **+91 9278044988** are shown as given. Confirm both should be public.
- No email, business hours, or social accounts were provided. None are shown.
- Address used: Plot No. 436, Damodar Nagar, Barra, Kanpur, Uttar Pradesh. PIN code was not supplied and is not shown.

## Service area

Pages mention Kanpur, Barra, Damodar Nagar, Naubasta, Kanpur South, and Kanpur Nagar as the conversation area, not as a guaranteed coverage map. Confirm the real service radius before advertising further localities. Do not add thin locality landing pages.

## Projects and photographs

Public photos are cropped so the GPS Map Camera card, house numbers, and coordinates are gone. Originals remain in `client-assets/originals/` and `client-assets/marketing/`.

Broad labels, taken from the capture text and then shortened:

| Public label | What the original stamp said |
| --- | --- |
| Naubasta, Kanpur | 81b, Jarauli Phase 1, Naubasta |
| Jarauli, Kanpur | 590, Jarauli |
| Barra, Kanpur | 65/b, Karrhi, Barra |

Confirm these area names are acceptable. Capacity, cost, customer name, and savings are intentionally absent.

The showroom picture is labelled a **concept / brand visual**. Confirm whether a physical showroom exists.

Marketing posters were not used as page banners. They contain a **150 km/h wind** line and insurance “guarantee” wording. Those claims are not published. Publish the wind figure only with an engineering document. Publish insurance only against a real policy, without the word guarantee.

## Subsidy

The subsidy page quotes central financial assistance from the MNRE Annual Report 2025-26 and a PIB note for PM Surya Ghar: Muft Bijli Yojana, for non-special-category states:

- ₹30,000 per kW for the first 2 kW
- ₹18,000 for the next 1 kW
- no extra central assistance above 3 kW
- therefore a cap of ₹78,000 at 3 kW or more

Re-check [pmsuryaghar.gov.in](https://pmsuryaghar.gov.in/) before launch. The calculator does **not** auto-fill this amount.

The site does **not** say Mamta Green Infra Energy is a DISCOM-empanelled vendor. Say that only after registration is confirmed. Uttar Pradesh state top-up, if any, is not stated.

Domestic-cell / ALMM module conditions are described as scheme rules, not as a stock list.

## Prices and performance assumptions

These are editable illustrations, not a quotation and not measured Kanpur data:

- Tariff ₹7.5 per unit
- 4 units per kW per day
- About 80–100 sq. ft. per kW
- Self-consumption 70% (home) or 85% (commercial)
- Export credit ₹3 per unit
- Maintenance 1% of net cost per year
- Illustrative equipment rate: on-grid ₹50,000/kW, hybrid ₹70,000/kW, off-grid ₹65,000/kW
- Battery cost is **not** included

Replace them with the client’s real quote method before anyone treats the calculator as a price.

## Products

Seven panel technologies (mono, poly, Mono PERC, TOPCon, bifacial, DCR, HJT) are enquiry options. The site does not say they are all in stock. No brand, model, warranty term, or Ah rating is invented.

## Legal and trust

Not on the site, because they were not provided: GSTIN, company type, founder, year founded, years of experience, installation count, ratings, reviews, manufacturer authorisation, insurance tie-up.

## Launch switches

- `allowIndexing` is `false`
- `robots.txt` disallows all crawlers
- Sitemap host is the placeholder `https://REPLACE-WITH-DOMAIN`
- Enquiry form does not save personal data; it prepares a WhatsApp message
