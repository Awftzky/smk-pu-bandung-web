"use client";

import { useRef, useState } from "react";
import type { Facility } from "../lib/content";
import { LoadingImage } from "./LoadingImage";
import { Empty } from "./ui/empty";

export function FacilityExplorer({ facilities }: { facilities: Facility[] }) {
  const [filter, setFilter] = useState("Semua");
  const allButtonRef = useRef<HTMLButtonElement>(null);
  const filters = ["Semua", "DPIB", "GEO", "TITL", "TKRO", "TPM", "TJKT"];
  const visible = facilities.filter(
    (item) =>
      filter === "Semua" ||
      item.servedPrograms.includes(filter) ||
      item.servedPrograms.includes("Semua"),
  );

  if (facilities.length === 0) {
    return (
      <Empty
        heading="h3"
        title="Belum ada fasilitas"
        description="Informasi ruang praktik akan ditampilkan di sini saat tersedia."
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            ref={item === "Semua" ? allButtonRef : undefined}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`rounded-full border px-4 py-2 text-xs font-extrabold ${filter === item ? "border-brand-text bg-brand text-on-brand" : "border-slate-300 bg-white text-slate-700"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visible.length
          ? `${visible.length} fasilitas ditemukan.`
          : "Tidak ada fasilitas untuk program ini."}
      </p>
      <div className="mt-8 grid min-h-56 sm:min-h-64">
        {visible.length ? (
          <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-2">
            {visible.map((facility) => (
              <article key={facility.id} className="bg-white">
                <div className="relative aspect-[16/10] bg-slate-200">
                  <LoadingImage
                    src={facility.image?.url}
                    alt={facility.image?.alt ?? facility.name}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 sm:p-9">
                  <div className="flex flex-wrap gap-2">
                    {facility.servedPrograms?.map((program) => (
                      <span
                        key={program}
                        className="bg-orange-50 px-2.5 py-1 text-[10px] font-extrabold text-brand-text"
                      >
                        {program}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-5 text-3xl font-extrabold tracking-[-.04em]">
                    {facility.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {facility.description}
                  </p>
                  <p className="mt-5 border-t border-slate-200 pt-5 text-sm font-semibold leading-6 text-slate-800">
                    {facility.learningFunction}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <Empty
            heading="h3"
            title="Tidak ada fasilitas untuk program ini"
            description="Pilih program lain atau tampilkan semua fasilitas."
          >
            <button
              type="button"
              className="min-h-11 px-3 text-sm font-bold text-brand-text underline"
              onClick={() => {
                setFilter("Semua");
                allButtonRef.current?.focus();
              }}
            >
              Tampilkan semua fasilitas
            </button>
          </Empty>
        )}
      </div>
    </div>
  );
}
