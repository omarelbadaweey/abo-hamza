"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes, FaWhatsapp } from "react-icons/fa";
import { site, whatsappLink } from "../siteConfig";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f7f4ec]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="logo-link group flex items-center gap-3"
          aria-label={`${site.name} - ${site.nameEn}`}
        >
          <span className="logo-badge logo-ring flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#c9a227]/70 bg-[#12352d] p-2 sm:h-14 sm:w-14">
            <img
              src="/logo-white.png"
              alt={`شعار ${site.name}`}
              className="logo-float h-full w-full object-contain"
              width={56}
              height={56}
              fetchPriority="high"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold text-[#12352d] sm:text-xl">
              {site.name}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8a6f1d] sm:text-[11px]">
              {site.nameEn}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="القائمة الرئيسية">
          {site.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                pathname === item.href
                  ? "bg-[#12352d] text-white"
                  : "text-[#3c5148] hover:bg-black/5 hover:text-[#12352d]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(`استفسار عن منتجات ${site.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-[#1f7a53] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#186342] sm:flex"
          >
            <FaWhatsapp aria-hidden="true" className="text-lg" />
            اطلب الآن
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white text-xl text-[#12352d] lg:hidden"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <nav
        className={`absolute inset-x-0 top-full origin-top border-b border-black/5 bg-[#f7f4ec] px-5 pb-5 shadow-xl transition-all duration-200 lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
        aria-label="قائمة الهاتف"
      >
        <div className="flex flex-col pt-2">
          {site.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-4 py-3 text-sm font-bold ${
                pathname === item.href
                  ? "bg-[#12352d] text-white"
                  : "text-[#3c5148] hover:bg-black/5"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink(`استفسار عن منتجات ${site.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#1f7a53] px-4 py-3 text-sm font-bold text-white"
          >
            <FaWhatsapp aria-hidden="true" />
            اطلب عبر واتساب
          </a>
        </div>
      </nav>
    </header>
  );
}
