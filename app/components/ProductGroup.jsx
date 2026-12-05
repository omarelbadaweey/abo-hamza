import { FaRegStickyNote, FaWhatsapp } from "react-icons/fa";
import { requestLink } from "../siteConfig";
import PriceTable from "./PriceTable";

export default function ProductGroup({ group }) {
  return (
    <article
      id={group.id}
      className="scroll-mt-24 rounded-2xl border border-black/5 bg-white p-3 shadow-sm md:overflow-hidden md:p-0"
    >
      <div className="grid gap-3 md:grid-cols-[260px_1fr] md:gap-0">
        <div className="relative min-h-52 overflow-hidden rounded-xl border border-[#12352d]/10 bg-[#e8d9b0]/30 md:min-h-full md:rounded-none md:border-0">
          <img
            src={group.image}
            alt={group.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            width={900}
            height={900}
          />
        </div>

        <div className="rounded-xl border border-[#12352d]/10 p-4 sm:p-6 md:rounded-none md:border-0 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-extrabold text-[#12352d] sm:text-2xl">
                {group.title}
              </h3>
              <p className="mt-2 max-w-xl leading-7 text-[#6c7c72]">
                {group.description}
              </p>
            </div>
            <a
              href={requestLink(group.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1f7a53]/20 bg-[#1f7a53]/5 px-4 py-2 text-sm font-bold text-[#1f7a53] transition hover:bg-[#1f7a53] hover:text-white"
            >
              <FaWhatsapp aria-hidden="true" />
              استفسار
            </a>
          </div>

          {group.kind === "facts" ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-black/5 bg-[#f7f4ec] p-4"
                >
                  <div className="text-sm font-semibold text-[#6c7c72]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-[#12352d]">
                    {item.value}
                  </div>
                  {item.meta && (
                    <div className="mt-2 w-fit rounded-md bg-[#e8d9b0]/60 px-2 py-1 text-xs font-bold text-[#6b5a24]">
                      {item.meta}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {group.tables.map((table, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl md:border md:border-black/5"
                >
                  <PriceTable
                    rows={table.rows}
                    kind={group.kind}
                    title={group.title}
                    columns={table.columns}
                  />
                </div>
              ))}
            </div>
          )}

          {group.notes.length > 0 && (
            <div className="mt-6 space-y-2 rounded-xl bg-[#c9a227]/10 p-4">
              {group.notes.map((note) => (
                <p
                  key={note}
                  className="flex items-start gap-2 text-sm font-semibold leading-6 text-[#6b5a24]"
                >
                  <FaRegStickyNote aria-hidden="true" className="mt-1 shrink-0" />
                  {note}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
