"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { NewsSummary } from "../lib/content";
import { LoadingImage } from "./LoadingImage";
import { Empty } from "./ui/empty";
import { RadioGroup } from "./ui/radio-group";
import { SearchField } from "./ui/search-field";

export function NewsExplorer({ articles }: { articles: NewsSummary[] }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const departments = new Set(
    articles.map((item) => item.department).filter(Boolean),
  );
  const departmentOptions = [
    { value: "", label: "Semua" },
    ...Array.from(departments, (name) => ({ value: name, label: name })),
  ];
  const searchTerm = query.trim().toLowerCase();
  const visible = articles.filter(
    (item) =>
      (!department || item.department === department) &&
      `${item.title} ${item.excerpt}`.toLowerCase().includes(searchTerm),
  );

  if (articles.length === 0) {
    return (
      <Empty
        title="Belum ada berita"
        description="Berita sekolah akan muncul di sini setelah diterbitkan."
      />
    );
  }

  return (
    <div>
      <div className="grid gap-5 border-b border-slate-300 pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-8">
        <SearchField
          label="Cari berita"
          placeholder="Cari berdasarkan judul atau isi ringkas…"
          value={query}
          onValueChange={setQuery}
          inputRef={searchRef}
        />
        <RadioGroup
          label="Filter departemen"
          options={departmentOptions}
          value={department}
          onValueChange={setDepartment}
        />
      </div>
      <p role="status" className="sr-only">
        {visible.length
          ? `${visible.length} berita ditemukan.`
          : "Tidak ada berita yang cocok."}
      </p>
      <div className="mt-8 grid min-h-56 sm:min-h-64">
        {visible.length ? (
          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((article) => (
              <article key={article.id} className="group">
                <Link href={`/berita/${article.slug}`}>
                  <div className="relative aspect-video overflow-hidden bg-slate-200">
                    <LoadingImage
                      src={article.image?.url}
                      alt={article.image?.alt ?? article.title}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                    />
                  </div>
                  <p className="mt-5 text-xs font-extrabold uppercase tracking-[.12em] text-brand-text">
                    {article.category} · {article.department}
                  </p>
                  <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-.035em] group-hover:text-brand-text">
                    {article.title}
                  </h2>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                    {article.excerpt}
                  </p>
                  <time
                    dateTime={article.publishedAt}
                    className="mt-5 block text-xs font-bold text-slate-500"
                  >
                    {new Intl.DateTimeFormat("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    }).format(new Date(article.publishedAt))}
                  </time>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <Empty
            title="Tidak ada berita yang cocok"
            description="Coba kata kunci lain atau tampilkan semua berita."
          >
            <button
              type="button"
              className="min-h-11 px-3 text-sm font-bold text-brand-text underline"
              onClick={() => {
                setQuery("");
                setDepartment("");
                searchRef.current?.focus();
              }}
            >
              Reset pencarian dan filter
            </button>
          </Empty>
        )}
      </div>
    </div>
  );
}
