import { PageIntro } from "../../components/PageIntro";

const sections = [
  {
    id: "pkl",
    index: "01",
    title: "PKL",
    subtitle: "Praktik Kerja Lapangan",
    body: "Alur terstruktur dari persiapan, penempatan, pembimbingan, dokumentasi, hingga evaluasi bersama mitra.",
    items: [
      "Panduan dan dokumen PKL",
      "Informasi penempatan publik",
      "Dokumentasi kegiatan",
      "Kuesioner evaluasi",
    ],
  },
  {
    id: "kerjasama",
    index: "02",
    title: "Kerja Sama Industri",
    subtitle: "Kolaborasi yang berkelanjutan",
    body: "Kemitraan tidak berhenti pada seremoni. Setiap kolaborasi diarahkan pada pengalaman belajar yang terukur.",
    items: [
      "Sinkronisasi kurikulum",
      "Guru tamu dan joint training",
      "Sertifikasi kompetensi",
      "Ringkasan MoU publik",
    ],
  },
  {
    id: "bkk",
    index: "03",
    title: "BKK",
    subtitle: "Bursa Kerja Khusus",
    body: "Kanal resmi informasi karier yang menghubungkan kesiapan lulusan dengan peluang kerja yang terverifikasi.",
    items: [
      "Lowongan aktif",
      "Konseling karier",
      "Kanal kontak resmi",
      "Talent Pipeline Teknisi Handphone",
    ],
  },
  {
    id: "tracer",
    index: "04",
    title: "Tracer Study & Alumni",
    subtitle: "Membaca perjalanan lulusan",
    body: "Data agregat lulusan membantu sekolah mengevaluasi relevansi pembelajaran tanpa menampilkan respons pribadi.",
    items: [
      "Survei lulusan",
      "Ringkasan outcome agregat",
      "Tautan formulir resmi",
      "Kanal alumni",
    ],
  },
];

export default function IndustryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Hubungan industri"
        title="Sekolah dan industri, satu ekosistem belajar."
        description="Kemitraan dirancang untuk menguatkan transisi dari pembelajaran ke pengalaman kerja, karier, dan pengembangan lulusan."
      />
      {sections.length > 0 ? (
        <nav
          className="sticky top-20 z-30 overflow-x-auto border-b border-slate-200 bg-white"
          aria-label="Bagian hubungan industri"
        >
          <div className="section-shell flex min-w-max">
            {sections.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border-r border-slate-200 px-5 py-4 text-xs font-extrabold hover:text-brand-text"
              >
                {item.index} · {item.title}
              </a>
            ))}
          </div>
        </nav>
      ) : (
        <div className="section-shell py-12 sm:py-16">
          <p className="text-slate-600">
            Informasi hubungan industri sedang disiapkan.
          </p>
        </div>
      )}
      {sections.map((section, sectionIndex) => (
        <section
          key={section.id}
          id={section.id}
          className={
            sectionIndex % 2 ? "bg-slate-50 scroll-mt-36" : "scroll-mt-36"
          }
        >
          <div className="section-shell grid gap-10 py-16 lg:grid-cols-[.7fr_1.3fr] lg:py-24">
            <div>
              <p className="eyebrow">{section.index}</p>
              <h2 className="mt-5 text-5xl font-extrabold tracking-[-.05em]">
                {section.title}
              </h2>
              <p className="mt-3 text-sm font-bold text-slate-500">
                {section.subtitle}
              </p>
            </div>
            <div>
              <p className="text-xl leading-9 text-slate-600">{section.body}</p>
              <p className="mt-8 text-sm text-slate-600">
                Tautan untuk sumber daya berikut belum tersedia.
              </p>
              <ul
                role="list"
                className="mt-3 grid gap-px bg-slate-200 sm:grid-cols-2"
              >
                {section.items.map((item) => (
                  <li key={item} className="bg-white p-5 text-sm font-semibold">
                    {item}
                  </li>
                ))}
              </ul>
              {section.id === "tracer" && (
                <p className="mt-8 border-l-2 border-brand bg-white p-4 text-sm leading-6 text-slate-700">
                  Ringkasan hasil Tracer Study belum tersedia.
                </p>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
