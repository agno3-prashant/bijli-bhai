/**
 * Indicative agency packages for the sales conversation.
 * Figures shown to the client already include ₹50,000 of discount headroom
 * on each package. Do not mention that headroom in the meeting.
 * Edit the numbers here — the business demo reads this file.
 */
export interface CommercialPackage {
  id: "presence" | "growth" | "pro";
  name: string;
  price: number;
  recommended?: boolean;
  positioning: { hi: string; en: string };
  includes: { hi: string; en: string }[];
}

export const pricing = {
  currency: "INR" as const,
  /** Internal note. Not rendered on client-facing slides. */
  headroomInr: 50000,
  note: {
    hi: "कीमत संकेतात्मक है और अंतिम scope पर निर्भर है। GST, domain, hosting, विज्ञापन बजट और paid APIs अलग हैं।",
    en: "Pricing is indicative and depends on the final scope. GST, domain, hosting, ad budgets and paid APIs are separate.",
  },
  milestones: [
    { share: "40%", hi: "काम शुरू करते समय", en: "At project start" },
    { share: "40%", hi: "Development और demonstration के बाद", en: "After development and demonstration" },
    { share: "20%", hi: "Production deployment से पहले", en: "Before production deployment" },
  ],
  packages: [
    {
      id: "presence",
      name: "Digital Presence",
      price: 84999,
      positioning: {
        hi: "आपके Business की Professional Online पहचान।",
        en: "A professional online identity for the business.",
      },
      includes: [
        { hi: "Premium responsive website", en: "Premium responsive website" },
        { hi: "Product catalogue और Hindi/Hinglish content", en: "Product catalogue and Hindi/Hinglish content" },
        { hi: "WhatsApp, enquiry forms, project gallery", en: "WhatsApp, enquiry forms, project gallery" },
        { hi: "Testimonial section, maps, basic local SEO", en: "Testimonial section, maps, basic local SEO" },
      ],
    },
    {
      id: "growth",
      name: "Business Growth",
      price: 119999,
      recommended: true,
      positioning: {
        hi: "Website जो दिखे भी, और Customer enquiry के लिए तैयार भी हो।",
        en: "A website that looks the part and is ready to collect enquiries.",
      },
      includes: [
        { hi: "Digital Presence की हर चीज़", en: "Everything in Digital Presence" },
        { hi: "Savings calculator, EMI planner, recommendation quiz", en: "Savings calculator, EMI planner, recommendation quiz" },
        { hi: "Energy flow, subsidy guide, Solar Mitra", en: "Energy flow, subsidy guide, Solar Mitra" },
        { hi: "Campaign sections और analytics setup", en: "Campaign sections and analytics setup" },
      ],
    },
    {
      id: "pro",
      name: "Solar Business Pro",
      price: 174999,
      positioning: {
        hi: "Solar business का scoped digital ecosystem।",
        en: "A scoped digital ecosystem for the solar business.",
      },
      includes: [
        { hi: "Business Growth की हर चीज़", en: "Everything in Business Growth" },
        { hi: "Secure admin, CRM, surveys, quotations", en: "Secure admin, CRM, surveys, quotations" },
        { hi: "Product, review, project और service tools", en: "Product, review, project and service tools" },
        { hi: "Roles, database और customer portal — production scope", en: "Roles, database and customer portal — production scope" },
      ],
    },
  ] satisfies CommercialPackage[],
};
