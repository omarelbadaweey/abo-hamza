export const site = {
  name: "أبو حمزة",
  nameEn: "ABO HAMZA",
  tagline: "حلول تغليف عصرية ومميزة لعلامتكم التجارية",
  description:
    "قائمة أسعار منتجات الأكواب الكرتونية والبلاستيكية ومستلزمات التغليف لعام 2027. أسعار الجملة، طباعة مخصصة، وتوصيل سريع مع ضمان أعلى جودة في الطباعة والخامات.",
  keywords:
    "أكواب كرتون, أكواب بلاستيك, أسعار أكواب, طباعة على الأكواب, أغطية أكواب, مستلزمات مقاهي, تغليف, أبو حمزة",
  year: "2027",
  phone: "01285959134",
  phoneDisplay: "012 859 59 134",
  phones: [
    { number: "01285959134", display: "012 859 59 134" },
    { number: "01500037304", display: "015 000 37 304" },
  ],
  whatsapp: "201500037304",
  whatsappDisplay: "015 000 37 304",
  whatsapps: [
    { number: "201285959134", display: "012 859 59 134" },
    { number: "201500037304", display: "015 000 37 304" },
  ],
  contactName: "احمد حمزه",
  address: "📍 المنزلة – أمام باب المحكمة الخلفي – أول دخلة شارع الدروس",
  message: "نضمن أعلى جودة في الطباعة والخامات المستخدمة لضمان رضاء عملائكم",
  social: [
    {
      name: "فيسبوك",
      icon: "facebook",
      href: "https://www.facebook.com/share/1AQ9Fvq7U2/?mibextid=wwXIfr",
    },
  ],
  navigation: [
    { label: "الرئيسية", href: "/" },
    { label: "الأكواب الكرتونية", href: "/paper" },
    { label: "الأكواب البلاستيكية", href: "/plastic" },
    { label: "عبوات بلاستيك متنوعة", href: "/plastic-cope" },
    { label: "مستلزمات التغليف", href: "/extras" },
    { label: "من نحن", href: "/about" },
    { label: "تواصل معنا", href: "/contact" },
  ],
};

export function whatsappLink(text = "", number = site.whatsapp) {
  const base = `https://wa.me/${number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function whatsappLinks(text = "") {
  return site.whatsapps.map((contact) => ({
    ...contact,
    href: whatsappLink(text, contact.number),
  }));
}

export function requestLink(title, details = "") {
  return whatsappLink(`طلب: ${title}${details ? ` | ${details}` : ""}`);
}
