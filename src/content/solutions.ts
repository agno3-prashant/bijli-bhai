import type { Copy } from "@/lib/i18n";
import type { SystemType } from "@/lib/calculator-types";

export interface Solution {
  slug: SystemType;
  title: Copy;
  headline: Copy;
  summary: Copy;
  fit: Copy;
  battery: Copy;
  grid: Copy;
  backup: Copy;
  points: Copy[];
  limits: Copy[];
  body: { title: Copy; text: Copy }[];
}

export const solutions: Solution[] = [
  {
    slug: "on-grid",
    title: { hi: "On-Grid Solar", en: "On-Grid Solar" },
    headline: { hi: "बिजली के बिल से राहत", en: "Relief from the electricity bill" },
    summary: {
      hi: "Solar को grid के साथ जोड़कर दिन की बिजली खुद बनाएँ। नियमित supply वाले घर और business के लिए यह सबसे सीधी बात होती है।",
      en: "Make daytime electricity by connecting solar to the grid. For homes and businesses with regular supply, this is the most direct conversation.",
    },
    fit: { hi: "नियमित grid वाले घर, दुकान और office", en: "Homes, shops and offices with a regular grid" },
    battery: { hi: "आमतौर पर नहीं", en: "Usually none" },
    grid: { hi: "जरूरी — system grid के साथ चलता है", en: "Required — the system runs with the grid" },
    backup: { hi: "Standard system में नहीं", en: "Not in a standard system" },
    points: [
      { hi: "दिन की खपत सीधे solar से", en: "Daytime use directly from solar" },
      { hi: "Net metering हो तो extra units का credit चर्चा में आ सकता है", en: "With net metering, credit for extra units can be discussed" },
      { hi: "Battery न होने से शुरुआत का खर्च अक्सर कम रहता है", en: "Without a battery, the starting cost is often lower" },
    ],
    limits: [
      { hi: "Grid outage में on-grid inverter बंद हो जाता है।", en: "The on-grid inverter switches off during a grid outage." },
      { hi: "बिल zero होने की गारंटी नहीं। Fixed charges रह सकते हैं।", en: "A zero bill is not guaranteed. Fixed charges can remain." },
    ],
    body: [
      {
        title: { hi: "यह सिस्टम किसलिए है?", en: "Who it is for" },
        text: {
          hi: "जिनका बिजली बिल रोज की धूप वाले घंटों में बनता है — घर का दिन का load, दुकान, clinic या office — उनके लिए on-grid सीधा रास्ता है। रात की पूरी खपत अभी भी grid से आती है, जब तक battery न जोड़ी जाए।",
          en: "If the bill is built in sunny hours — daytime home use, a shop, a clinic or an office — on-grid is the direct path. Night use still comes from the grid unless a battery is added.",
        },
      },
    ],
  },
  {
    slug: "off-grid",
    title: { hi: "Off-Grid Solar", en: "Off-Grid Solar" },
    headline: { hi: "जहां Grid नहीं, वहां भी Power", en: "Power even where the grid is not there" },
    summary: {
      hi: "Battery पर आधारित system, जो grid की उपलब्धता पर निर्भर नहीं करना चाहता। Load और battery की सही नाप जरूरी है।",
      en: "A battery-based system for people who do not want to depend on the grid being available. The load and battery must be sized properly.",
    },
    fit: { hi: "कमजोर supply, या grid से अलग चलने की जरूरत", en: "Weak supply, or a need to run apart from the grid" },
    battery: { hi: "हाँ, system का हिस्सा", en: "Yes, part of the system" },
    grid: { hi: "चलाए बिना design होता है", en: "Designed to run without it" },
    backup: { hi: "Battery में जितनी ऊर्जा है, उतनी देर", en: "For as long as the battery has energy" },
    points: [
      { hi: "Cut की चिंता कम, अगर sizing सही हो", en: "Less worry about cuts, if the sizing is right" },
      { hi: "बची बिजली grid को नहीं बेची जाती", en: "Surplus is not sold to the grid" },
      { hi: "Battery की देखभाल योजना का हिस्सा है", en: "Battery care is part of the plan" },
    ],
    limits: [
      { hi: "खाली battery पर load चलाना संभव नहीं।", en: "Loads cannot run on an empty battery." },
      { hi: "बड़ा load छोटी battery को जल्दी गिरा देता है।", en: "A large load drains a small battery quickly." },
    ],
    body: [
      {
        title: { hi: "आज़ादी का मतलब सीमा भी है", en: "Independence has limits" },
        text: {
          hi: "Off-grid आपको grid के समय-सारिणी से अलग करता है, अनंत यूनिट नहीं देता। धूप कम हो तो उपयोग घटाना पड़ सकता है। Kanpur में grid मौजूद हो तो कई ग्राहकों के लिए hybrid ज्यादा संतुलित विकल्प बनता है।",
          en: "Off-grid separates you from the grid's timetable. It does not give infinite units. If the sun is weak, use may have to drop. Where Kanpur's grid is present, hybrid is often the more balanced option.",
        },
      },
    ],
  },
  {
    slug: "hybrid",
    title: { hi: "Hybrid Solar", en: "Hybrid Solar" },
    headline: { hi: "बचत भी, Backup भी", en: "Savings and backup" },
    summary: {
      hi: "Solar से बिल पर राहत, और battery से चुने हुए उपकरणों का backup। दोनों तभी साथ चलते हैं जब design ईमानदारी से बना हो।",
      en: "Relief on the bill from solar, and backup for selected appliances from a battery. Both work together only when the design is honest.",
    },
    fit: { hi: "जहाँ कट भी होते हैं और बिल भी भारी है", en: "Where cuts happen and the bill is heavy too" },
    battery: { hi: "हाँ", en: "Yes" },
    grid: { hi: "जुड़ा रहता है, सपोर्ट के लिए", en: "Stays connected, for support" },
    backup: { hi: "चुने हुए load पर, battery के हिसाब से", en: "On selected loads, according to the battery" },
    points: [
      { hi: "दिन में solar, कट में battery", en: "Solar by day, battery during cuts" },
      { hi: "पूरा घर अपने आप backup पर नहीं जाता", en: "The whole house does not automatically move to backup" },
      { hi: "On-grid से खर्च ज्यादा, क्योंकि battery जुड़ती है", en: "Costs more than on-grid because a battery is added" },
    ],
    limits: [
      { hi: "AC और पूरे घर का backup अलग capacity माँगता है।", en: "Backup for an air-conditioner and the whole house needs different capacity." },
      { hi: "Battery replacement आगे का खर्च हो सकता है।", en: "Battery replacement can be a future cost." },
    ],
    body: [
      {
        title: { hi: "Kanpur के लिए अक्सर यही बात बनती है", en: "Often the practical Kanpur conversation" },
        text: {
          hi: "कई इलाकों में grid आता है, पर कट भी होते हैं। Hybrid इसी बीच का रास्ता है। दिन की धूप बिल घटाए, और शाम को light-fan जैसे जरूरी load battery से चलें। क्या-क्या backup पर रखना है, यह quotation से पहले लिख लेना चाहिए।",
          en: "In many localities the grid comes, but it also cuts. Hybrid sits in that gap. Daytime sun reduces the bill, and essential loads such as lights and fans run from the battery in the evening. What stays on backup should be written down before the quotation.",
        },
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((item) => item.slug === slug);
}

export const comparisonRows: { label: Copy; values: Record<SystemType, Copy> }[] = [
  {
    label: { hi: "मुख्य मकसद", en: "Main aim" },
    values: {
      "on-grid": { hi: "बिल में राहत", en: "Bill relief" },
      "off-grid": { hi: "Grid के बिना चलना", en: "Running without the grid" },
      hybrid: { hi: "राहत और backup", en: "Relief and backup" },
    },
  },
  {
    label: { hi: "Battery", en: "Battery" },
    values: {
      "on-grid": { hi: "नहीं", en: "No" },
      "off-grid": { hi: "जरूरी", en: "Required" },
      hybrid: { hi: "जरूरी", en: "Required" },
    },
  },
  {
    label: { hi: "Grid", en: "Grid" },
    values: {
      "on-grid": { hi: "जरूरी", en: "Required" },
      "off-grid": { hi: "जरूरी नहीं", en: "Not required" },
      hybrid: { hi: "जुड़ा रहता है", en: "Stays connected" },
    },
  },
  {
    label: { hi: "Cut के समय", en: "During a cut" },
    values: {
      "on-grid": { hi: "System बंद", en: "System stops" },
      "off-grid": { hi: "Battery से load", en: "Load from battery" },
      hybrid: { hi: "चुना हुआ load battery से", en: "Selected load from battery" },
    },
  },
  {
    label: { hi: "Extra units", en: "Extra units" },
    values: {
      "on-grid": { hi: "Net metering हो तो export संभव", en: "Export possible if net metering exists" },
      "off-grid": { hi: "Export नहीं", en: "No export" },
      hybrid: { hi: "Design और नियम पर निर्भर", en: "Depends on design and rules" },
    },
  },
];
