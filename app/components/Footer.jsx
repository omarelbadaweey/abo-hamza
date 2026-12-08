"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaArrowUp,
  FaFacebookF,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { site, whatsappLink, whatsappLinks } from "../siteConfig";

const socialIcons = {
  facebook: FaFacebookF,
  whatsapp: FaWhatsapp,
};

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const socials = [
    ...site.social,
    {
      name: "واتساب",
      icon: "whatsapp",
      href: whatsappLink(`استفسار عن منتجات ${site.name}`),
    },
  ];

  return (
    <footer className="relative bg-[#12352d] text-white">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="العودة للأعلى"
          className="fixed bottom-6 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#c9a227] bg-[#f7f4ec] text-xl text-[#12352d] shadow-lg transition hover:scale-110 sm:right-8"
        >
          <FaArrowUp aria-hidden="true" />
        </button>
      )}

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <span className="logo-badge logo-ring flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#c9a227]/70 bg-white/10 p-2">
                <img
                  src="/logo-white.png"
                  alt={`شعار ${site.name}`}
                  className="logo-float h-full w-full object-contain"
                  width={56}
                  height={56}
                />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold">{site.name}</h2>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8d9b0]/80">
                  {site.nameEn}
                </p>
              </div>
            </div>
            <p className="max-w-lg leading-8 text-white/75">
              متخصصون في تصنيع وطباعة الأكواب الكرتونية والبلاستيكية ومستلزمات
              التغليف. نضمن أعلى جودة في الطباعة والخامات المستخدمة لضمان رضاء
              عملائنا.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-lg transition hover:border-[#c9a227] hover:bg-[#c9a227] hover:text-[#12352d]"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-extrabold text-[#e8d9b0]">روابط سريعة</h3>
            <ul className="space-y-3">
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 transition hover:text-[#e8d9b0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-extrabold text-[#e8d9b0]">تواصل معنا</h3>
            <ul className="space-y-5 text-white/75">
              <li className="flex items-start gap-3">
                <FaPhoneAlt aria-hidden="true" className="mt-1 text-[#c9a227]" />
                <span className="flex flex-col gap-1" dir="ltr">
                  {site.phones.map((phone) => (
                    <a
                      key={phone.number}
                      href={`tel:${phone.number}`}
                      className="hover:text-[#e8d9b0]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaWhatsapp aria-hidden="true" className="mt-1 text-[#c9a227]" />
                <span className="flex flex-col gap-1" dir="ltr">
                  {whatsappLinks(`استفسار عن منتجات ${site.name}`).map((contact) => (
                    <a
                      key={contact.number}
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#e8d9b0]"
                    >
                      {contact.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt aria-hidden="true" className="mt-1 text-[#c9a227]" />
                <span>{site.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-[#c9a227]/30 bg-[#c9a227]/10 px-6 py-8 text-center sm:flex-row sm:justify-center sm:text-right">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c9a227]/20 text-xl text-[#e8d9b0]">
            <FaMapMarkerAlt aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#e8d9b0]">العنوان</h3>
            <p className="mt-1 text-lg font-extrabold text-white">{site.address}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/60">
        <p>
          © {site.year} {site.name}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
