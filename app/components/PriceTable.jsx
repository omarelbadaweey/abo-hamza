import { FaWhatsapp } from "react-icons/fa";
import { requestLink } from "../siteConfig";

const columnsByKind = {
  paper: [
    ["size", "المقاس"],
    ["price", "سعر الكرتونة"],
    ["note", "الملاحظات"],
    ["grams", "الجرام"],
  ],
  plastic: [
    ["size", "المقاس"],
    ["price", "سعر الكرتونة"],
    ["note", "الملاحظات"],
  ],
};

export default function PriceTable({ rows, kind, title, columns }) {
  const fields = columns ?? columnsByKind[kind] ?? columnsByKind.plastic;

  return (
    <div className="overflow-x-auto">
      <table className="price-table w-full border-collapse text-right text-sm">
        <thead className="hidden md:table-header-group">
          <tr className="bg-[#12352d] text-white">
            <th className="px-4 py-3 font-bold">#</th>
            {fields.map(([key, label]) => (
              <th key={key} className="px-4 py-3 font-bold">
                {label}
              </th>
            ))}
            <th className="px-4 py-3 font-bold">الطلب</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-b border-black/5 even:bg-[#f7f4ec] md:hover:bg-[#e8d9b0]/30"
            >
              <td data-label="رقم" className="px-4 py-3 text-[#8b978f]">
                {index + 1}
              </td>
              {fields.map(([key, label]) => (
                <td
                  key={key}
                  data-label={label}
                  className="px-4 py-3 font-semibold text-[#2c3d35]"
                >
                  {row[key] || "—"}
                </td>
              ))}
              <td data-label="الطلب" className="px-4 py-3">
                <a
                  href={requestLink(
                    title,
                    [
                      row.size,
                      ...Object.entries(row)
                        .filter(([key, value]) => key !== "size" && value)
                        .map(([, value]) => value),
                    ]
                      .filter(Boolean)
                      .join(" | "),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f7a53]/10 px-3 py-2 text-xs font-bold text-[#1f7a53] transition hover:bg-[#1f7a53] hover:text-white"
                >
                  <FaWhatsapp aria-hidden="true" />
                  اطلب
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
