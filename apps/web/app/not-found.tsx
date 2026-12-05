import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-shell py-16 text-center sm:py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Halaman ini mungkin sudah dipindahkan atau alamatnya salah.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-sm bg-brand px-4 text-sm font-bold text-on-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-text"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}
