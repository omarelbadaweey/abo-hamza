import CTA from "./CTA";
import ProductGroup from "./ProductGroup";
import SectionHeading from "./SectionHeading";
import { site } from "../siteConfig";

export default function CategoryPage({ category }) {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#12352d] py-16">
        <img
          src={category.image}
          alt={category.title}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
          width={900}
          height={900}
        />
        <div className="absolute inset-0 bg-[#12352d]/70" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="logo-badge logo-ring flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#c9a227]/70 bg-white/10 p-2 backdrop-blur">
              <img
                src="/logo-white.png"
                alt={`شعار ${site.name}`}
                className="logo-float h-full w-full object-contain"
                width={48}
                height={48}
              />
            </span>
            <span className="inline-block rounded-full border border-[#c9a227]/50 px-4 py-1.5 text-xs font-bold text-[#e8d9b0]">
              قائمة الأسعار {site.year}
            </span>
          </div>
          <h1 className="mt-5 text-3xl font-black text-white sm:text-5xl">
            {category.title}
          </h1>
          <p className="mt-4 max-w-2xl leading-8 text-white/70">
            {category.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-10 flex flex-wrap gap-2">
          {category.groups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-full border border-[#12352d]/10 bg-white px-4 py-2 text-xs font-bold text-[#3c5148] transition hover:border-[#c9a227] hover:bg-[#c9a227]/10 sm:text-sm"
            >
              {group.title}
            </a>
          ))}
        </div>

        <SectionHeading
          eyebrow="القسم"
          title="المنتجات والأسعار"
          description="اضغط «اطلب» بجانب أي منتج ليتم تحويل طلبك مباشرة إلى واتساب الأدمن مع تفاصيل المنتج."
        />

        <div className="space-y-8">
          {category.groups.map((group) => (
            <ProductGroup key={group.id} group={group} />
          ))}
        </div>
      </section>

      <CTA />
    </main>
  );
}
