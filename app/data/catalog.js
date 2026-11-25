export const catalog = {
  paper: {
    id: "paper",
    title: "منتجات الأكواب الكرتونية",
    short: "أكواب كرتون بجميع المقاسات والطباعات",
    description:
      "من أكواب سادة إلى طباعة مخصصة ودبل وول، حلول تغليف عملية لكل مقهى ومطعم وعلامة تجارية.",
    image: "/images/paper-plain.webp",
    groups: [
      {
        id: "plain",
        title: "أكواب كرتون ابيض سادة",
        description: "أكواب كرتون بيضاء سادة بجودة عالية ومقاسات متعددة.",
        image: "/images/paper-plain.webp",
        kind: "paper",
        tables: [
          {
            rows: [
              { size: "4", price: "550 ج.م", note: "1000 كوب", grams: "190" },
              { size: "6.5", price: "650 ج.م", note: "1000 كوب", grams: "190" },
              { size: "7", price: "700 ج.م", note: "1000 كوب", grams: "190" },
              { size: "9", price: "750 ج.م", note: "1000 كوب", grams: "190" },
              { size: "8", price: "1000 ج.م", note: "1000 كوب", grams: "210" },
              { size: "8", price: "3000 ج.م", note: "1000 كوب دبل وول", grams: "—" },
              { size: "12", price: "1200 ج.م", note: "1000 كوب", grams: "210" },
              { size: "12", price: "3250 ج.م", note: "1000 كوب دبل وول", grams: "—" },
              { size: "16", price: "1700 ج.م", note: "1000 كوب", grams: "210" },
              { size: "20", price: "2900 ج.م", note: "1000 كوب", grams: "240" },
            ],
          },
          {
            rows: [
              { size: "4", price: "700 ج.م", note: "1000 كوب", grams: "170" },
              { size: "6.5", price: "750 ج.م", note: "1000 كوب", grams: "170" },
              { size: "6.5", price: "1000 ج.م", note: "1000 كوب", grams: "210" },
              { size: "7", price: "800 ج.م", note: "1000 كوب", grams: "170" },
              { size: "9", price: "850 ج.م", note: "1000 كوب", grams: "170" },
              { size: "8", price: "1200 ج.م", note: "1000 كوب", grams: "210" },
              { size: "12", price: "1450 ج.م", note: "1000 كوب", grams: "210" },
              { size: "16", price: "1800 ج.م", note: "1000 كوب", grams: "240" },
              { size: "20", price: "3000 ج.م", note: "1000 كوب", grams: "240" },
            ],
          },
        ],
        notes: [],
      },
      {
        id: "special",
        title: "أكواب كرتون طباعة خاصة",
        description: "طباعة مخصصة بهويتك التجارية مع حد أدنى للكمية.",
        image: "/images/paper-special.webp",
        kind: "paper",
        tables: [
          {
            rows: [
              { size: "4", price: "700 ج.م", note: "1000 كوب", grams: "190" },
              { size: "6.5", price: "850 ج.م", note: "1000 كوب", grams: "190" },
              { size: "6.5", price: "1050 ج.م", note: "1000 كوب", grams: "210" },
              { size: "7", price: "900 ج.م", note: "1000 كوب", grams: "190" },
              { size: "9", price: "950 ج.م", note: "1000 كوب", grams: "190" },
              { size: "8", price: "1250 ج.م", note: "1000 كوب", grams: "210" },
              { size: "12", price: "1550 ج.م", note: "1000 كوب", grams: "210" },
              { size: "16", price: "1750 ج.م", note: "1000 كوب", grams: "210" },
              { size: "20", price: "2950 ج.م", note: "1000 كوب", grams: "240" },
            ],
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 3300 ج.م للون الواحد.",
          "أقل كمية من 25 كرتونة إلى 30 كرتونة.",
        ],
      },
      {
        id: "direct",
        title: "أكواب كرتون طباعة مباشرة لون واحد",
        description: "طباعة مباشرة بلون واحد بأقل تكلفة تجهيز.",
        image: "/images/paper-direct.webp",
        kind: "paper",
        tables: [
          {
            rows: [
              { size: "4", price: "1000 ج.م", note: "1000 كوب", grams: "190" },
              { size: "6.5", price: "1200 ج.م", note: "1000 كوب", grams: "190" },
              { size: "7", price: "1200 ج.م", note: "1000 كوب", grams: "190" },
              { size: "8", price: "1500 ج.م", note: "1000 كوب", grams: "210" },
              { size: "8", price: "1800 ج.م", note: "500 كوب دبل وول", grams: "—" },
              { size: "12", price: "1750 ج.م", note: "1000 كوب", grams: "210" },
              { size: "12", price: "2200 ج.م", note: "500 كوب دبل وول", grams: "—" },
              { size: "16", price: "2200 ج.م", note: "1000 كوب", grams: "240" },
              { size: "20", price: "2500 ج.م", note: "1000 كوب", grams: "240" },
            ],
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م.",
        ],
      },
      {
        id: "sleeve",
        title: "أكواب كرتون طباعة دبل وول لف يدوي سلوفان",
        description: "دبل وول بلف يدوي سلوفان لعزل أفضل وحماية أعلى.",
        image: "/images/paper-sleeve.webp",
        kind: "paper",
        tables: [
          {
            rows: [
              { size: "4", price: "2100 ج.م", note: "1000 كوب", grams: "190+250" },
              { size: "6.5", price: "2400 ج.م", note: "1000 كوب", grams: "190+250" },
              { size: "7", price: "2400 ج.م", note: "1000 كوب", grams: "190+250" },
              { size: "8", price: "3000 ج.م", note: "1000 كوب", grams: "210+250" },
              { size: "12", price: "3300 ج.م", note: "1000 كوب", grams: "210+250" },
              { size: "16", price: "3600 ج.م", note: "1000 كوب", grams: "240+250" },
              { size: "20", price: "4000 ج.م", note: "1000 كوب", grams: "240+250" },
            ],
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م.",
          "أقل كمية 2 كرتونة.",
        ],
      },
      {
        id: "ultrasonic",
        title: "أكواب كرتون دبل وول بكعب تقفيل مكن الترا سونيك بالكامل",
        description: "تقفيل أولتراسونيك كامل بكعب مقوى لأعلى درجات المتانة.",
        image: "/images/paper-ultrasonic.webp",
        kind: "paper",
        tables: [
          {
            rows: [
              { size: "8", price: "3000 ج.م", note: "1000 كوب", grams: "210+240" },
              { size: "12", price: "3500 ج.م", note: "1000 كوب", grams: "210+240" },
              { size: "16", price: "4000 ج.م", note: "1000 كوب", grams: "240+240" },
            ],
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 2000 ج.م.",
          "أقل كمية 5 كرتونة.",
        ],
      },
    ],
  },
  plastic: {
    id: "plastic",
    title: "منتجات الأكواب البلاستيكية",
    short: "أكواب وأغطية بلاستيك بكل المقاسات",
    description:
      "أكواب بلاستيك عادي وسمارت، طباعة لون واحد، كانزات، وأغطية بجميع الأنواع والألوان.",
    image: "/images/plastic-plain.webp",
    groups: [
      {
        id: "plastic-plain",
        title: "أكواب بلاستيك عادي او سمارت لون واحد",
        description: "أكواب بلاستيك خفيفة وعملية للاستخدام اليومي.",
        image: "/images/plastic-plain.webp",
        kind: "plastic",
        tables: [
          {
            rows: [
              { size: "10", price: "1700 ج.م", note: "1000 كوب" },
              { size: "12", price: "1800 ج.م", note: "1000 كوب" },
              { size: "14", price: "1900 ج.م", note: "1000 كوب" },
              { size: "16", price: "2000 ج.م", note: "1000 كوب" },
              { size: "18", price: "2100 ج.م", note: "1000 كوب" },
              { size: "20", price: "2300 ج.م", note: "1000 كوب" },
              { size: "—", price: "650 ج.م", note: "غطاء بومبية او فلات" },
            ],
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م.",
        ],
      },
      {
        id: "plastic-u",
        title: "أكواب بلاستيك (U Shape) طباعة لون واحد",
        description: "تصميم U Shape مميز مع طباعة لون واحد.",
        image: "/images/plastic-u.webp",
        kind: "plastic",
        tables: [
          {
            rows: [
              { size: "12", price: "2200 ج.م", note: "1000 كوب" },
              { size: "14", price: "2400 ج.م", note: "1000 كوب" },
              { size: "16", price: "2600 ج.م", note: "1000 كوب" },
              { size: "—", price: "700 ج.م", note: "غطاء يوشيب اسود او شفاف" },
            ],
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م.",
        ],
      },
      {
        id: "cans",
        title: "كانزات بلاستك طباعة لون واحد",
        description: "كانزات بلاستيك بالغطاء شامل وبأحجام متعددة.",
        image: "/images/plastic-can.webp",
        kind: "plastic",
        tables: [
          {
            rows: [
              { size: "330", price: "17 ج.م", note: "الغطاء شامل" },
              { size: "400", price: "18 ج.م", note: "الغطاء شامل" },
              { size: "500", price: "19 ج.م", note: "الغطاء شامل" },
            ],
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م.",
          "أقل كمية 300 قطعة.",
        ],
      },
      {
        id: "lid-normal",
        title: "غطاء بلاستيك عادي للاكواب الكرتون",
        description: "أغطية بلاستيك عادية تناسب أكواب الكرتون.",
        image: "/images/lid-normal.webp",
        kind: "plastic",
        tables: [
          {
            rows: [
              { size: "4", price: "1000 ج.م", note: "2000 قطعة" },
              { size: "8", price: "1000 ج.م", note: "1000 قطعة" },
              { size: "12", price: "1200 ج.م", note: "1000 قطعة" },
            ],
          },
        ],
        notes: [],
      },
      {
        id: "lid-pp",
        title: "غطاء بلاستيك PP للاكواب الكرتون",
        description: "أغطية PP متينة ومتوفرة بعدة ألوان.",
        image: "/images/lid-pp.webp",
        kind: "plastic",
        tables: [
          {
            rows: [
              { size: "8", price: "2200 ج.م", note: "1000 قطعة" },
              { size: "12", price: "2500 ج.م", note: "1000 قطعة" },
            ],
          },
        ],
        notes: ["الألوان المتاحة (ابيض - اسود - شفاف)"],
      },
      {
        id: "lid-vip",
        title: "غطاء بلاستيك VIP للاكواب الكرتون",
        description: "أغطية VIP بتشطيب مميز لأكواب الكرتون.",
        image: "/images/lid-vip.webp",
        kind: "plastic",
        tables: [
          {
            rows: [
              { size: "8", price: "1800 ج.م", note: "500 قطعة" },
              { size: "12", price: "1900 ج.م", note: "500 قطعة" },
            ],
          },
        ],
        notes: ["الألوان المتاحة (ابيض - اسود - شفاف)"],
      },
    ],
  },
  extras: {
    id: "extras",
    title: "مستلزمات التغليف والاستهلاك",
    short: "ستلير، شاليموه، مناديل، كوستر، هولدر وسكر",
    description:
      "كل ما تحتاجه بجانب مشروبك: أكياس، مناديل، كوستر، هولدر وسكر بأسعار الجملة.",
    image: "/images/sterile.webp",
    groups: [
      {
        id: "sterile",
        title: "ستلير",
        description: "أكياس ستلير للطباعة والتغليف.",
        image: "/images/sterile.webp",
        kind: "facts",
        items: [
          { label: "سعر 1,000 كيس", value: "350 جنية" },
          { label: "أقل كمية للطباعة", value: "30,000" },
          { label: "سعر 1,000 كيس مطبوع", value: "550 جنية" },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م للون الواحد.",
        ],
      },
      {
        id: "shalimoh",
        title: "شاليموه",
        description: "شاليموه مغلف ومطبوع بجودة عالية.",
        image: "/images/shalimoh.webp",
        kind: "facts",
        items: [
          { label: "سعر 1,000 كيس شاليموه مغلف", value: "550 جنية" },
          { label: "أقل كمية من الشاليموه المطبوع", value: "20,000" },
          { label: "سعر 1,000 قطعة مطبوعة", value: "550 جنية" },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 650 ج.م للون الواحد.",
        ],
      },
      {
        id: "napkins",
        title: "مناديل",
        description: "مناديل ورقية بمقاسين وأسعار الجملة.",
        image: "/images/napkins.webp",
        kind: "facts",
        items: [
          {
            label: "منديل 1 - مقاس 20 طبقة",
            value: "5,500 جنية",
            meta: "أقل كمية 20,000",
          },
          {
            label: "منديل 2 - مقاس 30×30 طبقة",
            value: "5,000 جنية",
            meta: "أقل كمية 10,000",
          },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م للون الواحد.",
        ],
      },
      {
        id: "coaster",
        title: "كوستر",
        description: "كوستر ورقي مطبوع بلون واحد أو لونين.",
        image: "/images/coaster.webp",
        kind: "facts",
        items: [
          { label: "كوستر لون 1", value: "4,500 جنية", meta: "أقل كمية 20,000" },
          { label: "كوستر لون 2", value: "9,000 جنية", meta: "أقل كمية 40,000" },
        ],
        notes: [
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 750 ج.م للون الواحد.",
        ],
      },
      {
        id: "holder",
        title: "هولدر عادي - علبة - شنطة",
        description: "هولدرات بأشكالها المختلفة وبأقل كميات مرنة.",
        image: "/images/holder-1.webp",
        kind: "facts",
        items: [
          { label: "هولدر عادي 2 عين", value: "2,5 جنية", meta: "أقل كمية 400 قطعة" },
          { label: "هولدر عادي 4 عين", value: "3,5 جنية", meta: "أقل كمية 200 قطعة" },
          {
            label: "هولدر علبة 2 عين",
            value: "5,5 جنية",
            meta: "أقل كمية 2,000 قطعة من المقاس الواحد",
          },
          {
            label: "هولدر علبة 4 عين",
            value: "6,5 جنية",
            meta: "أقل كمية 2,000 قطعة من المقاس الواحد",
          },
          {
            label: "هولدر علبة 2 عين - مقاس إضافي",
            value: "7 جنية",
            meta: "أقل كمية 2,000 قطعة",
          },
        ],
        notes: [],
      },
      {
        id: "sugar",
        title: "السكر ابيض - بني - دايت",
        description: "سكر أبيض وبني ودايت بأسعار الكرتونة والكيلو.",
        image: "/images/sugar.webp",
        kind: "facts",
        items: [
          { label: "الكرتونة بـ 10 كيلو", value: "650 جنية", meta: "السكر الأبيض" },
          {
            label: "الكرتونة بـ 10 كيلو مربع",
            value: "750 جنية",
            meta: "السكر الأبيض",
          },
          { label: "الكرتونة بـ 10 كيلو", value: "800 جنية", meta: "السكر البني" },
          { label: "الكيلو", value: "800 جنية", meta: "السكر الدايت" },
        ],
        notes: [
          "أقل كمية في الطباعة: لون 1 = 10 كرتونة، لون 2 = 15 كرتونة.",
          "تجهيزات الطباعة تُنفذ مرة واحدة فقط بتكلفة ثابتة قدرها 650 ج.م للون الواحد.",
        ],
      },
    ],
  },
};

export const categories = [catalog.paper, catalog.plastic, catalog.extras];

export const allGroups = categories.flatMap((category) =>
  category.groups.map((group) => ({ ...group, category: category.id })),
);
