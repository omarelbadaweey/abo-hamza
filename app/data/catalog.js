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
      "من أكواب سادة إلى طباعة خاصة من أول كرتونة، مع بولات آيس كريم وشوربة وفشار.",
    image: "/images/paper-plain.webp",
    groups: [
      {
        id: "paper-cups",
        title: "أكواب ورقية",
        description: "من أكواب سادة إلى طباعة خاصة من أول كرتونة.",
        image: "/images/paper-plain.webp",
        kind: "paper",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "4 كوب", price: egp("950"), price10: egp("7,500"), price25: egp("16,250") },
              { size: "6.5 كوب", price: egp("1,050"), price10: egp("8,500"), price25: egp("19,000") },
              { size: "7 كوب", price: egp("1,100"), price10: egp("9,000"), price25: egp("20,000") },
              { size: "9 كوب", price: egp("1,150"), price10: egp("9,500"), price25: egp("21,250") },
              { size: "8 كوب", price: egp("1,300"), price10: egp("11,000"), price25: egp("25,000") },
              { size: "12 كوب", price: egp("1,550"), price10: egp("13,500"), price25: egp("31,250") },
              { size: "16 كوب", price: egp("1,850"), price10: egp("16,500"), price25: egp("38,750") },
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
              { size: "1 بولة آيس كريم", price: egp("1,050"), price10: egp("8,500"), price25: egp("18,750") },
              { size: "2 بولة آيس كريم", price: egp("1,350"), price10: egp("11,500"), price25: egp("26,250") },
              { size: "3 بولة آيس كريم", price: egp("1,550"), price10: egp("13,500"), price25: egp("31,250") },
              { size: "390 شوربة", price: egp("1,800"), price10: egp("16,000"), price25: egp("37,500") },
              { size: "520 شوربة", price: egp("1,900"), price10: egp("17,000"), price25: egp("40,000") },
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
      "أكواب بلاستيك بالغطاء، كانزات، وأغطية للأكواب الكرتون بجميع المقاسات.",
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
              { size: "12 كوب يوشيب بالغطاء", price: egp("2,400"), price10: egp("22,000"), price25: egp("52,500") },
              { size: "14 كوب يوشيب بالغطاء", price: egp("2,600"), price10: egp("24,500"), price25: egp("58,750") },
              { size: "16 كوب يوشيب", price: egp("2,600"), price10: egp("24,000"), price25: egp("57,500") },
              { size: "250 كوب عصير اليوسف", price: egp("850"), price10: egp("6,500"), price25: egp("13,750") },
              { size: "250 كوب عصير حكيم", price: egp("920"), price10: egp("7,200"), price25: egp("15,500") },
            ],
          },
        ],
        notes: ["متاح طباعة أي نوع كوب عصير، عادي أو تورنيدو، ومتاح الطباعة من أول كرتونة."],
      },
      {
        id: "cans",
        title: "كانزات",
        description: "كانزات بلاستيك بجميع الأحجام، الأسعار قريبًا.",
        image: "/images/plastic-can.webp",
        kind: "plastic",
        tables: [
          {
            columns: [
              ["size", "الصنف"],
              ["p500", "500 عدد"],
              ["p1000", "1000 عدد"],
              ["p10000", "10000 عدد"],
            ],
            rows: [
              { size: "300 كانز", p500: comingSoon, p1000: comingSoon, p10000: comingSoon },
              { size: "330 كانز", p500: comingSoon, p1000: comingSoon, p10000: comingSoon },
              { size: "500 كانز", p500: comingSoon, p1000: comingSoon, p10000: comingSoon },
            ],
          },
        ],
        notes: [],
      },
      {
        id: "printed-cups",
        title: "كوبايات مطبوعة",
        description: "كوبايات مطبوعة بمقاسات 330 و500، وأقل كمية للطلب 1,000 كوب لكل مقاس.",
        image: "/images/plastic-can.webp",
        kind: "plastic",
        tables: [
          {
            columns: [
              ["size", "المقاس"],
              ["price", "سعر الكوب"],
              ["minQty", "أقل كمية في المقاس"],
            ],
            rows: [
              { size: "مقاس 330", price: egp("12"), minQty: "1,000" },
              { size: "مقاس 500", price: egp("13"), minQty: "1,000" },
            ],
          },
        ],
        notes: [],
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
              { size: "غطاء 4", count: "2,000", price: egp("900") },
              { size: "غطاء 8", count: "720", price: egp("1,000") },
              { size: "غطاء 12", count: "800", price: egp("1,000") },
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
    image: "/logo.webp",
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
      printingSetup("extras"),
    ],
  },
};

export const categories = [catalog.paper, catalog.plastic, catalog.extras];

export const allGroups = categories.flatMap((category) =>
  category.groups.map((group) => ({ ...group, category: category.id })),
);
