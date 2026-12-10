import type { Copy } from "@/lib/i18n";

export interface ProductFeature {
  title: Copy;
  text: Copy;
}

export interface PanelTech {
  id: string;
  name: string;
  summary: Copy;
  points: Copy[];
}

export interface Product {
  slug: string;
  group: "panels" | "inverters" | "batteries";
  title: Copy;
  heading: Copy;
  card: Copy;
  suitable: Copy;
  image?: string;
  imageAlt?: Copy;
  illustrative?: boolean;
  features: Copy[];
  sections: { title: Copy; body: Copy }[];
  cautions: Copy[];
}

export const panelTechnologies: PanelTech[] = [
  {
    id: "mono",
    name: "Monocrystalline",
    summary: {
      hi: "एक crystal structure वाले cells। अक्सर अच्छी efficiency और limited छत पर ध्यान दिया जाता है।",
      en: "Cells cut from a single crystal. Often chosen when roof space is limited and higher efficiency matters.",
    },
    points: [
      { hi: "आमतौर पर polycrystalline से बेहतर efficiency range।", en: "Usually a higher efficiency range than polycrystalline." },
      { hi: "कम जगह में ज्यादा wattage का विकल्प हो सकता है।", en: "Can offer more wattage in less space." },
    ],
  },
  {
    id: "poly",
    name: "Polycrystalline",
    summary: {
      hi: "कई crystals से बने cells। पहले ज्यादा common थे। आज भी कुछ budgets में पूछे जाते हैं।",
      en: "Cells made from multiple crystals. More common earlier, still asked about for some budgets.",
    },
    points: [
      { hi: "Efficiency अक्सर mono से थोड़ी कम मानी जाती है।", en: "Efficiency is often a little lower than mono." },
      { hi: "सही size चुनना generation और छत दोनों पर निर्भर है।", en: "The right size still depends on generation needs and the roof." },
    ],
  },
  {
    id: "perc",
    name: "Mono PERC",
    summary: {
      hi: "Mono cells पर एक extra layer, जिससे cell पीछे से भी कुछ रोशनी इस्तेमाल कर सके।",
      en: "A rear layer on mono cells so the cell can use some light that would otherwise be lost.",
    },
    points: [
      { hi: "Residential rooftop पर काफ़ी समय से common technology रही है।", en: "Has been a common residential rooftop technology." },
      { hi: "Heat और low light में व्यवहार model datasheet से देखना चाहिए।", en: "Heat and low-light behaviour should be read from the module datasheet." },
    ],
  },
  {
    id: "topcon",
    name: "TOPCon",
    summary: {
      hi: "नयी cell technology, जिसमें बेहतर efficiency और कम degradation का दावा अक्सर datasheet में होता है।",
      en: "A newer cell technology. Datasheets often claim higher efficiency and lower degradation.",
    },
    points: [
      { hi: "हर brand का असली नतीजा specification पर निर्भर है।", en: "Real-world results still depend on the specific specification." },
      { hi: "हम इसे stock का दावा किए बिना enquiry option के रूप में समझाते हैं।", en: "We explain it as an enquiry option, not as confirmed stock." },
    ],
  },
  {
    id: "bifacial",
    name: "Bifacial",
    summary: {
      hi: "आगे और पीछे दोनों तरफ से रोशनी ले सकने वाले panels। पीछे की रोशनी तभी काम आती है जब surface reflect करे और mounting ऊँचा हो।",
      en: "Modules that can take light on both faces. The rear side helps only when the surface reflects light and the mounting allows it.",
    },
    points: [
      { hi: "सपाट, ऊँचे structure पर फायदा ज्यादा चर्चा में रहता है।", en: "The gain is discussed more on elevated, reflective structures." },
      { hi: "हर छत पर extra generation guarantee नहीं है।", en: "Extra generation is not guaranteed on every roof." },
    ],
  },
  {
    id: "dcr",
    name: "DCR",
    summary: {
      hi: "Domestic Content Requirement — subsidy वाली residential schemes में अक्सर India में बने cells वाले modules मांगे जाते हैं।",
      en: "Domestic Content Requirement — residential subsidy schemes often require modules using cells made in India.",
    },
    points: [
      {
        hi: "MNRE guideline के अनुसार CFA के लिए domestic cells और ALMM modules आमतौर पर जरूरी होते हैं।",
        en: "Under MNRE guidance, domestic cells and ALMM-listed modules are generally required for central financial assistance.",
      },
      {
        hi: "कौन सा module उपलब्ध है, quotation के समय confirm होगा।",
        en: "Which module is available is confirmed at quotation time.",
      },
    ],
  },
  {
    id: "hjt",
    name: "HJT",
    summary: {
      hi: "Heterojunction technology। उच्च efficiency की चर्चा होती है। Cost और availability model पर निर्भर है।",
      en: "Heterojunction technology. It is discussed for high efficiency. Cost and availability depend on the model.",
    },
    points: [
      { hi: "हर घर के लिए जरूरी नहीं। जरूरत और budget देखकर चुनें।", en: "Not necessary for every home. Choose after need and budget." },
      { hi: "Compatibility inverter और structure design के साथ देखी जाती है।", en: "Compatibility is checked with the inverter and structure design." },
    ],
  },
];

export const products: Product[] = [
  {
    slug: "solar-panels",
    group: "panels",
    title: { hi: "Solar Panels", en: "Solar Panels" },
    heading: { hi: "धूप को बनाइए अपनी बिजली!", en: "Turn sunlight into your own electricity." },
    card: {
      hi: "छत पर लगने वाले panels सूरज की रोशनी से DC बिजली बनाते हैं। तकनीक कई तरह की है — सही चुनाव छत, बजट और जरूरत पर निर्भर है।",
      en: "Rooftop panels turn sunlight into DC electricity. Several technologies exist — the right one depends on the roof, budget and need.",
    },
    suitable: {
      hi: "घर, दुकान और commercial छत — जहाँ धूप और मजबूत structure हो।",
      en: "Homes, shops and commercial roofs that get sun and can take a sound structure.",
    },
    image: "/images/projects/barra-rooftop.webp",
    imageAlt: {
      hi: "कानपुर की एक छत पर लगे solar panels का वास्तविक फोटो",
      en: "Actual photograph of solar panels on a Kanpur rooftop",
    },
    features: [
      { hi: "धूप से DC electricity", en: "DC electricity from sunlight" },
      { hi: "कई cell technologies — enquiry पर", en: "Several cell technologies, on enquiry" },
      { hi: "घर और commercial, दोनों चर्चा में", en: "Discussed for homes and commercial sites" },
      { hi: "Efficiency अकेले पूरी बचत नहीं तय करती", en: "Efficiency alone does not decide savings" },
    ],
    sections: [
      {
        title: { hi: "Panel बिजली कैसे बनाता है?", en: "How a panel makes electricity" },
        body: {
          hi: "Solar cell पर धूप पड़ती है तो electrons चलते हैं और DC current बनता है। कई cells मिलकर एक panel बनते हैं, और कई panels मिलकर array। यह DC बिजली inverter में जाती है, जो घर के पंखे, लाइट और फ्रिज के लिए AC बनाता है। रात को panel खुद बिजली नहीं बनाता।",
          en: "Sunlight on a solar cell moves electrons and creates DC current. Cells form a panel, and panels form an array. That DC goes to an inverter, which makes AC for fans, lights and a fridge. Panels do not generate at night.",
        },
      },
      {
        title: { hi: "Efficiency का सरल मतलब", en: "Efficiency, in plain words" },
        body: {
          hi: "Efficiency बताती है कि panel पर पड़ने वाली धूप का कितना हिस्सा बिजली बनता है। ज्यादा efficiency का मतलब अक्सर कम छत में ज्यादा wattage। फिर भी साल भर की बिजली panel की wattage, दिशा, छाया, गर्मी, धूल और inverter पर निर्भर करती है। सिर्फ एक percentage देखकर फैसला काफी नहीं।",
          en: "Efficiency is how much of the sunlight on the panel becomes electricity. Higher efficiency often means more wattage in less roof. Yearly units still depend on wattage, direction, shade, heat, dust and the inverter. One percentage is not enough to decide.",
        },
      },
      {
        title: { hi: "कितनी छत चाहिए?", en: "How much roof is needed?" },
        body: {
          hi: "मोटे अनुमान में 1 kW के लिए लगभग 80 से 100 वर्ग फुट छाया-मुक्त जगह। यह हर छत का नाप नहीं है। पानी की टंकी, parapet की छाया, मुड़ती हुई छत और structure की ऊँचाई site survey में देखी जाती है। उत्तर भारत में आमतौर पर दक्षिण दिशा और सही झुकाव बेहतर माना जाता है।",
          en: "A rough guide is about 80 to 100 square feet of shade-free area per kW. It is not a measurement of your roof. Tanks, parapet shade, an uneven slab and structure height are checked in a site survey. In north India a south-facing tilt is generally preferred.",
        },
      },
      {
        title: { hi: "घर और business, दोनों", en: "Homes and businesses" },
        body: {
          hi: "घर में दिन की खपत और बिल के हिसाब से छोटा rooftop system चर्चा में आता है। दुकान या office में दिन में load ज्यादा हो तो solar का इस्तेमाल उसी समय हो सकता है। Commercial system का design, approval और खर्चा अलग होता है। हम technology को stock का दावा किए बिना option की तरह समझाते हैं।",
          en: "At home, a smaller rooftop system is discussed around daytime use and the bill. A shop or office that runs in the day can use solar as it is generated. Commercial design, approvals and cost are different. We explain technologies as options, not as confirmed stock.",
        },
      },
    ],
    cautions: [
      {
        hi: "नीचे दी technologies वे विकल्प हैं जिनके बारे में ग्राहक पूछते हैं। इसका मतलब यह नहीं कि हर technology अभी stock में है या हर project में लगाई जाती है।",
        en: "The technologies below are options customers ask about. They are not a statement that every technology is in stock or used on every project.",
      },
    ],
  },
  {
    slug: "grid-tie-inverters",
    group: "inverters",
    title: { hi: "Grid-Tie Inverters", en: "Grid-Tie Inverters" },
    heading: { hi: "Grid से जुड़े रहिए, बिजली के खर्च से नहीं।", en: "Stay connected to the grid, not to a high bill." },
    card: {
      hi: "On-grid inverter solar को electricity grid से जोड़ता है। जहाँ supply भरोसेमंद हो और backup जरूरी न हो, वहाँ बिल कम करने की बात होती है।",
      en: "An on-grid inverter connects solar to the electricity grid. It is discussed for bill reduction where supply is reliable and backup is not required.",
    },
    suitable: {
      hi: "ऐसे घर और business जहाँ grid नियमित है और power cut में backup प्राथमिक जरूरत नहीं।",
      en: "Homes and businesses with a regular grid, where backup during cuts is not the main need.",
    },
    features: [
      { hi: "Solar + grid साथ में", en: "Solar and grid together" },
      { hi: "Net metering, जहाँ DISCOM दे", en: "Net metering where the DISCOM allows it" },
      { hi: "आमतौर पर battery नहीं", en: "Usually no battery" },
      { hi: "Grid कटते ही system रुकता है", en: "The system stops when the grid fails" },
    ],
    sections: [
      {
        title: { hi: "On-grid system क्या करता है?", en: "What an on-grid system does" },
        body: {
          hi: "दिन में panels बिजली बनाते हैं। Grid-tie inverter उसे घर की AC supply के साथ मिलाता है। जितनी बिजली उसी समय इस्तेमाल हो जाए, उतनी grid से कम ली जाती है। जो बच जाए, उसे net metering होने पर grid में भेजा जा सकता है — नियम आपके DISCOM के हिसाब से।",
          en: "Panels generate during the day. A grid-tie inverter matches that power with the home's AC supply. What you use at the same time is drawn less from the grid. Surplus may be exported if net metering is in place — under your DISCOM's rules.",
        },
      },
      {
        title: { hi: "बिल कैसे घटने की बात होती है?", en: "How the bill can come down" },
        body: {
          hi: "बचत इस बात पर है कि कितनी units आप खुद इस्तेमाल करते हैं और export पर कितना credit मिलता है। हर unit को पूरे retail tariff पर घटाना सही नहीं। Fixed charges और रात की खपत अक्सर बिल में रह जाती है। इसलिए zero bill की गारंटी नहीं दी जाती।",
          en: "Savings depend on how many units you use yourself and what credit exports receive. It is not correct to offset every unit at the full retail tariff. Fixed charges and night-time use often remain. A zero bill is not guaranteed.",
        },
      },
      {
        title: { hi: "Power cut में क्या होता है?", en: "What happens in a power cut?" },
        body: {
          hi: "Safety के लिए standard on-grid inverter grid जाते ही बंद हो जाता है। इसे anti-islanding कहते हैं, ताकि लाइन पर काम करने वालों को झटका न लगे। इसलिए अकेले on-grid system backup नहीं देता। Backup चाहिए तो hybrid या battery वाला design अलग से देखना होगा।",
          en: "For safety, a standard on-grid inverter shuts down when the grid fails. This anti-islanding behaviour protects people working on the line. An on-grid system alone does not provide backup. Backup needs a hybrid or battery design, discussed separately.",
        },
      },
    ],
    cautions: [
      {
        hi: "Net metering हर कनेक्शन पर अपने आप लागू नहीं होता। Approval, meter और प्रक्रिया DISCOM पर निर्भर है।",
        en: "Net metering is not automatic on every connection. Approval, the meter and the process depend on the DISCOM.",
      },
    ],
  },
  {
    slug: "hybrid-inverters",
    group: "inverters",
    title: { hi: "Hybrid Inverters", en: "Hybrid Inverters" },
    heading: {
      hi: "Solar की बचत, Battery का Backup — दोनों एक साथ!",
      en: "Solar savings and battery backup, together.",
    },
    card: {
      hi: "Hybrid inverter solar, grid और battery को एक साथ संभाल सकता है। दिन में बचत, और सही battery होने पर cut में backup।",
      en: "A hybrid inverter can manage solar, grid and a battery together. Daytime savings, and backup during cuts when the battery is specified correctly.",
    },
    suitable: {
      hi: "जहाँ बिल भी कम करना हो और बिजली जाने पर कुछ load चलते रहें।",
      en: "Where you want a lower bill and selected loads to keep running during cuts.",
    },
    features: [
      { hi: "Solar, grid और battery", en: "Solar, grid and battery" },
      { hi: "दिन की solar पहले इस्तेमाल", en: "Daytime solar used first" },
      { hi: "Backup, battery sizing पर", en: "Backup depends on battery sizing" },
      { hi: "On-grid से setup ज्यादा विस्तृत", en: "A more detailed setup than on-grid" },
    ],
    sections: [
      {
        title: { hi: "तीनों स्रोत, एक manager", en: "Three sources, one manager" },
        body: {
          hi: "Hybrid inverter तय करता है कि इस समय घर solar से चले, battery चार्ज हो, या grid से सपोर्ट आए। दिन में बनी बिजली पहले घर के काम आ सकती है। अतिरिक्त बिजली battery में जा सकती है। रात या cut में battery से चुने हुए load चल सकते हैं — जब battery और inverter उसी load के लिए design हों।",
          en: "A hybrid inverter decides whether the home runs on solar, the battery charges, or the grid supports the load. Daytime generation can be used first. Extra energy can go to the battery. At night or during a cut, selected loads can run from the battery — if the battery and inverter were designed for that load.",
        },
      },
      {
        title: { hi: "Backup अपने आप पूरा घर नहीं होता", en: "Backup is not automatically the whole house" },
        body: {
          hi: "AC, मोटर या induction एक साथ चलाने के लिए battery और inverter की capacity काफी होनी चाहिए। कई घरों में light, fan, Wi-Fi और fridge के लिए backup रखा जाता है, पूरा heavy load नहीं। Site पर load list बनाना जरूरी है।",
          en: "Running an air-conditioner, motor or induction load together needs enough battery and inverter capacity. Many homes back up lights, fans, Wi-Fi and a fridge, not every heavy load. A load list at the site is necessary.",
        },
      },
      {
        title: { hi: "खर्च और देखभाल", en: "Cost and care" },
        body: {
          hi: "Battery जुड़ते ही system का खर्चा और maintenance बढ़ता है। Lithium या lead-acid, दोनों के अपने नियम हैं। Inverter और battery एक-दूसरे के compatible होने चाहिए। Quotation में battery को अलग दिखाना साफ रहता है।",
          en: "Adding a battery raises cost and maintenance. Lithium and lead-acid each have their own rules. The inverter and battery must be compatible. A clear quotation shows the battery separately.",
        },
      },
    ],
    cautions: [
      {
        hi: "Backup तभी भरोसेमंद है जब battery capacity, रात का load और cut की अवधि साथ में देखी गई हो।",
        en: "Backup is reliable only when battery capacity, night load and the length of cuts are designed together.",
      },
    ],
  },
  {
    slug: "off-grid-inverters",
    group: "inverters",
    title: { hi: "Off-Grid Inverters", en: "Off-Grid Inverters" },
    heading: { hi: "बिजली जाए या आए, आपका घर चलता जाए।", en: "Whether the grid comes or goes, the home can keep running." },
    card: {
      hi: "Off-grid system battery पर चलता है। जहाँ grid कमजोर या गैरजरूरी हो, वहाँ आजादी की बात होती है — सही sizing के साथ।",
      en: "An off-grid system runs on batteries. It is discussed where the grid is weak or not the plan — with careful sizing.",
    },
    suitable: {
      hi: "अनियमित supply वाले स्थान, या जहाँ grid export लक्ष्य नहीं है।",
      en: "Places with unreliable supply, or where exporting to the grid is not the goal.",
    },
    features: [
      { hi: "Battery-based system", en: "Battery-based system" },
      { hi: "Grid पर निर्भरता कम", en: "Less dependence on the grid" },
      { hi: "Load और battery साथ में तय होते हैं", en: "Load and battery are sized together" },
      { hi: "बची हुई बिजली grid में नहीं बिकती", en: "Surplus is not sold to the grid" },
    ],
    sections: [
      {
        title: { hi: "Grid के बिना योजना", en: "A plan that does not rely on the grid" },
        body: {
          hi: "Off-grid inverter panels से battery चार्ज करता है और battery से घर चलाता है। Grid हो भी तो system उसे export के लिए इस्तेमाल नहीं करता। बिजली तभी मिलेगी जब धूप, battery और आपका load तीनों मेल खाएँ।",
          en: "An off-grid inverter charges the battery from the panels and runs the home from the battery. Even if a grid exists, the system is not using it for export. Power is available when sunlight, the battery and your load match.",
        },
      },
      {
        title: { hi: "Sizing सबसे जरूरी बात", en: "Sizing matters most" },
        body: {
          hi: "छोटी battery पर बड़ा load जल्दी गिरा देगा। लगातार बादल हों तो generation घटती है, इसलिए कुछ दिनों का हिसाब भी सोचना पड़ता है। Motor जैसा surge load inverter की rating से बाहर नहीं होना चाहिए। इसलिए load list के बिना off-grid quote अधूरा है।",
          en: "A small battery will drop quickly under a large load. Cloudy days reduce generation, so a few days of autonomy may need to be considered. A motor's surge must stay within the inverter rating. An off-grid quote without a load list is incomplete.",
        },
      },
      {
        title: { hi: "कब hybrid बेहतर हो सकता है?", en: "When hybrid may fit better" },
        body: {
          hi: "Kanpur के ज्यादातर घरों में grid आता है, भले cut हों। वहाँ hybrid अक्सर व्यावहारिक होता है, क्योंकि grid बैकअप सपोर्ट दे सकता है और solar बिल भी घटा सकती है। पूरा off-grid तब चर्चा में आता है जब grid सच में भरोसेमंद न हो।",
          en: "Most Kanpur homes do have a grid, even if it cuts. Hybrid is often the practical talk there, because the grid can support the battery and solar can still reduce the bill. Full off-grid comes up when the grid truly cannot be relied on.",
        },
      },
    ],
    cautions: [
      {
        hi: "Off-grid का मतलब अनलिमिटेड बिजली नहीं। Battery खत्म होने पर load रोकना पड़ता है।",
        en: "Off-grid does not mean unlimited electricity. Loads have to stop when the battery is empty.",
      },
    ],
  },
  {
    slug: "lead-acid-batteries",
    group: "batteries",
    title: { hi: "Lead-Acid Batteries", en: "Lead-Acid Batteries" },
    heading: { hi: "Budget में भरोसेमंद Power Backup.", en: "Dependable backup within a budget." },
    card: {
      hi: "Tubular lead-acid batteries inverter backup का परिचित विकल्प हैं। दाम अक्सर कम होता है, देखभाल और जगह ज्यादा माँगते हैं।",
      en: "Tubular lead-acid batteries are a familiar inverter backup choice. The price is often lower; they ask for more care and space.",
    },
    suitable: {
      hi: "जहाँ शुरुआती बजट सीमित हो और battery की नियमित देखभाल संभव हो।",
      en: "Where the starting budget is limited and regular battery care is possible.",
    },
    features: [
      { hi: "जाना-पहचाना tubular विकल्प", en: "A familiar tubular option" },
      { hi: "शुरुआती कीमत अक्सर कम", en: "Often a lower starting price" },
      { hi: "वजन और जगह ज्यादा", en: "More weight and space" },
      { hi: "Maintenance मॉडल पर निर्भर", en: "Maintenance depends on the model" },
    ],
    sections: [
      {
        title: { hi: "Backup का पुराना भरोसा", en: "A long-used backup choice" },
        body: {
          hi: "Lead-acid, खासकर tubular, घरों में inverter backup के लिए सालों से इस्तेमाल होती रही है। Solar के साथ भी इसे जोड़ा जाता है, जब inverter support करे। Capacity Ah में बताई जाती है। कितनी देर चलेगी, यह load पर निर्भर है — सिर्फ Ah देखकर घंटे तय नहीं होते।",
          en: "Lead-acid, especially tubular, has been used for home inverter backup for years. It is also paired with solar when the inverter supports it. Capacity is stated in Ah. How long it runs depends on the load — hours are not fixed by Ah alone.",
        },
      },
      {
        title: { hi: "देखभाल क्यों जरूरी है?", en: "Why care is part of the choice" },
        body: {
          hi: "कुछ batteries में distilled water और venting की जरूरत होती है। इन्हें बंद, बिना हवा वाले कमरे में नहीं रखना चाहिए। Terminal साफ रखना और गहरी discharge बार-बार न होने देना उम्र से जुड़ा है। Low-maintenance मॉडल भी बिल्कुल बिना ध्यान के नहीं चलते।",
          en: "Some batteries need distilled water and ventilation. They should not sit in a closed, airless room. Clean terminals and avoiding repeated deep discharge are tied to life. Even low-maintenance models are not zero-attention.",
        },
      },
      {
        title: { hi: "Budget और उम्र", en: "Budget and life" },
        body: {
          hi: "शुरुआती खर्च lithium से कम हो सकता है। Cycle life आमतौर पर कम मानी जाती है, और कुछ साल बाद replacement की योजना रखनी पड़ सकती है। Solar में रोज की charging इस हिसाब को बदलती है। Exact warranty तभी बताई जाएगी जब model confirm हो।",
          en: "The starting cost can be lower than lithium. Cycle life is generally considered shorter, and a replacement may need planning after some years. Daily solar charging changes that arithmetic. An exact warranty is stated only when the model is confirmed.",
        },
      },
    ],
    cautions: [
      {
        hi: "हम किसी brand, Ah rating या स्टॉक की गारंटी इस पेज पर नहीं दे रहे। Quotation model के साथ आएगी।",
        en: "This page does not guarantee a brand, Ah rating or stock. The quotation will name the model.",
      },
    ],
  },
  {
    slug: "lithium-batteries",
    group: "batteries",
    title: { hi: "Lithium Batteries", en: "Lithium Batteries" },
    heading: { hi: "Next-Gen Battery, Next-Level Backup.", en: "Next-gen battery, next-level backup." },
    card: {
      hi: "Lithium storage हल्की और compact होती है। BMS के साथ modern hybrid systems में इस्तेमाल होती है — compatibility और safety जाँच के बाद।",
      en: "Lithium storage is lighter and more compact. It is used with modern hybrid systems and a BMS — after compatibility and safety checks.",
    },
    suitable: {
      hi: "जहाँ जगह कम हो और ज्यादा cycles वाली storage पर बात हो।",
      en: "Where space is tight and a higher cycle-life storage is being discussed.",
    },
    features: [
      { hi: "Compact design", en: "Compact design" },
      { hi: "अक्सर ज्यादा charge cycles", en: "Often more charge cycles" },
      { hi: "BMS के साथ सुरक्षा", en: "Protection with a BMS" },
      { hi: "Inverter compatibility जरूरी", en: "Inverter compatibility is essential" },
    ],
    sections: [
      {
        title: { hi: "Lithium अलग कैसे है?", en: "How lithium is different" },
        body: {
          hi: "Lithium batteries, जैसे LiFePO4 श्रेणी, कम जगह में energy रखने के लिए जानी जाती हैं। वजन lead-acid से कम हो सकता है। कई मॉडल ज्यादा cycles का दावा करते हैं। असली उम्र depth of discharge, गर्मी और charger profile पर निर्भर है।",
          en: "Lithium batteries, including the LiFePO4 family, are known for storing energy in less space. Weight can be lower than lead-acid. Many models claim more cycles. Real life depends on depth of discharge, heat and the charge profile.",
        },
      },
      {
        title: { hi: "BMS और charging", en: "BMS and charging" },
        body: {
          hi: "Battery Management System voltage, temperature और cells का संतुलन देखती है। यही safety का हिस्सा है। हर lithium battery हर inverter पर नहीं चलती। Communication protocol और charging voltage मेल खाने चाहिए। गलत जोड़ी से warranty और सुरक्षा दोनों प्रभावित हो सकते हैं।",
          en: "A battery management system watches voltage, temperature and cell balance. That is part of safety. Not every lithium battery runs on every inverter. The communication protocol and charging voltage must match. A wrong pair can affect both warranty and safety.",
        },
      },
      {
        title: { hi: "तेज charging — शर्त के साथ", en: "Faster charging, with conditions" },
        body: {
          hi: "कुछ lithium batteries ज्यादा current पर चार्ज हो सकती हैं, इसलिए धूप वाले घंटों में बेहतर भर सकती हैं। यह हर model की specification है, सामान्य वादा नहीं। Kanpur की गर्मी में installation की जगह हवादार होनी चाहिए।",
          en: "Some lithium batteries accept a higher charge current, so they can fill better in sunny hours. That is a model specification, not a general promise. In Kanpur's heat, the installation space should be ventilated.",
        },
      },
    ],
    cautions: [
      {
        hi: "Lithium हर हाल में lead-acid से बेहतर नहीं होती। बजट, inverter और service support देखकर चुनना चाहिए।",
        en: "Lithium is not better than lead-acid in every case. Budget, the inverter and service support should decide.",
      },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((item) => item.slug === slug);
}

export const productGroups: { id: Product["group"] | "all"; label: Copy }[] = [
  { id: "all", label: { hi: "सभी", en: "All" } },
  { id: "panels", label: { hi: "Panels", en: "Panels" } },
  { id: "inverters", label: { hi: "Inverters", en: "Inverters" } },
  { id: "batteries", label: { hi: "Batteries", en: "Batteries" } },
];
