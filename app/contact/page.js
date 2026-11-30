import { FaClock, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import RequestForm from "../components/RequestForm";
import SectionHeading from "../components/SectionHeading";
import { site, whatsappLinks } from "../siteConfig";

export const metadata = {
  title: "تواصل معنا واطلب عبر واتساب",
  description:
    "أرسل طلبك أو استفسارك عن أسعار أكواب الكرتون والبلاستيك إلى أبو حمزة عبر واتساب. الرد سريع والأسعار واضحة.",
};

export default function ContactPage() {
  const contacts = [
    ...whatsappLinks(`مرحباً ${site.contactName}، أود تقديم طلب.`).map(
      (contact, index) => ({
        icon: FaWhatsapp,
        label: `واتساب ${index + 1}`,
        value: contact.display,
        href: contact.href,
        dir: "ltr",
      }),
    ),
    ...site.phones.map((phone, index) => ({
      icon: FaPhoneAlt,
      label: `الهاتف ${index + 1}`,
      value: phone.display,
      href: `tel:${phone.number}`,
      dir: "ltr",
    })),
    {
      icon: FaMapMarkerAlt,
      label: "العنوان",
      value: site.address,
      dir: "rtl",
    },
    {
      icon: FaClock,
      label: "الرد",
      value: "خلال ساعات العمل",
      dir: "rtl",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <SectionHeading
        eyebrow="التواصل والطلبات"
        title="أرسل طلبك وسيتحول مباشرة لواتساب الأدمن"
        description="املأ البيانات التالية أو اضغط أي زر اطلب داخل صفحات الأسعار، وسيتم فتح المحادثة مع تفاصيل طلبك جاهزة."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <RequestForm />
        </div>

        <aside className="space-y-4">
          {contacts.map((contact) => {
            const Icon = contact.icon;
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c9a227]/15 text-[#8a6f1d]">
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-[#8b978f]">
                    {contact.label}
                  </span>
                  <span dir={contact.dir} className="block font-extrabold text-[#12352d]">
                    {contact.value}
                  </span>
                </span>
              </>
            );
            const classes =
              "flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm";
            return contact.href ? (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`${classes} transition hover:border-[#c9a227]`}
              >
                {content}
              </a>
            ) : (
              <div key={contact.label} className={classes}>
                {content}
              </div>
            );
          })}
        </aside>
      </div>
    </main>
  );
}
