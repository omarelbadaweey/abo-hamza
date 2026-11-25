import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function CategoryCard({ category }) {
  return (
    <Link
      href={`/${category.id}`}
      className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-56 overflow-hidden bg-[#e8d9b0]/30">
        <img
          src={category.image}
          alt={category.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          width={900}
          height={900}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12352d]/70 to-transparent" />
        <span className="absolute bottom-4 right-4 rounded-lg bg-white/90 px-3 py-1 text-xs font-bold text-[#12352d]">
          {category.groups.length} أقسام
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-extrabold text-[#12352d]">{category.title}</h3>
        <p className="mt-2 text-sm leading-7 text-[#6c7c72]">
          {category.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#1f7a53]">
          عرض الأسعار
          <FaArrowLeft aria-hidden="true" className="transition group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
