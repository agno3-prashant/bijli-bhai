import type { Copy } from "@/lib/i18n";

export interface FaqItem {
  q: Copy;
  a: Copy;
}

export const faqs: FaqItem[] = [
  {
    q: { hi: "Solar लगवाने में कितना खर्च आता है?", en: "What does it cost to install solar?" },
    a: {
      hi: "एक तय कीमत सभी घरों पर नहीं बैठती। खर्च capacity, panel technology, inverter, structure, wiring और battery पर बदलता है। छत की हालत भी जोड़ घटाती है। Website का calculator सिर्फ अनुमान है, quotation नहीं। Site survey के बाद ही असली आंकड़ा बनता है।",
      en: "There is no single price for every home. Cost changes with capacity, panel technology, inverter, structure, wiring and battery. The condition of the roof matters too. The calculator on this website is an estimate, not a quotation. The real figure comes after a site survey.",
    },
  },
  {
    q: { hi: "मेरे घर के लिए कितने kW का Solar सही रहेगा?", en: "How many kW of solar are right for my home?" },
    a: {
      hi: "शुरुआती अंदाज मासिक units से लगाया जाता है। मोटे तौर पर रोज की units को प्रति kW रोज की अनुमानित generation से बाँटा जाता है। हमारे calculator में यह उदाहरण 4 units प्रति kW प्रति दिन है — यह Kanpur का मापा हुआ आंकड़ा नहीं। छत छोटी हो तो size घट जाता है। सही kW shadow, दिशा और load देखकर तय होता है।",
      en: "A first estimate comes from monthly units. Daily units are divided by an assumed generation per kW. In our calculator that example is 4 units per kW per day — it is not a measured Kanpur figure. A small roof reduces the size. The right kW is fixed after shade, direction and load are seen.",
    },
  },
  {
    q: { hi: "क्या Solar से बिजली का बिल Zero हो सकता है?", en: "Can solar make the electricity bill zero?" },
    a: {
      hi: "हम zero bill का वादा नहीं करते। On-grid system दिन की खपत घटा सकता है और net metering हो तो export का credit मिल सकता है। फिर भी fixed charges, रात का उपयोग, कम धूप वाले महीने और DISCOM के नियम बिल में रह सकते हैं। नतीजा system और आपकी आदत दोनों पर है।",
      en: "We do not promise a zero bill. An on-grid system can cut daytime use, and net metering may credit exports. Fixed charges, night use, low-sun months and DISCOM rules can still leave a bill. The result depends on the system and how you use power.",
    },
  },
  {
    q: { hi: "क्या बिजली जाने पर Solar काम करेगा?", en: "Will solar work when the power goes?" },
    a: {
      hi: "Standard on-grid system grid जाते ही सुरक्षा के लिए बंद हो जाता है। इसलिए अकेले panels cut में घर नहीं चलाते। Hybrid या off-grid, सही battery के साथ, चुने हुए load चला सकते हैं। रात को panel नई बिजली नहीं बनाता — backup battery में जमा ऊर्जा से आता है।",
      en: "A standard on-grid system shuts down for safety when the grid fails. Panels alone do not run the house during a cut. Hybrid or off-grid, with the right battery, can run selected loads. At night the panels are not making new power — backup comes from energy stored in the battery.",
    },
  },
  {
    q: { hi: "On-Grid और Hybrid Solar में क्या फर्क है?", en: "What is the difference between on-grid and hybrid solar?" },
    a: {
      hi: "On-grid solar और grid को जोड़ता है, आमतौर पर बिना battery। मकसद बिल में राहत है, backup नहीं। Hybrid में battery भी होती है, इसलिए cut में कुछ load चल सकते हैं और दिन की solar भी काम आती है। Hybrid का खर्च battery की वजह से ज्यादा होता है।",
      en: "On-grid connects solar and the grid, usually without a battery. The aim is bill relief, not backup. Hybrid includes a battery, so some loads can run during a cut while daytime solar still helps. Hybrid costs more because of the battery.",
    },
  },
  {
    q: { hi: "क्या Solar के लिए Battery जरूरी है?", en: "Is a battery necessary for solar?" },
    a: {
      hi: "बिल घटाने वाले on-grid system के लिए battery जरूरी नहीं। Backup चाहिए, या grid भरोसेमंद नहीं, तभी battery की बात बनती है। Battery खर्च, जगह और आगे replacement जोड़ती है। जरूरत साफ हो तो ही लगाएँ।",
      en: "A battery is not required for an on-grid system meant to reduce the bill. It becomes relevant when you want backup, or the grid cannot be trusted. A battery adds cost, space and a future replacement. Add one when the need is clear.",
    },
  },
  {
    q: { hi: "Solar Subsidy कैसे मिलती है?", en: "How does the solar subsidy work?" },
    a: {
      hi: "केंद्र की PM Surya Ghar: Muft Bijli Yojana residential उपभोक्ताओं के लिए national portal pmsuryaghar.gov.in पर चलती है। आवेदन, vendor selection, installation, inspection और subsidy claim की प्रक्रिया पोर्टल और DISCOM के अनुसार होती है। CFA के लिए domestic cells वाले और ALMM modules आमतौर पर मांगे जाते हैं। हम जानकारी और कागजों में रास्ता दिखा सकते हैं। Subsidy मिलना सरकार और eligibility पर है। हम यह दावा नहीं करते कि company empanelled vendor है।",
      en: "The central PM Surya Ghar: Muft Bijli Yojana for residential consumers runs on the national portal pmsuryaghar.gov.in. Application, vendor selection, installation, inspection and the subsidy claim follow the portal and the DISCOM. Domestic-cell and ALMM modules are generally required for central assistance. We can explain the path and the paperwork. Receiving the subsidy depends on the government and eligibility. We do not claim that the company is an empanelled vendor.",
    },
  },
  {
    q: { hi: "बारिश और बादल में Solar काम करता है?", en: "Does solar work in rain and cloud?" },
    a: {
      hi: "काम करता है, पर कम। घने बादल में generation गिरती है। बरसात के महीने साल के औसत से कमजोर हो सकते हैं। साल भर का हिसाब धूप वाले महीनों से मिलकर बनता है। रात में production नहीं होता। Kanpur में धूल भी panels पर जमती है, इसलिए सफाई generation से जुड़ी है।",
      en: "It works, but less. Thick cloud lowers generation. Monsoon months can be weaker than the yearly average. The annual figure is made up together with the sunny months. There is no production at night. Kanpur dust also settles on panels, so cleaning is tied to generation.",
    },
  },
  {
    q: { hi: "Solar Panel कितने साल चलता है?", en: "How many years does a solar panel last?" },
    a: {
      hi: "अच्छी quality के modules अक्सर 25 साल के performance timeline पर design किए जाते हैं। इसका मतलब 25 साल तक नई जैसी बिजली नहीं, और न ही यह हमारी ओर से warranty है। उम्र brand, गर्मी, सफाई और installation पर निर्भर है। Warranty तभी लिखी जाएगी जब model confirm हो।",
      en: "Good-quality modules are often designed around a 25-year performance timeline. That does not mean new-level output for 25 years, and it is not a warranty from us. Life depends on the brand, heat, cleaning and installation. A warranty is written only when the model is confirmed.",
    },
  },
  {
    q: { hi: "Solar लगवाने के लिए कितनी छत चाहिए?", en: "How much roof is needed for solar?" },
    a: {
      hi: "अनुमान के लिए 1 kW पर करीब 80–100 वर्ग फुट छाया-मुक्त सतह। पानी की टंकी, मुड़ती छत या पड़ोस की ऊँची दीवार इस जगह को घटा देती है। Structure का वजन छत संभाल सके, यह भी देखना होता है। नाप site survey में होता है।",
      en: "A planning figure is about 80–100 square feet of shade-free surface per kW. A water tank, an uneven roof or a tall neighbouring wall reduces that area. The roof also has to carry the structure's weight. The measurement happens in a site survey.",
    },
  },
  {
    q: { hi: "Lead-Acid और Lithium Battery में क्या फर्क है?", en: "What is the difference between lead-acid and lithium batteries?" },
    a: {
      hi: "Lead-acid, खासकर tubular, सस्ती और जानी-पहचानी है। वजन ज्यादा होता है और कई मॉडलों में पानी और हवा की देखभाल चाहिए। Lithium ज्यादा compact होती है, अक्सर ज्यादा cycles का दावा होता है, और BMS safety संभालती है। कीमत आमतौर पर ऊपर होती है। दोनों तभी सही हैं जब inverter compatible हो।",
      en: "Lead-acid, especially tubular, is familiar and usually cheaper to start. It is heavier, and many models need water and ventilation. Lithium is more compact, often claims more cycles, and a BMS handles safety. The price is usually higher. Either is right only when the inverter is compatible.",
    },
  },
  {
    q: { hi: "Solar System की Maintenance कैसे होती है?", en: "How is a solar system maintained?" },
    a: {
      hi: "धूल हटाने के लिए panels की सफाई, केबल और structure पर नजर, और inverter के alerts देखना रोजमर्रा का हिस्सा है। बारिश अपने आप पूरी सफाई नहीं कर देती। Battery हो तो उसके अपने नियम हैं। AMC की बात enquiry पर हो सकती है। यहाँ कोई AMC कीमत दर्ज नहीं है।",
      en: "Cleaning dust off the panels, watching cables and the structure, and checking inverter alerts are the routine. Rain does not do a full clean by itself. A battery has its own rules. An AMC can be discussed on enquiry. No AMC price is listed here.",
    },
  },
  {
    q: { hi: "क्या Solar Insurance उपलब्ध है?", en: "Is solar insurance available?" },
    a: {
      hi: "Solar system के लिए insurance पॉलिसी बाजार में मिल सकती है, जो आंधी, आग या electrical damage जैसे covered risks में मदद करे — पॉलिसी जो cover करे, वही। हर नुकसान cover नहीं होता। शर्तें insurer तय करता है। हम जानकारी साझा कर सकते हैं। हम insurance company नहीं हैं और coverage की गारंटी नहीं देते।",
      en: "An insurance policy for a solar system may be available in the market, and can help with covered risks such as storm, fire or electrical damage — only what the policy covers. Not every loss is covered. The insurer sets the terms. We can share information. We are not an insurance company and do not guarantee coverage.",
    },
  },
  {
    q: { hi: "क्या Commercial Solar Solutions भी मिलते हैं?", en: "Are commercial solar solutions available too?" },
    a: {
      hi: "हाँ, दुकान, office और commercial छत के लिए system design और installation की बात हो सकती है। Residential subsidy वाली योजना आमतौर पर घर के कनेक्शन के लिए है। Commercial का अर्थशास्त्र, approval और size अलग होता है। Site survey के बाद ही प्रस्ताव बनता है।",
      en: "Yes, system design and installation can be discussed for a shop, office or commercial roof. The residential subsidy scheme is generally for a home connection. Commercial economics, approvals and size are different. A proposal comes only after a site survey.",
    },
  },
  {
    q: { hi: "Net metering क्या होता है?", en: "What is net metering?" },
    a: {
      hi: "जहाँ DISCOM अनुमति दे, दिन में बची solar बिजली grid में जा सकती है और bill में credit बन सकता है। नियम, meter और approval DISCOM के हैं। हम कागजों में मदद की बात कर सकते हैं। Approval की गारंटी नहीं।",
      en: "Where the DISCOM allows it, unused daytime solar can go to the grid and may become a bill credit. The rules, meter and approval belong to the DISCOM. We can help with paperwork. Approval is not guaranteed.",
    },
  },
  {
    q: { hi: "क्या Website पर जो कीमत दिखे वही अंतिम है?", en: "Is a price on the website the final price?" },
    a: {
      hi: "नहीं। इस website पर confirmed brand, model, stock या कीमत नहीं है। Calculator और EMI planner अनुमान हैं। Quotation site survey के बाद बनता है।",
      en: "No. This website does not confirm a brand, model, stock or price. The calculator and EMI planner are estimates. A quotation comes after a site survey.",
    },
  },
  {
    q: { hi: "Shadow या गलत दिशा से क्या फर्क पड़ता है?", en: "What difference do shade and direction make?" },
    a: {
      hi: "पेड़, टंकी या पड़ोसी की दीवार shadow डाले तो generation घटती है। दिशा और झुकाव भी बदलते हैं। इसलिए छत देखे बिना kW तय नहीं किया जाता।",
      en: "A tree, tank or a neighbour’s wall can shade the roof and cut generation. Direction and tilt matter too. That is why kW is not fixed without seeing the roof.",
    },
  },
  {
    q: { hi: "Installation के बाद maintenance कौन देखेगा?", en: "Who looks after maintenance after installation?" },
    a: {
      hi: "सफाई, inverter alerts और battery checks की बात AMC enquiry में हो सकती है। AMC की कीमत यहाँ सूचीबद्ध नहीं। Coverage हर callout को शामिल नहीं करती जब तक लिखा न हो।",
      en: "Cleaning, inverter alerts and battery checks can be discussed as an AMC enquiry. No AMC price is listed here. Coverage does not include every call-out unless it is written down.",
    },
  },
  {
    q: { hi: "क्या enquiry तुरंत किसी इंसान तक पहुँचती है?", en: "Does an enquiry reach a person immediately?" },
    a: {
      hi: "WhatsApp और call सीधे प्रकाशित नंबर पर जाते हैं। Website का form demo में सर्वर पर save नहीं होता। संदेश खुलने से पहले आप उसे पढ़ सकते हैं।",
      en: "WhatsApp and phone calls go to the published numbers. In this demo the website form is not saved on a server. You can read a message before it opens.",
    },
  },
  {
    q: { hi: "Kanpur के बाहर भी service मिलती है?", en: "Is there service outside Kanpur?" },
    a: {
      hi: "अभी बात Kanpur, Barra, Damodar Nagar, Naubasta और Kanpur South के आसपास की है। दूर का पता site survey से पहले confirm करना होगा।",
      en: "The conversation today is around Kanpur, Barra, Damodar Nagar, Naubasta and Kanpur South. A farther address has to be confirmed before a site survey.",
    },
  },
];

export const services: { title: Copy; text: Copy }[] = [
  {
    title: { hi: "Residential rooftop", en: "Residential rooftop" },
    text: { hi: "घर की छत पर solar की योजना और installation assistance।", en: "Planning and installation assistance for a home roof." },
  },
  {
    title: { hi: "Commercial solar", en: "Commercial solar" },
    text: { hi: "दुकान, office और commercial property के लिए विकल्प।", en: "Options for a shop, office or commercial property." },
  },
  {
    title: { hi: "Solar EPC", en: "Solar EPC" },
    text: { hi: "Design से installation तक की बात, scope लिखकर।", en: "From design through installation, with the scope written down." },
  },
  {
    title: { hi: "Design और consultation", en: "Design and consultation" },
    text: { hi: "Load, छत और बजट के हिसाब से system चुनने में मदद।", en: "Help choosing a system around load, roof and budget." },
  },
  {
    title: { hi: "Site survey", en: "Site survey" },
    text: { hi: "छाया, दिशा, structure और मीटर कनेक्शन देखना।", en: "Looking at shade, direction, structure and the meter connection." },
  },
  {
    title: { hi: "Installation और maintenance", en: "Installation and maintenance" },
    text: { hi: "लगाने के बाद सफाई और checkup की जानकारी।", en: "Installation, then guidance on cleaning and check-ups." },
  },
  {
    title: { hi: "Solar AMC", en: "Solar AMC" },
    text: { hi: "वार्षिक रखरखाव की enquiry। कीमत quotation पर।", en: "Enquiries for annual maintenance. Price on quotation." },
  },
  {
    title: { hi: "Subsidy guidance", en: "Subsidy guidance" },
    text: { hi: "PM Surya Ghar की प्रक्रिया समझाना। Approval हम जारी नहीं करते।", en: "Explaining the PM Surya Ghar process. We do not issue the approval." },
  },
  {
    title: { hi: "Net metering assistance", en: "Net metering assistance" },
    text: { hi: "जहाँ DISCOM सुविधा दे, वहाँ कागजों में मदद। उपलब्धता सुनिश्चित नहीं।", en: "Help with paperwork where the DISCOM offers it. Availability is not assured." },
  },
  {
    title: { hi: "Solar insurance assistance", en: "Solar insurance assistance" },
    text: { hi: "पॉलिसी की जानकारी। Coverage की गारंटी नहीं।", en: "Information about policies. Coverage is not guaranteed." },
  },
  {
    title: { hi: "Mounting structures", en: "Mounting structures" },
    text: { hi: "छत के हिसाब से structure की बात — हवा और भार के साथ।", en: "Structures discussed for the roof, including wind and weight." },
  },
  {
    title: { hi: "Energy storage", en: "Energy storage" },
    text: { hi: "Lead-acid और lithium, inverter के साथ मिलाकर।", en: "Lead-acid and lithium, matched with the inverter." },
  },
];
