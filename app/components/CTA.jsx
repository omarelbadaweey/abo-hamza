import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "../siteConfig";

export default function CTA() {
  return (
    <section className="bg-[#12352d] py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <h2 className="text-3xl font-black text-white sm:text-4xl">
          تحتاج طلباً مخصصاً أو استفساراً عن الأسعار؟
        </h2>
        <p className="max-w-2xl leading-8 text-white/70">
          أرسل لنا تفاصيل منتجك أو الكمية المطلوبة وسنرد عليك فوراً عبر واتساب مع
          أفضل عرض وأسرع موعد تسليم.
        </p>
        <a
          href={whatsappLink("استفسار عن طلب مخصص")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#1fae55]"
        >
          <FaWhatsapp aria-hidden="true" className="text-xl" />
          تواصل مع الأدمن الآن
        </a>
      </div>
    </section>
  );
}
