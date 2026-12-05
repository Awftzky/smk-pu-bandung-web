"use client";

import Link from "next/link";

export default function RouteError({ reset }: { reset: () => void }) {
  return (
    <section className="section-shell py-16 sm:py-24">
      <div className="mx-auto max-w-xl rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <div role="alert">
          <h1 className="text-2xl font-extrabold text-slate-950">
            Halaman gagal dimuat
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Coba muat kembali halaman ini atau buka Beranda.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="min-h-11 rounded-sm bg-brand px-4 text-sm font-bold text-on-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-text"
          >
            Coba lagi
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-bold text-brand-text underline"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
