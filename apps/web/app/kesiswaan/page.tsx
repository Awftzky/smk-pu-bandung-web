import { LoadingImage } from "../../components/LoadingImage";
import { PageIntro } from "../../components/PageIntro";
import { studentAchievements } from "../../lib/content";

export default function StudentPage() {
  const clubs: string[] = [
    "Paskibra",
    "Pramuka",
    "Palang Merah Remaja",
    "Futsal",
    "Basket",
    "Seni Musik",
    "English Club",
    "Karya Ilmiah Remaja",
  ];
  const characterPrograms: string[] = [
    "Disiplin positif",
    "Kepedulian sosial",
    "Budaya keselamatan",
  ];
  return (
    <>
      <PageIntro
        eyebrow="Kesiswaan"
        title="Karakter tumbuh di luar ruang kelas."
        description="Kehidupan siswa memberi ruang untuk memimpin, berkompetisi, berkarya, melayani, dan membangun kebiasaan baik."
      />
      <section className="section-shell py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">OSIS & organisasi siswa</p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-[-.045em]">
              Belajar memimpin, mendengar, dan menggerakkan.
            </h2>
          </div>
          <p className="text-lg leading-8 text-slate-600">
            Organisasi siswa menjadi laboratorium kepemimpinan yang nyata.
            Perencanaan program, pengelolaan kegiatan, evaluasi, dan komunikasi
            publik dijalankan dengan pendampingan guru serta prinsip
            akuntabilitas.
          </p>
        </div>
        {clubs.length > 0 && (
          <>
            <div className="mt-16 border-b border-slate-300 pb-7">
              <p className="eyebrow">Ekstrakurikuler</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-.045em]">
                Temukan komunitasmu.
              </h2>
            </div>
            <div className="grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {clubs.map((club, index) => (
                <div
                  key={club}
                  className="group bg-slate-50 p-6 transition hover:bg-brand hover:text-on-brand"
                >
                  <span className="text-xs font-extrabold text-brand-text group-hover:text-on-brand">
                    0{index + 1}
                  </span>
                  <p className="mt-12 text-lg font-extrabold">{club}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
      <section id="prestasi" className="scroll-mt-20 bg-slate-950 text-white">
        <div className="section-shell py-16 lg:py-24">
          <p className="eyebrow text-brand-on-dark">Prestasi siswa</p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-[-.045em] sm:text-6xl">
            Proses yang terukur. Hasil yang membanggakan.
          </h2>
          {studentAchievements.length > 0 ? (
            <>
              <p className="mt-4 text-sm text-slate-300">
                Prestasi contoh untuk pratinjau.
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {studentAchievements.map((item) => {
                  const image = item.image;
                  return (
                    <article
                      key={item.id}
                      className="border border-white/15 bg-white/5"
                    >
                      <div className="relative aspect-video">
                        <LoadingImage
                          src={image?.url}
                          alt={image?.alt ?? ""}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <p className="text-xs font-extrabold uppercase tracking-[.12em] text-brand-on-dark">
                          {item.level} · {item.year}
                        </p>
                        <h3 className="mt-3 text-xl font-extrabold">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="mt-5 text-sm leading-6 text-slate-300">
              Belum ada prestasi yang dipublikasikan.
            </p>
          )}
        </div>
      </section>
      {characterPrograms.length > 0 && (
        <section className="section-shell py-16 lg:py-24">
          <div className="grid gap-px bg-slate-200 md:grid-cols-3">
            {characterPrograms.map((item, index) => (
              <article key={item} className="bg-white p-8">
                <span className="text-xs font-extrabold text-brand-text">
                  0{index + 1}
                </span>
                <h2 className="mt-10 text-2xl font-extrabold">{item}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Program penguatan karakter yang diterapkan konsisten melalui
                  pembiasaan, refleksi, dan keteladanan.
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
