import Hero from "./components/Hero";
import CategoryCard from "./components/CategoryCard";
import SectionHeading from "./components/SectionHeading";
import PriceTable from "./components/PriceTable";
import CTA from "./components/CTA";
import { catalog, generalNotes } from "./data/catalog";
import Link from "next/link";
import { site } from "../app/siteConfig"; // عدّل المسار حسب مكان
const features = [
  {
    title: "جودة طباعة عالية",
    text: "طباعة واضحة وألوان ثابتة تحافظ على شكل علامتك التجارية في كل كوب.",
  },
  {
    title: "خامات مختارة",
    text: "نضمن أعلى جودة في الطباعة والخامات المستخدمة لضمان رضاء عملائكم.",
  },
  {
    title: "مقاسات متنوعة",
    text: "من 4 إلى 16 أونصة، وبولات آيس كريم وشوربة وفشار، وأغطية بعدة مقاسات.",
  },
  {
    title: "طلب سريع",
    text: "اختر منتجك واضغط اطلب، وسيتحول طلبك مباشرة إلى واتساب الأدمن.",
  },
];

const steps = [
  ["1", "تصفح الأسعار", "اختر القسم والمنتج المناسب من قائمة الأسعار المحدثة."],
  ["2", "أرسل التفاصيل", "اضغط زر اطلب أو اكتب تفاصيل الكمية والمقاس عبر واتساب."],
  ["3", "استلم طلبك", "نؤكد الطلب ونجهزه بأسرع وقت وبأعلى جودة."],
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="لماذا أبو حمزة"
          title="تغليف يليق بعلامتك التجارية"
          description="من الفكرة حتى الكوب بين يدي عميلك، نوفّر لك خامة جيدة وطباعة دقيقة وسعراً واضحاً."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#c9a227]/20 text-lg font-black text-[#8a6f1d]">
                ✦
              </div>
              <h3 className="text-lg font-extrabold text-[#12352d]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#6c7c72]">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section> */}

<section className="w-full px-4 py-10 sm:px-8">
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
    {site.navigation.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className="group flex items-center justify-between rounded-2xl border border-black/5 bg-[#12352df2] p-4 shadow-sm transition hover:-translate-y-1 hover:border-[#c9a227]/60 hover:bg-[#12352d] sm:p-6 hover:shadow-lg"
      >
        <span className="text-base font-extrabold  transition-colors text-white sm:text-lg">
          {item.label}
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg  text-sm font-black text-[#8a6f1d] transition-colors bg-[#c9a327e1] group-hover:text-[#12352d] sm:h-10 sm:w-10">
          ←
        </span>
      </Link>
    ))}
  </div>
</section>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="اقسمنا المنتجات"
            title="كل ما تحتاجه في مكان واحد"
            description="ثلاثة أقسام واضحة تضم كل منتجاتنا وأسعارها لعام 2027."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {Object.values(catalog).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="عينة من الأسعار"
          title="أكواب ورقية"
          description="أسعار الكرتونة و10 كراتين و25 كرتونة بالجنيه المصري. كل الأقسام والأسعار الكاملة متاحة داخل صفحات المنتجات."
          link={{ href: "/paper", label: "عرض كل الأسعار" }}
        />
        <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
          <PriceTable
            rows={catalog.paper.groups[0].tables[0].rows.slice(0, 6)}
            columns={catalog.paper.groups[0].tables[0].columns}
            kind="paper"
            title={catalog.paper.groups[0].title}
          />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="مهم"
            title="ملاحظات الطباعة والطلب"
            description="كل التفاصيل التي تهمك قبل إرسال الطلب."
          />
          <ul className="grid gap-3 rounded-2xl border border-black/5 bg-[#f7f4ec] p-6 sm:grid-cols-2 sm:p-8">
            {generalNotes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-3 text-sm leading-7 text-[#6c7c72]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a227]" />
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="سهل وسريع"
            title="كيف تطلب؟"
            description="ثلاث خطوات بسيطة تفصلك عن طلبك، بدون نماذج طويلة أو انتظار."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <div
                key={number}
                className="relative rounded-2xl bg-[#f7f4ec] p-7"
              >
                <span className="absolute -top-4 right-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#c9a227] text-lg font-black text-white">
                  {number}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-[#12352d]">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-[#6c7c72]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
