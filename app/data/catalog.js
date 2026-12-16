const egp = (value) => `${value} ج.م`;

const tierColumns = [
  ["size", "المقاس"],
  ["price", "الكرتونة"],
  ["price10", "10 كراتين"],
  ["price25", "25 كرتونة"],
];

const comingSoon = "قريباً";

export const generalNotes = [
  "تجهيزات الطباعة (السر) تُنفذ مرة واحدة فقط بتكلفة ثابتة: اللون الواحد 1,500 ج.م ، لونين 3,000 ج.م.",
  "متاح الطباعة من أول كرتونة.",
  "الطباعة بلونين تزيد 100 جنيه عن اللون الواحد في الكرتونة.",
  "التصميم مجاناً.",
  "متاح شحن لجميع المحافظات.",
  "الطباعة أول مرة تستغرق 10 أيام ، وبعد كده 4 أيام.",
  "خدمة عملاء 24 ساعة.",
  "الاسترجاع والاستبدال للمنتجات لو مش نفس الطلب المتفق عليه.",
  "يتم دفع 50% عربون والباقي عند استلام الشغل.",
  "الدفع متاح بكل الطرق الإلكترونية (إنستا باي، المحفظة...).",
];

const printingSetup = (category) => ({
  id: `${category}-printing`,
  title: "تجهيز الطباعة",
  description: "تكلفة تجهيز السيرل تُدفع مرة واحدة وتُستخدم لطلبات الطباعة من أول كرتونة.",
  image: "/images/paper-plain.webp",
  kind: "facts",
  items: [
    { label: "لون واحد", value: egp("1,500"), meta: "مرة واحدة فقط" },
    { label: "لونين", value: egp("3,000"), meta: "مرة واحدة فقط" },
    { label: "الطباعة بلونين في الكرتونة", value: "+250 ج.م", meta: "عن اللون الواحد" },
  ],
  notes: [],
});

export const catalog = {
  paper: {
    id: "paper",
    title: "الأكواب والمنتجات الورقية",
    short: "أكواب ورقية عادية ومطبوعة وبولات",
    description:
      "أكواب ورقية سادة ومطبوعة بمقاسات متعددة مع بولة الآيس كريم والشوربة والفشار وأسعار 2027.",
    image: "/images/paper-plain.webp",
    groups: [
      {
        id: "paper-cups",
        title: "أكواب ورقية سادة",
        description: "أكواب ورقية سادة بمقاسات وألوان مختلفة وأسعار الكرتونة والكراتين.",
        image: "/images/image.png",
        kind: "paper",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "كوب مقاس 4 - أبيض", price: egp("460"), price10: egp("4,500"), price25: egp("11,000") },
              { size: "كوب مقاس 4 - أسود", price: egp("475"), price10: egp("4,650"), price25: egp("11,375") },
              { size: "كوب مقاس 4 - كرافت", price: egp("475"), price10: egp("4,650"), price25: egp("11,375") },
              { size: "كوب مقاس 7 - أبيض", price: egp("625"), price10: egp("6,150"), price25: egp("15,125") },
              { size: "كوب مقاس 7 - أسود", price: egp("635"), price10: egp("6,250"), price25: egp("15,375") },
              { size: "كوب مقاس 7 - كرافت", price: egp("635"), price10: egp("6,250"), price25: egp("15,375") },
              { size: "كوب مقاس 6 - أبيض", price: egp("625"), price10: egp("6,150"), price25: egp("15,125") },
              { size: "كوب مقاس 6 - أسود", price: egp("625"), price10: egp("6,150"), price25: egp("15,125") },
              { size: "كوب مقاس 6 - كرافت", price: egp("625"), price10: egp("6,150"), price25: egp("15,125") },
              { size: "كوب مقاس 9 - أبيض", price: egp("685"), price10: egp("6,750"), price25: egp("16,750") },
              { size: "كوب مقاس 8 - أبيض", price: egp("835"), price10: egp("8,250"), price25: egp("20,375") },
              { size: "كوب مقاس 8 - أسود", price: egp("845"), price10: egp("8,350"), price25: egp("20,625") },
              { size: "كوب مقاس 8 - كرافت", price: egp("850"), price10: egp("8,400"), price25: egp("20,700") },
              { size: "كوب مقاس 12 - أبيض", price: egp("1,120"), price10: egp("11,000"), price25: egp("25,000") },
              { size: "كوب مقاس 12 - أسود", price: egp("1,160"), price10: egp("11,500"), price25: egp("28,500") },
              { size: "كوب مقاس 12 - كرافت", price: egp("1,160"), price10: egp("11,500"), price25: egp("28,500") },
            ],
          },
        ],
        notes: [
          "متاح الطباعة من أول كرتونة.",
        ],
      },
      
      {
        id: "paper-printed",
        title: "أكواب ورقية طباعة خاصة",
        description: "أكواب ورقية مطبوعة بشعارك مع أقل الكميات وأسعار الكراتين.",
        image: "/images/paper-plain.webp",
        kind: "paper",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "كوب 4", price: egp("950"), price10: egp("9,000"), price25: egp("21,250") },
              { size: "كوب 6.5", price: egp("1,050"), price10: egp("10,000"), price25: egp("23,750") },
              { size: "كوب 7", price: egp("1,100"), price10: egp("10,500"), price25: egp("25,000") },
              { size: "كوب 9", price: egp("1,200"), price10: egp("11,000"), price25: egp("26,250") },
              { size: "كوب 8", price: egp("1,300"), price10: egp("12,500"), price25: egp("30,000") },
              { size: "كوب 12", price: egp("1,600"), price10: egp("15,500"), price25: egp("36,250") },
              { size: "كوب 16", price: egp("1,850"), price10: egp("18,000"), price25: egp("43,750") },
            ],
          },
        ],
        notes: [
          "متاح الطباعة من أول كرتونة.",
        ],
      },
      {
        id: "bowls",
        title: "بولة آيس كريم وشوربة وفشار",
        description: "بولة آيس كريم وشوربة وفشار بمقاسات مختلفة وأسعار كراتين.",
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

            {
        id: "paper-lids",
        title: "غطاء بلاستيك للأكواب الكرتون",
        description: "أغطية بلاستيك للأكواب الورقية بعدد الكرتونة وسعرها.",
        image: "/images/lid-normal.webp",
        kind: "plastic",
        tables: [
          {
            columns: [
              ["size", "المقاس"],
              ["count", "العدد"],
              ["price", "السعر"],
            ],
            rows: [
              { size: "غطاء بلاستيك مقاس 4", count: "2,000", price: egp("1000") },
              { size: "غطاء بلاستيك مقاس 8", count: "1,000", price: egp("800") },
              { size: "غطاء بلاستيك مقاس 12", count: "1,000", price: egp("900") },
            ],
          },
        ],
        notes: ["في حال طلب اللون الأبيض السعر يزيد 10 جنيه."],
      },
      printingSetup("paper"),
    ],
  },

  plastic: {
    id: "plastic",
    title: "الأكواب والمنتجات البلاستيكية",
    short: "أكواب بلاستيك وكنازات وأغطية",
    description:
      "أكواب بلاستيك مطبوعة وكنازات وأغطية بلاستيك بمقاسات مختلفة وأسعار 2027.",
    image: "/images/plastic-plain.webp",
    groups: [
      {
        id: "plastic-cups",
        title: "أكواب بلاستيك",
        description: "أكواب بلاستيك بمقاسات مختلفة مع أسعار الكرتونة والكراتين.",
        image: "/images/plastic-plain.webp",
        kind: "plastic",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "كوب يوشيب 12 بالغطاء", price: egp("2,400"), price10: egp("22,000"), price25: egp("52,500") },
              { size: "كوب يوشيب 14 بالغطاء", price: egp("2,600"), price10: egp("24,500"), price25: egp("58,750") },
              { size: "كوب يوشيب 16", price: egp("2,600"), price10: egp("24,000"), price25: egp("57,500") },
              { size: "كوب عصير 250 اليوسف", price: egp("850"), price10: egp("6,500"), price25: egp("13,750") },
              { size: "كوب عصير 250 حكيم", price: egp("920"), price10: egp("7,200"), price25: egp("15,500") },
            ],
          },
        ],
        notes: ["متاح طباعة أي نوع كوب عصير ، عادي أو تورنيدو ، ومتاح الطباعة من أول كرتونة."],
      },
      {
        id: "cans",
        title: "كنازات",
        description: "كنازات بمقاسات مختلفة بأقل كمية 1,000 في المقاس.",
        image: "/images/plastic-can.webp",
        kind: "plastic",
        tables: [
          {
            columns: [
              ["size", "المقاس"],
              ["price", "سعر القطعة"],
              ["minQty", "أقل كمية"],
            ],
            rows: [
              { size: "كنزة 300", price: egp("12"), minQty: "1,000" },
              { size: "كنزة 330", price: egp("12"), minQty: "1,000" },
              { size: "كنزة 500", price: egp("13"), minQty: "1,000" },
            ],
          },
        ],
        notes: ["أقل كمية 1,000 في المقاس."],
      },
      printingSetup("plastic"),
    ],
  },
  
  plastic_cope: {
    id: "plastic_cope",
    title: "عبوات بلاستيك متنوعه",
    short: "عبوات بلاستيك متنوعة من أكواب وكنازات وأغطية",
    description:
      "عبوات بلاستيك متنوعة من أكواب وكنازات وأغطية بلاستيك بمقاسات مختلفة وأسعار 2027.",
    image: "/images/plastic-cope2.png",
    groups: [
      {
        id: "plastic-cups",
        title: " علبه شوربه شفاف",
        description: "علبه شوربه شفاف بمقاسات مختلفة مع أسعار الكرتونه والكراتين.",
        image: "/images/plastic-cope1.png",
        kind: "plastic",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "علبه شوربه 500", price: egp("900"),  },
            ],
          },
        ],
        notes: ["متاح طباعة أي نوع كوب عصير ، عادي أو تورنيدو ، ومتاح الطباعة من أول كرتونة."],
      },
      {
        id: "plastic-cups",
        title: " علبه شوربه اسود",
        description: "علبه شوربه اسود بمقاسات مختلفة مع أسعار الكرتونه والكراتين.",
        image: "/images/plastic-cope2.png",
        kind: "plastic",
        tables: [
          {
            columns: tierColumns,
            rows: [
              { size: "علبه شوربه 500", price: egp("875"),  },
            ],
          },
        ],
        notes: ["متاح طباعه اى نوع علبه شوربه ، عادى او تورنيدو ، ومتاح الطباعة من اول كرتونه."],
      },

      // printingSetup("plastic"),
    ],
  },

  extras: {
    id: "extras",
    title: "مستلزمات التغليف",
    short: "استيلر وملحقات التغليف",
    description: "استيلر خشب وبلاستيك وكوستر ومستلزمات تغليف إضافية.",
    image: "/images/sterile.webp",
    groups: [
      {
        id: "wood-sticker",
        title: "ستيلر خشب مستورد",
        description: "كيس وزن كيلو، أقل كمية للطباعة 10 أكياس.",
        image: "/images/sterile.webp",
        kind: "facts",
        items: [
          { label: "سعر الكيس", value: egp("140"), meta: "كيس وزن كيلو" },
          { label: "أقل كمية للطباعة", value: "10 أكياس", meta: "حد أدنى" },
          { label: "السعر الإجمالي", value: egp("2,100"), meta: "لأقل كمية طباعة" },
        ],
        notes: [],
      },
      {
        id: "plastic-sticker",
        title: "ستيلر بلاستيك",
        description: "أقل كمية للطباعة 20 كيس.",
        image: "/images/plastic-plain.webp",
        kind: "facts",
        items: [
          { label: "سعر الكيس", value: egp("60"), meta: "كيس" },
          { label: "أقل كمية للطباعة", value: "20 كيس", meta: "حد أدنى" },
          { label: "السعر الإجمالي", value: egp("2,000"), meta: "لأقل كمية طباعة" },
        ],
        notes: [],
      },
      {
        id: "coaster",
        title: "كوستر",
        description: "كوستر بتكلفة قريبة سيتم تحديثها.",
        image: "/images/coaster.webp",
        kind: "facts",
        items: [
          { label: "سعر الكيس", value: comingSoon, meta: "كيس" },
          { label: "أقل كمية للطباعة", value: comingSoon, meta: "حد أدنى" },
          { label: "السعر الإجمالي", value: comingSoon, meta: "لأقل كمية طباعة" },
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
