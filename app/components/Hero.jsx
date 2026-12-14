import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { site, whatsappLink } from "../siteConfig";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#12352d]">
      <img
        src="/logo-white.png"
        alt="منتجات التغليف والطباعة"
        className="absolute inset-0 h-full w-full object-contain opacity-10"
        fetchPriority="high"
        width={900}
        height={900}
      />
      <div className="absolute inset-0 bg-gradient-to-l from-[#12352d] via-[#12352d]/90 to-[#12352d]/60" />

      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-6 flex items-center gap-3">
          <span className="logo-badge logo-ring flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#c9a227]/70 bg-white/10 p-2 backdrop-blur">
            <img
              src="/logo-white.png"
              alt={`شعار ${site.name}`}
              className="logo-float h-full w-full object-contain"
              width={56}
              height={56}
            />
          </span>
          <span className="rounded-full border border-[#c9a227]/50 bg-[#c9a227]/10 px-4 py-2 text-sm font-bold text-[#e8d9b0]">
            قائمة أسعار المنتجات - {site.year}
          </span>
        </div>
        <h1 className="max-w-3xl text-4xl font-black leading-[1.3] text-white sm:text-5xl lg:text-6xl">
         شركة ابو حمزه بلاست
          <span className="block text-[#e8d9b0] text-2xl"> لتصنيع وطباعة الاكواب الورقيه والبلاستيكيه وجميع مواد التعبئة والتغليف</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-9 text-white/75">
          {site.tagline}. أكواب ورقية وبلاستيكية، بولات، كانزات، أغطية،
          ومستلزمات تغليف بأسعار الجملة مع إمكانية الطباعة المخصصة.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappLink("مرحباً، أود معرفة الأسعار وعمل طلب.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-7 py-4 text-center font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#1fae55]"
          >
            <FaWhatsapp aria-hidden="true" className="text-xl" />
            اطلب عبر واتساب
          </a>
          <Link
            href="/paper"
            className="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-4 text-center font-bold text-white transition hover:border-[#e8d9b0] hover:bg-white/10"
          >
            تصفح الأسعار
          </Link>
        </div>

        <div className="mt-14 grid max-w-2xl grid-cols-3 gap-3 border-t border-white/15 pt-7 text-center">
          {[
            ["+50", "منتج ومن مقاس"],
            ["جودة", "طباعة وخامات"],
            ["جملة", "متوفر  مواد التعبئه والتغليف بسعر الجمله"],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-xl font-extrabold text-[#e8d9b0] sm:text-2xl">
                {value}
              </div>
              <div className="mt-1 text-xs text-white/60 sm:text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
