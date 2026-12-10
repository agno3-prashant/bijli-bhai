import type { Copy } from "@/lib/i18n";

export interface SolarProject {
  id: string;
  locality: Copy;
  title: Copy;
  caption: Copy;
  alt: Copy;
  image: string;
  imageSmall: string;
  width: number;
  height: number;
}

export const projects: SolarProject[] = [
  {
    id: "naubasta",
    locality: { hi: "Naubasta, Kanpur", en: "Naubasta, Kanpur" },
    title: { hi: "ऊँचे structure पर rooftop array", en: "Rooftop array on an elevated structure" },
    caption: {
      hi: "Kanpur में लगी एक वास्तविक rooftop installation। पूरा पता सार्वजनिक नहीं किया गया। Capacity, खर्च और बचत इस फोटो से पुष्ट नहीं है।",
      en: "An actual rooftop installation in Kanpur. The full address is not published. Capacity, cost and savings are not verified from this photograph.",
    },
    alt: {
      hi: "Naubasta, Kanpur की छत पर धूप में चमकते solar panels और metal structure",
      en: "Solar panels and a metal structure in sunlight on a rooftop in Naubasta, Kanpur",
    },
    image: "/images/projects/naubasta-rooftop.webp",
    imageSmall: "/images/projects/naubasta-rooftop-800.webp",
    width: 1600,
    height: 743,
  },
  {
    id: "jarauli",
    locality: { hi: "Jarauli, Kanpur", en: "Jarauli, Kanpur" },
    title: { hi: "आँगन के ऊपर mounting structure", en: "Mounting structure over a terrace" },
    caption: {
      hi: "Jarauli इलाके की छत पर panels और GI-style structure। यह कंपनी का project फोटो है। सिस्टम का आकार अलग से दर्ज नहीं है।",
      en: "Panels and a GI-style structure on a terrace in the Jarauli area. This is a company project photograph. System size is not recorded here.",
    },
    alt: {
      hi: "Jarauli, Kanpur में छत के ऊपर खंभों पर टिके solar panels",
      en: "Solar panels on posts above a terrace in Jarauli, Kanpur",
    },
    image: "/images/projects/jarauli-structure.webp",
    imageSmall: "/images/projects/jarauli-structure-800.webp",
    width: 1224,
    height: 1077,
  },
  {
    id: "barra",
    locality: { hi: "Barra, Kanpur", en: "Barra, Kanpur" },
    title: { hi: "खुली छत पर झुका हुआ array", en: "Tilted array on an open roof" },
    caption: {
      hi: "Barra, Kanpur की छत पर ऊँचे खंभों वाला solar structure। ग्राहक का नाम और घर का नंबर नहीं दिखाया गया।",
      en: "An elevated solar structure on a roof in Barra, Kanpur. The customer name and house number are not shown.",
    },
    alt: {
      hi: "Barra, Kanpur की छत पर झुके हुए solar panels और लोहे के खंभे",
      en: "Tilted solar panels and steel posts on a roof in Barra, Kanpur",
    },
    image: "/images/projects/barra-rooftop.webp",
    imageSmall: "/images/projects/barra-rooftop-800.webp",
    width: 1200,
    height: 1056,
  },
];
