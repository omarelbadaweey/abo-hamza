import Link from "next/link";

export default function SectionHeading({ eyebrow, title, description, link }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="mb-3 inline-block rounded-full bg-[#c9a227]/15 px-3 py-1 text-xs font-extrabold tracking-wide text-[#8a6f1d]">
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl font-black leading-tight text-[#12352d] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 leading-8 text-[#6c7c72]">{description}</p>
        )}
      </div>
      {link && (
        <Link
          href={link.href}
          className="rounded-xl border border-[#12352d]/15 px-5 py-3 text-sm font-bold text-[#12352d] transition hover:bg-[#12352d] hover:text-white"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
