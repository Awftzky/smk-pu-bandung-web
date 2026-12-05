import Link from "next/link";
import { LoadingImage } from "../../components/LoadingImage";
import { Empty } from "../../components/ui/empty";
import { PageIntro } from "../../components/PageIntro";
import { academicPrograms } from "../../lib/content";

const learningFramework: string[] = [
  "Fondasi akademik dan literasi",
  "Praktik intensif di bengkel/lab",
  "Proyek lintas mata pelajaran",
  "PKL dan sertifikasi kompetensi",
];

const competencyPrograms: string[] = [
  "Guru tamu",
  "Pelatihan teknis",
  "Sertifikasi kompetensi",
  "Sinkronisasi kurikulum",
  "Project-based learning",
];

export default function AcademicPage() {
  return (
    <>
      <PageIntro
        eyebrow="Akademik"
        title="Belajar melalui pekerjaan nyata."
        description="Kurikulum vokasi memadukan fondasi pengetahuan, keterampilan teknis, project-based learning, budaya keselamatan, dan pengalaman industri."
      />
      <section className="section-shell py-16 lg:py-24">
        {learningFramework.length > 0 && (
          <div className="mb-20 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Kerangka pembelajaran</p>
              <h2 className="mt-5 text-4xl font-extrabold tracking-[-.045em]">
                Dari konsep, praktik, hingga pembuktian kompetensi.
              </h2>
            </div>
            <div className="grid gap-px bg-slate-200 sm:grid-cols-2">
              {learningFramework.map((item, index) => (
                <div key={item} className="bg-slate-50 p-6">
                  <span className="text-xs font-extrabold text-brand-text">
                    0{index + 1}
                  </span>
                  <p className="mt-5 font-extrabold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="mb-8 border-b border-slate-300 pb-7">
          <p className="eyebrow">
            {academicPrograms.length > 0
              ? `${academicPrograms.length} program keahlian`
              : "Program keahlian"}
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-.045em] sm:text-6xl">
            Pilih bidangmu.
          </h2>
        </div>
        {academicPrograms.length === 0 ? (
          <Empty
            heading="h3"
            title="Belum ada program keahlian"
            description="Daftar program akan ditampilkan saat tersedia."
          />
        ) : (
          <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            {academicPrograms.map((program) => {
              const image = program.image;
              return (
                <Link
                  key={program.id}
                  href={`/akademik/${program.slug}`}
                  className="group bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <LoadingImage
                      src={image?.url}
                      alt={image?.alt ?? program.name}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7">
                    <p className="eyebrow">{program.acronym}</p>
                    <h3 className="mt-4 text-2xl font-extrabold tracking-[-.035em]">
                      {program.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {program.summary}
                    </p>
                    <p className="mt-6 border-t border-slate-200 pt-4 text-sm font-extrabold">
                      Detail program →
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
      {competencyPrograms.length > 0 && (
        <section className="bg-slate-950 text-white">
          <div className="section-shell py-16 lg:py-24">
            <p className="eyebrow text-brand-on-dark">
              Pengembangan kompetensi
            </p>
            <h2 className="mt-5 max-w-4xl text-4xl font-extrabold tracking-[-.045em] sm:text-6xl">
              Ekosistem yang terus diselaraskan.
            </h2>
            <div className="mt-10 grid gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-5">
              {competencyPrograms.map((item, index) => (
                <details key={item} className="group bg-slate-950 p-6">
                  <summary className="cursor-pointer list-none text-sm font-extrabold">
                    <span className="mb-5 block text-brand-on-dark">
                      0{index + 1}
                    </span>
                    {item}
                    <span className="float-right group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    Program kolaboratif yang mempertemukan standar pembelajaran
                    dengan praktik dan kebutuhan industri.
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
