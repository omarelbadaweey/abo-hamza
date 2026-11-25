export const site = {
  name: "أبو حمزة",
  tagline: "حلول تغليف عصرية ومميزة لعلامتكم التجارية",
  description:
    "قائمة أسعار منتجات الأكواب الكرتونية والبلاستيكية ومستلزمات التغليف لعام 2026. أسعار الجملة، طباعة مخصصة، وتوصيل سريع مع ضمان أعلى جودة في الطباعة والخامات.",
  keywords:
    "أكواب كرتون, أكواب بلاستيك, أسعار أكواب, طباعة على الأكواب, أغطية أكواب, مستلزمات مقاهي, تغليف, أبو حمزة",
  year: "2026",
  phone: "01044452754",
  phoneDisplay: "010 444 52 754",
  whatsapp: "201044452754",
  contactName: "محمد جمال",
  address: "الهرم - شارع ترسا",
  message: "نضمن أعلى جودة في الطباعة والخامات المستخدمة لضمان رضاء عملائكم",
  social: [
    {
      name: "إنستغرام",
      icon: "instagram",
      href: "https://www.instagram.com/mx.design1?igsh=MXU3eHlzODNjYzZ4Zg==",
    },
  ],
  navigation: [
    { label: "الرئيسية", href: "/" },
    { label: "الأكواب الكرتونية", href: "/paper" },
    { label: "الأكواب البلاستيكية", href: "/plastic" },
    { label: "مستلزمات التغليف", href: "/extras" },
    { label: "من نحن", href: "/about" },
    { label: "تواصل معنا", href: "/contact" },
  ],
};

export function whatsappLink(text = "") {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function requestLink(title, details = "") {
  return whatsappLink(`طلب: ${title}${details ? ` | ${details}` : ""}`);
}
