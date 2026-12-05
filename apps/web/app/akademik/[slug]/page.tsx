import { LoadingImage } from "../../../components/LoadingImage";
import { notFound } from "next/navigation";
import { academicPrograms } from "../../../lib/content";

export function generateStaticParams() {
  return academicPrograms.map(({ slug }) => ({ slug }));
}

export default async function ProgramDetailPage({
  params,
}: PageProps<"/akademik/[slug]">) {
  const { slug } = await params;
  const program = academicPrograms.find((item) => item.slug === slug);
  if (!program) notFound();
  const image = program.image;
  const sections = [
    ["Tujuan pembelajaran", program.learningGoals],
    ["Kompetensi inti", program.competencies],
    ["Mata pelajaran vokasi", program.subjects],
    ["Sertifikasi industri", program.certifications],
    ["Karier & pendidikan lanjut", program.pathways],
  ] as const;
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div
          className={`grid min-h-[600px] grid-cols-1 ${image ? "lg:grid-cols-2" : ""}`}
        >
          <div className="flex min-w-0 flex-col justify-center px-5 py-16 sm:px-8 lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:pr-16">
            <p className="eyebrow text-brand-on-dark">
              {program.acronym} · Program Keahlian
            </p>
            <h1 className="mt-6 text-4xl leading-tight font-extrabold wrap-anywhere tracking-[-.06em] sm:text-[clamp(3.2rem,6vw,7rem)] sm:leading-[.9]">
              {program.name}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
              {program.summary}
            </p>
          </div>
          {image && (
            <div className="relative min-h-[400px]">
              <LoadingImage
                src={image.url}
                alt={image.alt}
                preload
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>
      <section className="section-shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Profil program</p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-[-.045em]">
              Keahlian yang relevan, terukur, dan terus berkembang.
            </h2>
          </div>
          <p className="text-xl leading-9 text-slate-600">{program.profile}</p>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-2">
          {sections.map(([title, values]) => (
            <article key={title} className="bg-white p-7 sm:p-9">
              <h2 className="text-2xl font-extrabold">{title}</h2>
              <ul className="mt-6 grid gap-3">
                {values.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-t border-slate-200 pt-3 text-sm leading-6"
                  >
                    <span className="text-brand-text">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-brand text-on-brand">
        <div className="section-shell grid gap-6 py-14 sm:grid-cols-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.15em]">
              Praktik
            </p>
            <p className="mt-2 text-xl font-extrabold">
              Lab dan bengkel berbasis proyek
            </p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.15em]">
              Portofolio
            </p>
            <p className="mt-2 text-xl font-extrabold">
              Karya siswa terdokumentasi
            </p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.15em]">
              Kemitraan
            </p>
            <p className="mt-2 text-xl font-extrabold">
              Sinkron dengan dunia industri
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
