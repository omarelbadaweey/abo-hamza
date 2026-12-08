const egp = (value) => `${value} ج.م`;

const tierColumns = [
  ["size", "الصنف"],
  ["price", "الكرتونة"],
  ["price10", "10 كراتين"],
  ["price25", "25 كرتونة"],
];

const comingSoon = "السعر قريبًا";

export const generalNotes = [
  "تجهيزات الطباعة (السرير) تُنفذ مرة واحدة فقط بتكلفة ثابتة: اللون الواحد 1,500 ج.م، لونين 3,000 ج.م.",
  "متاح الطباعة من أول كرتونة.",
  "الطباعة بلونين تزيد 100 جنيه عن اللون الواحد في الكرتونة.",
  "التصميم مجانًا.",
  "متاح شحن لجميع المحافظات.",
  "الطباعة أول مرة تستغرق 10 أيام، وبعد كده 4 أيام.",
  "خدمة عملاء 24 ساعة.",
  "الاسترجاع والاستبدال للمنتجات لو مش نفس الطلب المتفق عليه.",
  "يتم دفع 50% عربون والباقي عند استلام الشغل.",
  "متاح الدفع بكل الطرق الإلكترونية (إنستا باي، المحفظة...).",
];

const printingSetup = (category) => ({
  id: `${category}-printing`,
  title: "تجهيز الطباعة",
  description: "تكلفة ثابتة تُدفع مرة واحدة فقط، ومتاح الطباعة من أول كرتونة.",
  image: "/images/paper-plain.webp",
  kind: "facts",
  items: [
    { label: "لون واحد", value: egp("1,500"), meta: "مرة واحدة فقط" },
    { label: "لونين", value: egp("3,000"), meta: "مرة واحدة فقط" },
    { label: "الطباعة بلونين في الكرتونة", value: "+100 ج.م", meta: "عن اللون الواحد" },
  ],
  notes: [],
});

export const catalog = {
  paper: {
    id: "paper",
    title: "الأكواب الورقية والبولات",
    short: "أكواب وبولات ورقية بجميع المقاسات",
    description:
      "أكواب ورقية سادة وطباعة خاصة، وبولات آيس كريم وشوربة وفشار بجميع المقاسات بأسعار 2027.",
    image: "/images/paper-plain.webp",
    groups: [
      {
        id: "paper-cups",
        title: "أكواب ورقية سادة",
        description: "أكواب ورقية سادة بألوان أبيض وأسود وكرافت بجميع المقاسات.",
        image: "/images/paper-plain.webp",
        kind: "paper",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "كوب 4 - أبيض", price: egp("450"), price10: egp("4,400"), price25: egp("10,875") },
              { size: "كوب 4 - أسود", price: egp("410"), price10: egp("4,500"), price25: egp("11,000") },
              { size: "كوب 4 - كرافت", price: egp("475"), price10: egp("4,650"), price25: egp("11,500") },
              { size: "كوب 6 - أبيض", price: egp("610"), price10: egp("6,000"), price25: egp("14,875") },
              { size: "كوب 6 - أسود", price: egp("620"), price10: egp("6,100"), price25: egp("15,000") },
              { size: "كوب 6 - كرافت", price: egp("635"), price10: egp("6,250"), price25: egp("15,500") },
              { size: "كوب 7 - أبيض", price: egp("610"), price10: egp("6,000"), price25: egp("14,875") },
              { size: "كوب 7 - أسود", price: egp("620"), price10: egp("6,100"), price25: egp("15,000") },
              { size: "كوب 7 - كرافت", price: egp("635"), price10: egp("6,250"), price25: egp("15,500") },
              { size: "كوب 8 - أبيض", price: egp("835"), price10: egp("8,250"), price25: egp("20,500") },
              { size: "كوب 8 - أسود", price: egp("845"), price10: egp("8,350"), price25: egp("20,750") },
              { size: "كوب 8 - كرافت", price: egp("850"), price10: egp("8,400"), price25: egp("20,750") },
              { size: "كوب 9 - أبيض", price: egp("685"), price10: egp("6,750"), price25: egp("16,750") },
              { size: "كوب 12 - أبيض", price: egp("1,120"), price10: egp("11,000"), price25: egp("25,000") },
              { size: "كوب 12 - أسود", price: egp("1,160"), price10: egp("11,500"), price25: egp("28,500") },
              { size: "كوب 12 - كرافت", price: egp("1,160"), price10: egp("11,500"), price25: egp("28,500") },
            ],
          },
        ],
        notes: [
          "تجهيز الطباعة مرة واحدة فقط بتكلفة ثابتة: لون واحد 1,500 ج.م، لونين 3,000 ج.م.",
          "متاح الطباعة من أول كرتونة.",
        ],
      },
      {
        id: "paper-printed",
        title: "أكواب ورقية طباعة خاصة",
        description: "أكواب ورقية بطباعة خاصة من أول كرتونة بجميع المقاسات.",
        image: "/images/paper-special.webp",
        kind: "paper",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "كوب 4", price: egp("950"), price10: egp("7,500"), price25: egp("16,250") },
              { size: "كوب 6.5", price: egp("1,050"), price10: egp("8,500"), price25: egp("19,000") },
              { size: "كوب 7", price: egp("1,100"), price10: egp("9,000"), price25: egp("20,000") },
              { size: "كوب 8", price: egp("1,300"), price10: egp("11,000"), price25: egp("25,000") },
              { size: "كوب 9", price: egp("1,150"), price10: egp("9,500"), price25: egp("21,250") },
              { size: "كوب 12", price: egp("1,550"), price10: egp("13,500"), price25: egp("31,250") },
              { size: "كوب 16", price: egp("1,850"), price10: egp("16,500"), price25: egp("38,750") },
            ],
          },
        ],
        notes: [
          "تجهيز الطباعة مرة واحدة فقط بتكلفة ثابتة: لون واحد 1,500 ج.م، لونين 3,000 ج.م.",
          "متاح الطباعة من أول كرتونة.",
        ],
      },
      {
        id: "bowls",
        title: "بولة آيس كريم وشوربة وفشار",
        description: "بولات آيس كريم وشوربة وفشار بجميع المقاسات.",
        image: "/images/paper-plain.webp",
        kind: "paper",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "كوب آيس كريم (بولة 1)", price: egp("1,050"), price10: egp("8,500"), price25: egp("18,750") },
              { size: "كوب آيس كريم (بولة 2)", price: egp("1,350"), price10: egp("11,500"), price25: egp("26,250") },
              { size: "كوب آيس كريم (بولة 3)", price: egp("1,550"), price10: egp("13,500"), price25: egp("31,250") },
              { size: "شوربة 390", price: egp("1,800"), price10: egp("16,000"), price25: egp("37,500") },
              { size: "شوربة 520", price: egp("1,900"), price10: egp("17,000"), price25: egp("40,000") },
              { size: "فشار", price: egp("2,350"), price10: egp("21,500"), price25: egp("51,250") },
            ],
          },
        ],
        notes: ["متاح الطباعة من أول كرتونة."],
      },
      printingSetup("paper"),
    ],
  },
  plastic: {
    id: "plastic",
    title: "الأكواب والكانزات البلاستيكية",
    short: "أكواب كانزات وأغطية بلاستيك",
    description:
      "أكواب بلاستيك بالغطاء، كانزات، وأغطية للأكواب الكرتون بجميع المقاسات بأسعار 2027.",
    image: "/images/plastic-plain.webp",
    groups: [
      {
        id: "plastic-cups",
        title: "أكواب بلاستيك",
        description: "أكواب يوشيب بالغطاء وأكواب عصير اليوسف وحكيم.",
        image: "/images/plastic-plain.webp",
        kind: "plastic",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "كوب يوشيب 12 بالغطاء", price: egp("2,400"), price10: egp("22,000"), price25: egp("52,500") },
              { size: "كوب يوشيب 14 بالغطاء", price: egp("2,600"), price10: egp("24,500"), price25: egp("58,750") },
              { size: "كوب يوشيب 16", price: egp("2,600"), price10: egp("24,000"), price25: egp("57,500") },
              { size: "كوب عصير اليوسف 250", price: egp("850"), price10: egp("6,500"), price25: egp("13,750") },
              { size: "كوب عصير حكيم 250", price: egp("920"), price10: egp("7,200"), price25: egp("15,500") },
            ],
          },
        ],
        notes: ["متاح طباعة أي نوع كوب عصير، عادي أو تورنيدو، ومتاح الطباعة من أول كرتونة."],
      },
      {
        id: "cans",
        title: "كانزات",
        description: "كانزات بلاستيك بجميع المقاسات، وأقل كمية للطلب 1,000 قطعة في المقاس.",
        image: "/images/plastic-can.webp",
        kind: "plastic",
        tables: [
          {
            columns: [
              ["size", "الصنف"],
              ["price", "سعر الوحدة"],
              ["minQty", "أقل كمية"],
            ],
            rows: [
              { size: "كانز 300", price: egp("12"), minQty: "1,000" },
              { size: "كانز 330", price: egp("12"), minQty: "1,000" },
              { size: "كانز 500", price: egp("13"), minQty: "1,000" },
            ],
          },
        ],
        notes: ["أقل كمية في المقاس 1,000 قطعة."],
      },
      {
        id: "lids",
        title: "غطاء بلاستيك للأكواب الكرتون",
        description: "أغطية بلاستيك تناسب أكواب الكرتون بجميع المقاسات.",
        image: "/images/lid-normal.webp",
        kind: "plastic",
        tables: [
          {
            columns: [
              ["size", "الصنف"],
              ["count", "العدد"],
              ["price", "السعر"],
            ],
            rows: [
              { size: "غطاء بلاستيك مقاس 4", count: "2,000", price: egp("900") },
              { size: "غطاء بلاستيك مقاس 8", count: "1,000", price: egp("720") },
              { size: "غطاء بلاستيك مقاس 12", count: "1,000", price: egp("800") },
            ],
          },
        ],
        notes: ["في حال طلب اللون الأبيض السعر بيزيد 10 جنيه."],
      },
      printingSetup("plastic"),
    ],
  },
  extras: {
    id: "extras",
    title: "مستلزمات التغليف",
    short: "استيلر خشب وبلاستيك وكوستر",
    description: "استيلر خشب مستورد، استيلر بلاستيك، وكوستر بأسعار الجملة.",
    image: "/images/sterile.webp",
    groups: [
      {
        id: "wood-sticker",
        title: "استيلر خشب مستورد",
        description: "كيس وزن كيلو، وأقل كمية للطباعة 10 أكياس.",
        image: "/images/sterile.webp",
        kind: "facts",
        items: [
          { label: "سعر الكيس", value: egp("140"), meta: "كيس وزن كيلو" },
          { label: "أقل كمية للطباعة", value: "10 أكياس", meta: "طباعة مخصصة" },
          { label: "تجهيزات الطباعة", value: egp("2,100"), meta: "مرة واحدة فقط" },
        ],
        notes: [],
      },
      {
        id: "plastic-sticker",
        title: "استيلر بلاستيك",
        description: "كيس، وأقل كمية للطباعة 20 كيس.",
        image: "/images/plastic-plain.webp",
        kind: "facts",
        items: [
          { label: "سعر الكيس", value: egp("60"), meta: "كيس" },
          { label: "أقل كمية للطباعة", value: "20 كيس", meta: "طباعة مخصصة" },
          { label: "تجهيزات الطباعة", value: egp("2,000"), meta: "مرة واحدة فقط" },
        ],
        notes: [],
      },
      {
        id: "coaster",
        title: "كوستر",
        description: "كوستر ورقي للطباعة، الأسعار قريبًا.",
        image: "/images/coaster.webp",
        kind: "facts",
        items: [
          { label: "سعر الكيس", value: comingSoon, meta: "كيس" },
          { label: "أقل كمية للطباعة", value: comingSoon, meta: "طباعة مخصصة" },
          { label: "تجهيزات الطباعة", value: comingSoon, meta: "مرة واحدة فقط" },
        ],
        notes: [],
      },
    ],
  },
};

export const categories = [catalog.paper, catalog.plastic, catalog.extras];

export const allGroups = categories.flatMap((category) =>
  category.groups.map((group) => ({ ...group, category: category.id })),
);
