/**
 * Single source for contact details, claims and launch switches.
 * Change numbers here — do not hardcode them in components.
 */
export const business = {
  name: "Mamta Green Infra Energy",
  shortName: "Mamta Green",
  tagline: "Go Green. Go Solar. Live Better.",
  taglines: [
    "Go Green… Live Better…",
    "Clean Energy | Better Tomorrow",
    "Go Green… Go Solar…",
    "Solar Today… Greener Tomorrow…",
    "हर घर सोलर, हर घर खुशहाली",
  ],
  address: {
    line1: "Plot No. 436, Damodar Nagar, Barra",
    city: "Kanpur",
    state: "Uttar Pradesh",
    country: "India",
    full: "Plot No. 436, Damodar Nagar, Barra, Kanpur, Uttar Pradesh, India.",
  },
  phones: {
    primaryDisplay: "+91 8707066820",
    primaryTel: "+918707066820",
    secondaryDisplay: "+91 9219791788",
    secondaryTel: "+919219791788",
    additionalDisplay: "+91 9278044988",
    additionalTel: "+919278044988",
  },
  /**
   * Proposed WhatsApp number. Confirm the WhatsApp-enabled SIM with the client
   * before launch — it may differ from the primary calling number.
   */
  whatsappE164: "918707066820",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Plot+No.+436+Damodar+Nagar+Barra+Kanpur+Uttar+Pradesh",
  mapsEmbed:
    "https://maps.google.com/maps?q=Plot%20No.%20436%20Damodar%20Nagar%20Barra%20Kanpur&z=16&output=embed",
  /** Set the live domain (no trailing slash) before launch. Empty skips canonical tags. */
  siteUrl: "",
  /** Keep false until the client approves public indexing. */
  allowIndexing: false,
  subsidyPortal: "https://pmsuryaghar.gov.in/",
  /** Leave empty until the client shares a Google review or Business Profile URL. */
  googleReviewUrl: "",
  areas: ["Kanpur", "Barra", "Damodar Nagar", "Naubasta", "Kanpur South", "Kanpur Nagar"],
  promo: {
    enabled: false,
    href: "/contact",
    hi: "",
    en: "",
  },
  messages: {
    hi: "नमस्ते Mamta Green Infra Energy, मुझे अपने घर/Business के लिए Solar System लगवाने की जानकारी चाहिए। कृपया Solar Solutions, Price और Subsidy के बारे में बताएं।",
    en: "Hello Mamta Green Infra Energy, I want information about a solar system for my home/business. Please share solar solutions, price and subsidy details.",
  },
} as const;

export function telHref(tel: string) {
  return `tel:${tel}`;
}

export function mapsDirections() {
  return business.mapsUrl;
}
