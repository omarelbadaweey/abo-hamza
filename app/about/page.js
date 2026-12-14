import CTA from "../components/CTA";
import SectionHeading from "../components/SectionHeading";
import { site } from "../siteConfig";

export const metadata = {
  title: "من نحن",
  description:
    "تعرّف على أبو حمزة: التزام بالجودة في الطباعة والخامات، وأسعار واضحة لكل منتجات التغليف.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#12352d] py-20">
        <img
          src="/logo-white.png"
          alt="ورشة طباعة وتغليف"
          className="absolute inset-0 h-full w-full object-contain opacity-10"
          width={900}
          height={900}
        />
        <div className="absolute inset-0 bg-[#12352d]/70" />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="mb-6 flex justify-center">
            <span className="logo-badge logo-ring flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#c9a227]/70 bg-white/10 p-2.5 backdrop-blur">
              <img
                src="/logo-white.png"
                alt={`شعار ${site.name}`}
                className="logo-float h-full w-full object-contain"
                width={64}
                height={64}
              />
            </span>
          </div>
          <span className="inline-block rounded-full border border-[#c9a227]/50 px-4 py-1.5 text-xs font-bold text-[#e8d9b0]">
            شكراً لثقتكم بنا
          </span>
          <h1 className="mt-6 text-4xl font-black text-white sm:text-5xl">
         شركة ابو حمزه بلاست
          </h1>
          <p className="mt-6 text-lg leading-9 text-white/75">لتصنيع وطباعة الاكواب الورقيه والبلاستيكيه وجميع مواد التعبئة والتغليف</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="قيمنا"
          title="التزام واضح في كل طلب"
          description="نحرص على أن تكون التجربة بسيطة: سعر معلوم، خامة جيدة، وطلب يصلك بسرعة."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["جودة الطباعة", "طباعة دقيقة بألوان واضحة تعكس هوية علامتك التجارية."],
            ["خامات موثوقة", "نختار الخامات بعناية لنضمن مظهراً ومتانة مناسبين للاستخدام اليومي."],
            ["أسعار شفافة", `قائمة أسعار محدثة لعام ${site.year} بدون رسوم مخفية، مع توضيح أقل الكمية وتكلفة التجهيز.`],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-black/5 bg-white p-7 shadow-sm"
            >
              <h3 className="text-xl font-extrabold text-[#12352d]">{title}</h3>
              <p className="mt-3 leading-8 text-[#6c7c72]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 sm:flex-row sm:px-8">
          <img
            src="/images/paper-plain.webp"
            alt="أكواب كرتون"
            loading="lazy"
            className="h-64 w-full rounded-2xl object-cover sm:w-96"
            width={900}
            height={900}
          />
          <div>
            <h2 className="text-3xl font-black text-[#12352d] sm:text-4xl">
              نستقبل طلباتك بكل سهولة
            </h2>
            <p className="mt-4 leading-8 text-[#6c7c72]">
              فريق {site.name} بقيادة {site.contactName} جاهز لاستقبال استفساراتك
              وطلباتك على مدار اليوم عبر واتساب. مقرنا في {site.address}.
            </p>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
