import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import PptxGenJS from "/tmp/mamta-docs/node_modules/pptxgenjs/dist/pptxgen.cjs.js";
import { AlignmentType, Document, HeadingLevel, Packer, Paragraph, TextRun } from "/tmp/mamta-docs/node_modules/docx/dist/index.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const presDir = resolve(root, "presentations");
const brochureDir = resolve(root, "brochures");
const proposalDir = resolve(root, "proposals");
const sampleDir = resolve(root, "sample-documents");
for (const dir of [presDir, brochureDir, proposalDir, sampleDir]) mkdirSync(dir, { recursive: true });

const home = resolve(root, "docs/preview/growth-home.jpg");
const mobile = resolve(root, "docs/preview/growth-mobile.jpg");
const calc = resolve(root, "docs/preview/calculator-desktop.jpg");
const projects = resolve(root, "docs/preview/projects-desktop.jpg");
const demo = resolve(root, "docs/preview/business-demo.jpg");
const logo = resolve(root, "public/images/brand/apple-touch-icon.png");

const slides = [
  ["Opening", true, "Mamta Green Infra Energy", "From Solar Business to Digital Solar Brand", ["आपका Solar Business, अब Digital दुनिया में भी चमकेगा।"]],
  ["Opening", false, "जब Customer को Solar लगवाना होता है, तो वह सबसे पहले क्या करता है?", "", ["Google", "Website", "Reviews", "फिर दुकान"]],
  ["Opening", false, "आज Customer पहले Online देखता है, फिर दुकान पर आता है।", "", ["देखता है", "तुलना करता है", "सवाल पूछता है", "फिर आता है"]],
  ["Opening", false, "दुकान की पहुंच एक इलाके तक, Website की पहुंच पूरे शहर तक।", "", ["Barra", "Damodar Nagar", "Naubasta", "Kanpur South"]],
  ["Opening", false, "अच्छा Product होना काफी नहीं।", "", ["Online पर दिखना", "बार-बार वही सवाल", "दबी हुई WhatsApp chats", "याद पर टिका follow-up"]],
  ["Opening", true, "सिर्फ Website नहीं, आपका Digital Business Partner.", "", ["Showroom", "Calculator", "WhatsApp", "Follow-up"]],
  ["Website", false, "पहली नजर में Professional, हर नजर में भरोसेमंद।", home, ["असली छत", "असली लोगो", "Hindi headline"]],
  ["Website", false, "आपका पूरा Showroom, Customer की जेब में।", mobile, ["Call", "WhatsApp", "Quote"]],
  ["Website", false, "Customer की भाषा में बात, Customer के दिल तक पहुंच।", "", ["65% Hindi", "परिचित English शब्द", "एक टैप में EN"]],
  ["Website", false, "हर Product की जानकारी, अब एक ही जगह।", "", ["Panels", "Grid-tie", "Hybrid", "Off-grid", "Lead-acid", "Lithium"]],
  ["Website", false, "Customer खुद समझे कि Solar क्यों फायदेमंद हो सकता है।", calc, ["बिल डालिए", "अनुमान देखिए", "Quotation नहीं"]],
  ["Website", false, "हर Customer की जरूरत अलग, Solution भी अलग।", "", ["बिल", "Power cut", "छत", "Backup"]],
  ["Website", false, "Solar का खर्च समझना आसान, फैसला लेना आसान।", "", ["EMI planner", "PM Surya Ghar", "कोई loan offer नहीं"]],
  ["Website", false, "Website देखने वाला Customer, सीधे आपके WhatsApp तक।", "", ["संदेश पहले दिखे", "फिर खुले", "नंबर launch से पहले confirm"]],
  ["Website", false, "आपका किया हुआ काम, आपकी सबसे मजबूत पहचान।", projects, ["Naubasta", "Jarauli", "Barra"]],
  ["Website", false, "आपके खुश Customer, आपके सबसे अच्छे Brand Ambassador.", "", ["Sample Review — Demo Content", "असली review, approval के बाद"]],
  ["Website", false, "Google पर पहचान, Customer के मन में भरोसा।", "", ["Layout तैयार", "कोई नकली rating नहीं"]],
  ["Website", false, "दुकान बंद हो सकती है, Digital Assistant नहीं।", "", ["Solar Mitra", "तैयार जवाब", "AI अलग से, बाद में"]],
  ["Business", false, "एक Digital System, Customer की पूरी Journey के लिए।", "", ["Search या QR", "Website", "WhatsApp", "Survey", "Quotation", "Installation"]],
  ["Business", false, "अब Business का पूरा Digital हिसाब, एक Dashboard पर।", demo, ["Sample numbers", "Live analytics नहीं"]],
  ["Business", false, "कोई Enquiry छूटे नहीं, कोई Follow-up भूले नहीं।", "", ["New", "Contacted", "Survey", "Quoted", "Converted"]],
  ["Business", false, "Professional Quotation, कुछ ही मिनटों में।", "", ["Branded PDF", "DEMO — not a commercial offer", "कीमतें sample"]],
  ["Business", false, "Product बदलना हो या Offer लगाना हो — Website आपके Control में।", "", ["Sample editor", "कोई सक्रिय discount नहीं"]],
  ["Business", false, "Solar बेचने के बाद भी Customer से जुड़ाव बना रहे।", "", ["Cleaning", "AMC", "Battery enquiry"]],
  ["Commercial", false, "जब Kanpur में कोई Solar खोजे, आपकी Digital Presence तैयार हो।", "", ["Local pages", "Maps", "Tracking", "Ranking की गारंटी नहीं"]],
  ["Commercial", false, "Visiting Card से Website, Banner से WhatsApp — सब Connected.", "", ["Card", "Banner", "Sticker", "Invoice"]],
  ["Commercial", false, "Website का खर्च नहीं, Business Growth की संभावित Investment.", "", ["1,000 visitors", "30 enquiries", "3 sales", "₹45,000 चित्र", "Guarantee नहीं"]],
  ["Commercial", false, "तीन स्तर। एक सुझाव।", "", ["Brochure website", "Business Growth", "Solar Business Pro"]],
  ["Commercial", false, "Indicative packages", "", ["Digital Presence ₹84,999", "Business Growth ₹1,19,999", "Solar Business Pro ₹1,74,999"]],
  ["Commercial", false, "काम चरणों में।", "", ["Confirm", "Content", "Build", "Test", "Deploy", "Train"]],
  ["Commercial", false, "आगे का रास्ता, इस quotation में शामिल नहीं।", "", ["AI assistant", "Apps", "WhatsApp API", "Automation"]],
  ["Close", true, "आज Solar की दुनिया में आपकी पहचान है, कल Digital दुनिया में भी।", "", ["Let’s build Kanpur’s next premium digital solar brand.", "चलिए, अब Live Demo देखते हैं।"]],
];

const pres = new PptxGenJS();
pres.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pres.layout = "WIDE";
pres.title = "Mamta Green Infra Energy — Digital Growth Proposal";
pres.author = "Mamta Green Infra Energy";
pres.subject = "Digital growth proposal";
pres.theme = { headFontFace: "Kohinoor Devanagari", bodyFontFace: "Kohinoor Devanagari" };

pres.defineSlideMaster({
  title: "DARK",
  background: { color: "071C32" },
  objects: [
    { rect: { x: 0, y: 0, w: 0.18, h: 7.5, fill: { color: "087F23" } } },
    { rect: { x: 0, y: 7.15, w: 13.333, h: 0.35, fill: { color: "FFC107" } } },
  ],
});
pres.defineSlideMaster({
  title: "LIGHT",
  background: { color: "F6FAF7" },
  objects: [
    { rect: { x: 0, y: 0, w: 13.333, h: 0.12, fill: { color: "087F23" } } },
    { rect: { x: 0, y: 7.28, w: 13.333, h: 0.22, fill: { color: "071C32" } } },
  ],
});

let section = "";
slides.forEach((slide, index) => {
  const [name, dark, title, imageOrSubtitle, lines] = slide;
  if (name !== section) {
    section = name;
    pres.addSection({ title: name });
  }
  const s = pres.addSlide({ masterName: dark ? "DARK" : "LIGHT", sectionTitle: name });
  const titleColor = dark ? "FFFFFF" : "071C32";
  const bodyColor = dark ? "F6FAF7" : "14251C";
  const hasPhoto = typeof imageOrSubtitle === "string" && imageOrSubtitle.includes("/");
  s.addImage({ path: logo, x: 12.45, y: 0.28, w: 0.55, h: 0.55 });
  s.addText(title, {
    x: 0.55, y: dark ? 2.15 : 0.38, w: hasPhoto ? 6.3 : 11.6, h: dark ? 1.8 : 1.45,
    fontFace: "Kohinoor Devanagari", fontSize: dark ? 32 : 26, bold: true, color: titleColor,
    margin: 0, isTextBox: true,
  });
  if (!hasPhoto && imageOrSubtitle) {
    s.addText(imageOrSubtitle, {
      x: 0.55, y: 4.15, w: 11.5, h: 0.8,
      fontFace: "Kohinoor Devanagari", fontSize: 18, color: "FFC107", margin: 0, isTextBox: true,
    });
  }
  lines.forEach((line, lineIndex) => {
    const y = (dark ? 4.3 : 2.05) + lineIndex * 0.48;
    s.addText(line, {
      x: 0.55, y, w: hasPhoto ? 6.2 : 11.5, h: 0.42,
      fontFace: "Kohinoor Devanagari", fontSize: 16, color: bodyColor, margin: 0, isTextBox: true,
    });
  });
  if (hasPhoto) {
    s.addImage({ path: imageOrSubtitle, x: 7.15, y: 1.15, w: 5.6, h: 5.5 });
  }
  s.addText(String(index + 1).padStart(2, "0"), {
    x: 12.3, y: 7.05, w: 0.7, h: 0.28,
    fontFace: "Kohinoor Devanagari", fontSize: 11, color: dark ? "071C32" : "FFFFFF",
    align: "right", margin: 0, isTextBox: true,
  });
  s.addNotes(`${index + 1}. ${title}`);
});

const pptxPath = resolve(presDir, "Mamta-Green-Infra-Energy-Digital-Growth-Proposal.pptx");
await pres.writeFile({ fileName: pptxPath });

const themePath = "/Users/pagnihotri/.claude/skills/synced/e7bf877e-6ec6-467b-a210-db8baad44136_3e1dd4ed-6157-48c6-bb61-b6ce0c95740c/pptx/scripts/apply_theme.js";
const { applyTheme } = await import(themePath);
await applyTheme(pptxPath, {
  name: "Mamta Green",
  headFontFace: "Kohinoor Devanagari",
  bodyFontFace: "Kohinoor Devanagari",
  colors: {
    dk1: "071C32", lt1: "F6FAF7", dk2: "063D25", lt2: "FFC107",
    accent1: "087F23", accent2: "FFC107", accent3: "14251C", accent4: "64748B",
    accent5: "FFFFFF", accent6: "063D25", hlink: "087F23", folHlink: "063D25",
  },
});

function htmlDeck(pages, width, height) {
  const body = pages.map((page) => `<section class="page">${page}</section>`).join("");
  return `<!doctype html><html lang="hi"><head><meta charset="utf-8"><style>
    @page { size: ${width} ${height}; margin: 0; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: "Kohinoor Devanagari", "Kohinoor", sans-serif; color: #14251C; }
    .page { width: ${width}; height: ${height}; overflow: hidden; position: relative; break-after: page; }
    .page > div { height: 100%; }
    h1 { font-size: 30px; line-height: 1.25; margin: 0 0 12px; }
    p, li { font-size: 18px; line-height: 1.35; }
    .dark { background: #071C32; color: white; min-height: 100%; }
    .bar { position: absolute; left: 0; top: 0; bottom: 0; width: 14px; background: #087F23; }
    .sun { color: #FFC107; }
    .green { color: #087F23; }
    img.shot { width: 42%; height: 68%; object-fit: cover; position: absolute; right: 24px; top: 78px; }
    .pad { padding: 40px 48px 40px 42px; }
    .page:has(img) .pad { padding-right: 46%; }
  </style></head><body>${body}</body></html>`;
}

const slideHtml = slides.map((slide, index) => {
  const dark = slide[1];
  const title = slide[2];
  const media = String(slide[3]).includes("/") ? slide[3] : "";
  const lines = slide[4].map((line) => `<li>${line}</li>`).join("");
  const sub = !media && slide[3] ? `<p class="sun">${slide[3]}</p>` : "";
  const img = media ? `<img class="shot" src="${media}" alt="">` : "";
  return `<div class="${dark ? "dark" : ""}"><div class="bar"></div><div class="pad"><p class="green">${String(index + 1).padStart(2, "0")}</p><h1>${title}</h1>${sub}<ul>${lines}</ul></div>${img}</div>`;
}).join("");

const slidesFile = resolve(presDir, "proposal-slides.html");
const pages = slides.map((slide, index) => {
  const dark = slide[1] ? "dark" : "";
  const title = slide[2];
  const media = String(slide[3]).includes("/") ? `<img class="shot" src="file://${slide[3]}" alt="">` : "";
  const sub = !String(slide[3]).includes("/") && slide[3] ? `<p class="sun">${slide[3]}</p>` : "";
  const lines = slide[4].map((line) => `<li>${line}</li>`).join("");
  return `<div class="${dark}"><div class="bar"></div><div class="pad"><p>${String(index + 1).padStart(2, "0")}</p><h1>${title}</h1>${sub}<ul>${lines}</ul></div>${media}</div>`;
});
writeFileSync(slidesFile, htmlDeck(pages, "13.333in", "7.5in"));

const brochurePages = [
  `<div class="dark"><div class="bar"></div><div class="pad"><p class="sun">Mamta Green Infra Energy</p><h1>आपका Solar Business, अब Digital दुनिया में भी चमकेगा।</h1><p>From a Kanpur solar business to a digital solar brand.</p></div></div>`,
  `<div class="pad"><h1>दुकान तक लोग तभी आते हैं, जब आपको ढूँढ पाते हैं।</h1><p>आज customer पहले फोन पर देखता है। Website दुकान की जगह नहीं लेती। वह दुकान तक रास्ता बनाती है।</p></div>`,
  `<div class="pad"><h1>पहली स्क्रीन, उनकी भाषा में।</h1><img class="shot" src="file://${home}" alt=""></div>`,
  `<div class="pad"><h1>Calculator, catalogue, और एक साफ सिफारिश।</h1><p>बिल से अनुमान। Quiz से on-grid, hybrid या off-grid। नतीजा quotation नहीं है।</p><img class="shot" src="file://${calc}" alt=""></div>`,
  `<div class="pad"><h1>WhatsApp, reviews, और भरोसा।</h1><p>संदेश भेजने से पहले दिखता है। हर sample review पर Demo Content लिखा है। Google rating गढ़ा नहीं गया।</p></div>`,
  `<div class="pad"><h1>मालिक के लिए एक sample desk.</h1><p>Enquiries, survey, quotation। आंकड़े sample हैं और browser में रहते हैं।</p><img class="shot" src="file://${demo}" alt=""></div>`,
  `<div class="pad"><h1>Kanpur में खोज, और ऑफलाइन QR।</h1><p>Pages और maps तैयार हो सकते हैं। Page-one या leads की गारंटी नहीं। Card और banner उसी website पर खुल सकते हैं।</p></div>`,
  `<div class="pad"><h1>तीन packages। बीच वाला सुझाव।</h1><p><strong>Digital Presence ₹84,999</strong><br><strong class="green">Business Growth ₹1,19,999</strong><br><strong>Solar Business Pro ₹1,74,999</strong></p><p>कीमत संकेतात्मक है। GST, domain, hosting और ad budget अलग हैं। 40% शुरू, 40% demo के बाद, 20% launch से पहले।</p></div>`,
];
const brochureFile = resolve(brochureDir, "brochure.html");
writeFileSync(brochureFile, htmlDeck(brochurePages, "210mm", "297mm"));

const proposalHtml = `<!doctype html><html lang="hi"><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 18mm; }
  body { font-family: "Kohinoor Devanagari", "Kohinoor", sans-serif; color: #14251C; }
  h1 { color: #063D25; }
  h2 { color: #087F23; }
</style></head><body>
<h1>Commercial proposal — Mamta Green Infra Energy</h1>
<p>Indicative. Subject to the final scope. Prepared for the Kanpur solar business at Plot No. 436, Damodar Nagar, Barra.</p>
<h2>Digital Presence — ₹84,999</h2>
<p>आपके Business की professional online पहचान। Responsive website, catalogue, Hindi/Hinglish, contact, WhatsApp, gallery, testimonial section, basic local SEO, maps, enquiry forms.</p>
<h2>Business Growth — ₹1,19,999 — recommended</h2>
<p>Website जो दिखे और enquiry के लिए तैयार हो। Presence की हर चीज़, plus savings calculator, EMI planner, quiz, energy flow, subsidy guide, Solar Mitra, analytics setup, campaign sections.</p>
<h2>Solar Business Pro — ₹1,74,999</h2>
<p>Scoped production of the admin the demo previews: login and roles, database, leads, surveys, quotations, reviews, projects, service requests, campaigns, customer portal, analytics. Not unlimited custom development.</p>
<h2>Not included unless added in writing</h2>
<p>GST, domain, hosting renewal, ad budgets, paid APIs, WhatsApp Business API, a live AI assistant, mobile apps, and ongoing SEO or ads management.</p>
<h2>Milestones</h2>
<p>40% at start. 40% after development and demonstration. 20% before production deployment.</p>
<h2>Client responsibilities</h2>
<p>Confirm phone numbers and the WhatsApp SIM. Approve copy and photos. Do not ask the demo’s sample reviews or sample prices to be published as real.</p>
<h2>Revisions and support</h2>
<p>Two rounds of content revision on the agreed pages, and 30 days of defect support after deployment. A new feature is a change request.</p>
</body></html>`;
const proposalHtmlPath = resolve(proposalDir, "proposal.html");
writeFileSync(proposalHtmlPath, proposalHtml);

const doc = new Document({
  sections: [{
    children: [
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Commercial proposal")] }),
      new Paragraph("Mamta Green Infra Energy, Kanpur. Indicative prices, subject to final scope."),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Digital Presence — Rs 84,999")] }),
      new Paragraph("Professional online identity: responsive website, catalogue, Hindi and Hinglish, WhatsApp, gallery, testimonials, maps, basic local SEO, enquiry forms."),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Business Growth — Rs 1,19,999 (recommended)")] }),
      new Paragraph("Everything above, plus savings calculator, EMI planner, quiz, energy flow, subsidy guide, Solar Mitra, analytics setup and campaign sections."),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Solar Business Pro — Rs 1,74,999")] }),
      new Paragraph("Scoped production admin: roles, database, leads, surveys, quotations, reviews, projects, service requests, campaigns and a customer portal. Not unlimited custom work."),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Separate costs")] }),
      new Paragraph("GST, domain, hosting, advertising budgets, paid APIs, WhatsApp Business API, a live AI assistant, and ongoing SEO or ads."),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Milestones")] }),
      new Paragraph("40% at initiation. 40% after development and demonstration. 20% before production deployment."),
      new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: "Edit the numbers in src/config/pricing.ts before the next revision of this file.", italics: true })] }),
    ],
  }],
});
writeFileSync(resolve(proposalDir, "Commercial-Proposal-Editable.docx"), await Packer.toBuffer(doc));

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
function printPdf(htmlPath, pdfPath) {
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
    `--print-to-pdf=${pdfPath}`, `file://${htmlPath}`,
  ], { stdio: "ignore" });
}
printPdf(slidesFile, resolve(presDir, "Mamta-Green-Infra-Energy-Digital-Growth-Proposal.pdf"));
printPdf(brochureFile, resolve(brochureDir, "Mamta-Green-Infra-Energy-Digital-Solutions-Brochure.pdf"));
printPdf(proposalHtmlPath, resolve(proposalDir, "Commercial-Proposal.pdf"));

const quoteLines = [
  "DEMO QUOTATION - NOT A COMMERCIAL OFFER",
  "Mamta Green Infra Energy",
  "Plot No. 436, Damodar Nagar, Barra, Kanpur",
  "Customer: Sample - Anita",
  "System: On-grid  3 kW",
  "Panels Rs 90000",
  "Inverter Rs 45000",
  "Structure Rs 18000",
  "Installation Rs 22000",
  "Sample total before tax Rs 175000",
  "These amounts are editable samples, not a price list.",
];
const quoteHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 18mm; }
  body { font-family: "Kohinoor Devanagari", sans-serif; }
  h1 { color: #087F23; font-size: 22px; }
  .mark { color: #B45309; font-weight: 700; }
</style></head><body><p class="mark">DEMO QUOTATION — NOT A COMMERCIAL OFFER</p><h1>Mamta Green Infra Energy</h1><ul>${quoteLines.slice(2).map((line) => `<li>${line}</li>`).join("")}</ul></body></html>`;
const quoteHtmlPath = resolve(sampleDir, "quote.html");
writeFileSync(quoteHtmlPath, quoteHtml);
printPdf(quoteHtmlPath, resolve(sampleDir, "Sample-Solar-Quotation.pdf"));
console.log("sales pack written");
