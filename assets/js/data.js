/* HARF - specimen data. Every face below is a real, openly licensed typeface,
   hosted locally in /assets/fonts. Nothing here is invented. */

var FACES = [
  {
    slug: "amiri", ar: "أميري", lat: "Amiri", cls: "naskh",
    designers: "Khaled Hosny, Sebastian Kosch", weights: [400, 700], variable: false,
    lh: 1.95, google: "Amiri", use: ["text", "poetry"],
    sample: "قُرِئَ الكتابُ مرّتين، وما زال في الهامشِ ما يُقرأ.",
    en: "A book Naskh for long reading.",
    note: "نسخٌ كلاسيكي لمتون الكتب؛ صُمّم لتُقرأ الصفحةُ طويلًا بلا تعب.",
    noteEn: "A classical Naskh cut for setting books, with the breathing room long reading needs."
  },
  {
    slug: "scheherazade", ar: "شهرزاد الجديد", lat: "Scheherazade New", cls: "naskh",
    designers: "SIL International", weights: [400, 700], variable: false,
    lh: 2.05, google: "Scheherazade New", use: ["text"],
    sample: "حكايةٌ تُروى على مهلٍ، وحرفٌ يُقرأ بالعينِ قبل اللسان.",
    en: "A traditional Naskh with a very tall line.",
    note: "نسخٌ تقليدي من SIL؛ يمنح التشكيلَ مساحةً واسعة وارتفاعًا أعلى للسطر.",
    noteEn: "A traditional Naskh from SIL: tall ascenders and room for full vocalisation."
  },
  {
    slug: "aref-ruqaa", ar: "عارف رقعة", lat: "Aref Ruqaa", cls: "ruqaa",
    designers: "Abdullah Aref, Khaled Hosny, Hermann Zapf", weights: [400, 700], variable: false,
    lh: 1.9, google: "Aref Ruqaa", use: ["display"],
    sample: "دفترُ الخطّ",
    en: "Ruqaa that keeps the speed of the pen.",
    note: "رقعةٌ تحتفظ بسرعة القلم؛ تصلح للعناوين القصيرة والخواتم.",
    noteEn: "Ruqaa that keeps the speed of the reed: short headings, seals, single words."
  },
  {
    slug: "reem-kufi", ar: "ريم كوفي", lat: "Reem Kufi", cls: "kufi",
    designers: "Khaled Hosny, Santiago Orozco", weights: [400, 500, 700], variable: true,
    lh: 1.85, google: "Reem Kufi", use: ["display", "ui"],
    sample: "حِرفةُ الحرف",
    en: "Geometric Kufi built on a grid.",
    note: "كوفيٌّ هندسي بلا زخرفة، مبنيٌّ على الشبكة؛ يصلح للشعارات والواجهات.",
    noteEn: "Geometric Kufi with no ornament, drawn on a grid: wordmarks and interfaces."
  },
  {
    slug: "plex-arabic", ar: "بلكس سانس عربي", lat: "IBM Plex Sans Arabic", cls: "modern",
    designers: "Mike Abbink, Bold Monday, Khajag Apelian, Wael Morcos", weights: [300, 400, 500, 600, 700], variable: false,
    lh: 1.8, google: "IBM Plex Sans Arabic", use: ["ui", "text"],
    sample: "واجهةٌ تُقرأ في ثانيةٍ واحدة، ولا تُخطئ.",
    en: "An interface sans with a low line.",
    note: "عصريٌّ من عائلة بلكس؛ ارتفاعٌ صغير للسطر، ووضوحٌ في الأحجام الدقيقة.",
    noteEn: "The Arabic member of the Plex family: compact line, legible at small interface sizes."
  },
  {
    slug: "cairo", ar: "القاهرة", lat: "Cairo", cls: "modern",
    designers: "Mohamed Gaber", weights: [300, 400, 600, 700, 900], variable: true,
    lh: 1.8, google: "Cairo", use: ["ui", "display"],
    sample: "المدينةُ تُكتبُ بالأسفلت، ونحن نكتبها بالحبر.",
    en: "A variable screen sans, 300 to 900.",
    note: "عصريٌّ متغيّر من ٣٠٠ إلى ٩٠٠؛ محرفُ شاشةٍ يعمل في كل الأوزان.",
    noteEn: "A variable screen sans running from light to black on one axis."
  },
  {
    slug: "messiri", ar: "المسيري", lat: "El Messiri", cls: "modern",
    designers: "Mohamed Gaber, Jovanny Lemonad", weights: [400, 500, 600, 700], variable: true,
    lh: 1.9, google: "El Messiri", use: ["display", "text"],
    sample: "عنوانٌ يُشبهُ فتحَ الستارة.",
    en: "A modern face with a trace of Naskh.",
    note: "عصريٌّ فيه أثرُ النسخ؛ عناوينُ هادئة لا تصرخ.",
    noteEn: "Modern, with a trace of Naskh in the joins: quiet headings that do not shout."
  },
  {
    slug: "lalezar", ar: "لاله زار", lat: "Lalezar", cls: "display",
    designers: "Borna Izadpanah", weights: [400], variable: false,
    lh: 1.75, google: "Lalezar", use: ["poster", "display"],
    sample: "مهرجانُ الحرف",
    en: "A heavy display face for posters.",
    note: "عرضٌ ثقيل للافتات؛ يستعمل المساحة كلها ولا يترك فراغًا.",
    noteEn: "Heavy display cut for posters: it takes the whole width and leaves no air."
  },
  {
    slug: "nastaliq", ar: "نستعليق نوتو", lat: "Noto Nastaliq Urdu", cls: "nastaliq",
    designers: "Google", weights: [400, 700], variable: true,
    lh: 2.9, google: "Noto Nastaliq Urdu", use: ["poetry", "display"],
    sample: "على قدرِ أهلِ العزمِ تأتي العزائمُ",
    en: "Nastaliq: the line leans and descends.",
    note: "نستعليق: السطرُ يميل وينحدر؛ يحتاج ضعفَ ارتفاع السطر المعتاد.",
    noteEn: "Nastaliq: the line slopes and cascades, and needs close to three times the usual line height."
  },
  {
    slug: "marhey", ar: "مرحى", lat: "Marhey", cls: "display",
    designers: "Nur Syamsi, Bustanul Arifin", weights: [300, 400, 600, 700], variable: true,
    lh: 1.8, google: "Marhey", use: ["poster"],
    sample: "حرفٌ يلعبُ ولا يتهجّأ.",
    en: "A playful brush display face.",
    note: "عرضٌ مرح، حوافُّه مرسومة كأنها بالريشة.",
    noteEn: "A playful display face whose edges look drawn with a brush."
  },
  {
    slug: "almarai", ar: "المراعي", lat: "Almarai", cls: "modern",
    designers: "Boutros Fonts, Mourad Boutros", weights: [300, 400, 700, 800], variable: false,
    lh: 1.8, google: "Almarai", use: ["text", "ui"],
    sample: "نصٌّ طويلٌ يُقرأ بلا تعب، وهذا اختباره.",
    en: "A neutral sans in four static weights.",
    note: "عصريٌّ محايد بأوزان أربعة ثابتة؛ نصٌّ طويل وواجهات.",
    noteEn: "A neutral sans in four static weights: long text and interface alike."
  },
  {
    slug: "kufi", ar: "كوفي نوتو", lat: "Noto Kufi Arabic", cls: "kufi",
    designers: "Google", weights: [400, 700], variable: true,
    lh: 1.85, google: "Noto Kufi Arabic", use: ["display", "ui"],
    sample: "الخطُّ الكوفيُّ هندسةٌ قبل أن يكون كتابة.",
    en: "Contemporary Kufi with wide apertures.",
    note: "كوفيٌّ معاصر بفتحاتٍ واسعة؛ أوزانه المتغيّرة تعمل في العناوين.",
    noteEn: "Contemporary Kufi with wide apertures; its variable axis carries headings."
  }
];

var CLASSES = {
  naskh:    { ar: "نسخ",    en: "Naskh" },
  ruqaa:    { ar: "رقعة",   en: "Ruqaa" },
  kufi:     { ar: "كوفي",   en: "Kufi" },
  nastaliq: { ar: "نستعليق", en: "Nastaliq" },
  modern:   { ar: "عصري",   en: "Modern" },
  display:  { ar: "عرض",    en: "Display" }
};

var SENTENCES = [
  "الكتابةُ ذاكرةٌ تُحمَلُ باليدِ، والحرفُ أثرُها.",
  "الحرفُ العربيُّ يُقاسُ بالنَّفَس، لا بالمليمتر.",
  "الكشيدةُ ليست فراغًا، بل مهلٌ بين كلمتين.",
  "الصفحةُ تُقرأ بالعين قبل أن تُقرأ باللسان.",
  "نقطةٌ واحدة تُغيّرُ معنى السطر.",
  "في النسخِ مساحةٌ للتنفّس، وفي الكوفيِّ مساحةٌ للهندسة.",
  "لكلِّ محرفٍ ارتفاعُ سطرٍ يخصّه، ولا يُفرَضُ عليه غيره."
];

var COPY = {
  ar: {
    dir: "rtl", langName: "العربية", other: "EN",
    nav: { setting: "غرفة الضبط", index: "الفهرس", colophon: "الكولوفون" },
    cover: {
      latin: "ARABIC TYPE FOUNDRY",
      line: "اثنا عشرَ محرفًا عربيًا مفتوحَ الترخيص، مع أسمائها ومصمّميها ورخصها.",
      meta: "الرياض · ٢٠٢٦ · نسخة عرض",
      coverFace: "الغلاف بمحرف",
      slipLeft: "دفتر عيّنات · صفيحة الغلاف",
      k1: "الغلاف", k2: "المكان", k3: "المحارف", k4: "العدد",
      scroll: "انزل إلى غرفة الضبط"
    },
    setting: {
      title: "غرفةُ الضبط",
      sub: "اكتب سطرًا واحدًا. يُضبط على المحارف الاثني عشر كلها، بالحجم والوزن الذي تختاره.",
      line: "السطر", size: "الحجم", weight: "الوزن", digits: "الأرقام",
      ruler: "المسطرة", shuffle: "سطرٌ آخر", reset: "إرجاع",
      actual: "الوزن المستعمل", exact: "متوفر", nearest: "أقرب وزن متوفر",
      placeholder: "اكتب هنا"
    },
    index: {
      title: "الفهرس",
      sub: "بالاستعمال، ثم بالوزن. كلُّ اسمٍ مكتوبٌ بمحرفه.",
      use: "الاستعمال", weight: "الوزن", all: "الكل",
      plate: "الصفيحة", variable: "متغيّر", statik: "أوزان ثابتة",
      empty: "لا محرفَ بهذا الوصف. وسّع الاختيار."
    },
    uses: { text: "نص", display: "عنوان", ui: "واجهة", poetry: "شعر", poster: "ملصق" },
    weights: { 300: "خفيف", 400: "عادي", 500: "متوسط", 600: "نصف عريض", 700: "عريض", 800: "أسود" },
    sheet: {
      back: "إلى الفهرس", plate: "صفيحة", designer: "التصميم", weights: "الأوزان",
      licence: "الترخيص", source: "المصدر", ladder: "سلّم الأحجام", text: "نصٌّ متّصل",
      numerals: "الأرقام", mixed: "العربية واللاتينية", marks: "التشكيل", weightsBlock: "الأوزان",
      yourLine: "سطرُك أنت", prev: "المحرف السابق", next: "المحرف التالي",
      paragraph: "الحرفُ العربيُّ لا يُقاسُ بالمليمتر وحده. له نَفَسٌ يُمتدُّ في الوصل، ومَهَلٌ في الوقف، ونقطةٌ تُثقلُ أو تُخفّف. حين تُصمَّمُ محارفُ العربية على مهلٍ، يظهرُ في السطرِ ما لا يظهرُ في المفردات: انحناءُ الكشيدة، وسعةُ الفراغِ بين الكلمةِ والتي تليها، وارتفاعُ الألفِ الذي يضبطُ إيقاعَ الصفحةِ كلِّها.",
      mixedLine: "حرف HARF · نسخة 2026 · صفيحة 12",
      marksLine: "الحَرَكَاتُ: فَتْحَةٌ، ضَمَّةٌ، كَسْرَةٌ، سُكُونٌ، شَدَّةٌ، تَنْوِينٌ.",
      numeralsLine: "٠١٢٣٤٥٦٧٨٩ · 0123456789",
      noLine: "لم تكتب سطرًا بعد. اكتبه في غرفة الضبط.",
      toSetting: "إلى غرفة الضبط"
    },
    colophon: {
      title: "الكولوفون",
      demo: "هذا موقع عرض. دار «حرف» ليست دارًا حقيقية، وبيانات التواصل والترخيص هنا تجريبية.",
      real: "المحارف نفسها حقيقية ومفتوحة الترخيص: لكلٍّ منها اسمُ مصمّمه ورخصتُه في صفيحته، ومصدرُها Google Fonts.",
      set: "ضُبطت هذه الصفحة بمحرف أميري للنص، وبلكس سانس عربي للواجهة، وكلُّ اسمِ محرفٍ مكتوبٌ بمحرفه.",
      contact: "للتواصل (تجريبي): hello@harf.example · الرياض",
      licenceLink: "نصُّ رخصة OFL ١.١",
      built: "بُني هذا الموقع بلا إطار عمل، وبلا صورة واحدة. الحرفُ هو الصورة."
    },
    common: { of: "من", weightLabel: "وزن" }
  },
  en: {
    dir: "ltr", langName: "English", other: "ع",
    nav: { setting: "Setting room", index: "Index", colophon: "Colophon" },
    cover: {
      latin: "ARABIC TYPE FOUNDRY",
      line: "Twelve openly licensed Arabic typefaces, with their names, their designers and their licences.",
      meta: "Riyadh · 2026 · demo edition",
      coverFace: "Cover set in",
      slipLeft: "Specimen book · cover plate",
      k1: "Cover", k2: "Place", k3: "Faces", k4: "Count",
      scroll: "Down to the setting room"
    },
    setting: {
      title: "The setting room",
      sub: "Type one line. It is set in all twelve faces at once, at the size and weight you choose.",
      line: "Line", size: "Size", weight: "Weight", digits: "Numerals",
      ruler: "Baseline", shuffle: "Another line", reset: "Reset",
      actual: "Weight used", exact: "available", nearest: "nearest available",
      placeholder: "Type here"
    },
    index: {
      title: "Index of faces",
      sub: "By use, then by weight. Every name is set in its own face.",
      use: "Use", weight: "Weight", all: "All",
      plate: "Plate", variable: "variable", statik: "static weights",
      empty: "No face matches that. Widen the choice."
    },
    uses: { text: "Text", display: "Display", ui: "Interface", poetry: "Poetry", poster: "Poster" },
    weights: { 300: "Light", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold", 800: "Extra bold" },
    sheet: {
      back: "Back to the index", plate: "Plate", designer: "Design", weights: "Weights",
      licence: "Licence", source: "Source", ladder: "Size ladder", text: "Running text",
      numerals: "Numerals", mixed: "Arabic and Latin", marks: "Vocalisation", weightsBlock: "Weights",
      yourLine: "Your line", prev: "Previous face", next: "Next face",
      paragraph: "An Arabic letter is not measured in millimetres alone. It has a breath that lengthens in a join, a pause at a stop, a dot that can be heavy or light. When Arabic types are drawn slowly, the line shows what single letters never do: the curve of the kashida, the width of the space between one word and the next, and the height of the alef that sets the rhythm of the whole page.",
      mixedLine: "حرف HARF · edition 2026 · plate 12",
      marksLine: "الحَرَكَاتُ: فَتْحَةٌ، ضَمَّةٌ، كَسْرَةٌ، سُكُونٌ، شَدَّةٌ، تَنْوِينٌ.",
      numeralsLine: "٠١٢٣٤٥٦٧٨٩ · 0123456789",
      noLine: "No line yet. Type one in the setting room.",
      toSetting: "To the setting room"
    },
    colophon: {
      title: "Colophon",
      demo: "This is a demo site. HARF is not a real foundry, and the contact and licensing details here are placeholders.",
      real: "The typefaces are real and openly licensed: each plate carries its designer and its licence, and all come from Google Fonts.",
      set: "This page is set in Amiri for text, IBM Plex Sans Arabic for the interface, and every face name is set in its own face.",
      contact: "Contact (demo): hello@harf.example · Riyadh",
      licenceLink: "The OFL 1.1 licence text",
      built: "Built with no framework and no photographs. The letter is the picture."
    },
    common: { of: "of", weightLabel: "weight" }
  }
};

var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
