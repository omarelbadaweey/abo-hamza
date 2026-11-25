"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { allGroups } from "../data/catalog";
import { whatsappLink } from "../siteConfig";

export default function RequestForm() {
  const [form, setForm] = useState({ name: "", phone: "", product: "", details: "" });

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    const text = [
      "مرحباً، أود تقديم طلب:",
      `الاسم: ${form.name || "غير محدد"}`,
      `رقم الهاتف: ${form.phone || "غير محدد"}`,
      `المنتج: ${form.product || "غير محدد"}`,
      form.details ? `التفاصيل: ${form.details}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[#12352d] outline-none transition placeholder:text-[#9aa79f] focus:border-[#1f7a53] focus:ring-2 focus:ring-[#1f7a53]/15";

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-[#12352d]">الاسم</span>
        <input
          type="text"
          value={form.name}
          onChange={update("name")}
          placeholder="اكتب اسمك"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-[#12352d]">
          رقم الهاتف
        </span>
        <input
          type="tel"
          value={form.phone}
          onChange={update("phone")}
          placeholder="01xxxxxxxxx"
          className={inputClass}
        />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-sm font-bold text-[#12352d]">المنتج</span>
        <select
          value={form.product}
          onChange={update("product")}
          className={inputClass}
        >
          <option value="">اختر المنتج</option>
          {allGroups.map((group) => (
            <option key={group.id} value={group.title}>
              {group.title}
            </option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-sm font-bold text-[#12352d]">
          تفاصيل الطلب
        </span>
        <textarea
          value={form.details}
          onChange={update("details")}
          rows={4}
          placeholder="الكمية، المقاس، اللون، أو أي استفسار"
          className={`${inputClass} resize-y`}
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-6 py-4 font-bold text-white transition hover:bg-[#1fae55] sm:col-span-2"
      >
        <FaWhatsapp aria-hidden="true" className="text-lg" />
        إرسال الطلب عبر واتساب
      </button>
    </form>
  );
}
