import Link from "next/link";
import { HeroCarousel } from "../components/HeroCarousel";
import { LoadingImage } from "../components/LoadingImage";
import { homeContent } from "../lib/content";
import { schoolSettings } from "../lib/school-settings";

const newsDate = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function SectionHeading({
  label,
  title,
  href,
  linkLabel,
}: {
  label: string;
  title: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-300 pb-6 sm:flex-row sm:items-end sm:gap-6 sm:pb-8">
      <div className="min-w-0">
        <p className="eyebrow">{label}</p>
        <h2 className="mt-4 max-w-4xl text-3xl leading-tight font-extrabold wrap-anywhere tracking-[-.045em] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-extrabold text-brand-text hover:underline focus-visible:underline"
      >
        {linkLabel} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

export default function HomePage() {
  const { slides, programs, news, facilities, achievements, applications } =
    homeContent;
  const settings = schoolSettings;
  const principalImage = settings.principalPortrait;
  const hasPrincipalMessage = Boolean(settings.principalMessage.trim());
  const showFeaturedFacility = facilities.length === 3;

  return (
    <>
      <HeroCarousel slides={slides} />

      <section id="profil" className="scroll-mt-20 border-b border-slate-200">
        <div
          className={`section-shell grid gap-10 py-14 sm:py-20 lg:gap-12 lg:py-28 ${hasPrincipalMessage ? "lg:grid-cols-[1.15fr_.85fr]" : ""}`}
        >
          <div className="min-w-0 lg:pr-16">
            <p className="eyebrow">Sekilas tentang sekolah</p>
            <h2 className="mt-5 max-w-3xl text-4xl leading-tight font-extrabold wrap-anywhere tracking-[-.055em] text-slate-950 sm:text-[clamp(2.7rem,5vw,5.7rem)] sm:leading-[.94]">
              Tempat ketelitian tumbuh menjadi keahlian.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {settings.introduction.trim() ||
                "Informasi profil sekolah sedang disiapkan."}
            </p>
            <Link
              href="/profil"
              className="mt-7 inline-flex min-h-12 items-center gap-4 rounded-sm bg-brand px-5 text-sm font-extrabold text-on-brand hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-text"
            >
              Selengkapnya tentang Profil <span aria-hidden="true">→</span>
            </Link>
          </div>
          {hasPrincipalMessage && (
            <article className="border-t-4 border-brand bg-slate-50">
              {principalImage?.url && (
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <LoadingImage
                    src={principalImage.url}
                    alt={principalImage.alt || "Kepala SMK PU Negeri Bandung"}
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-7 sm:p-9">
                <h2 className="eyebrow">Sambutan Kepala Sekolah</h2>
                <blockquote className="mt-5 text-lg leading-8 font-bold tracking-[-.02em] text-slate-900">
                  “{settings.principalMessage}”
                </blockquote>
                {settings.principalName.trim() && (
                  <p className="mt-5 text-sm font-extrabold text-slate-500">
                    {settings.principalName}
                  </p>
                )}
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="section-shell py-14 sm:py-20 lg:py-28">
          <SectionHeading
            label="Program keahlian"
            title="Kenali program keahlian kami."
            href="/akademik"
            linkLabel="Lihat Akademik"
          />
          {programs.length > 0 ? (
            <div className="mt-8 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
              {programs.map((program) => (
                <Link
                  key={program.id}
                  href={`/akademik/${program.slug}`}
                  className="group flex min-w-0 flex-col bg-white focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-text"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <LoadingImage
                      src={program.image?.url}
                      alt={program.image?.alt ?? ""}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="self-start bg-orange-50 px-2.5 py-1 text-xs font-extrabold text-brand-text">
                      {program.acronym}
                    </span>
                    <h3 className="mt-4 text-2xl leading-tight font-extrabold wrap-anywhere tracking-[-.035em]">
                      {program.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                      {program.summary}
                    </p>
                    <span className="mt-6 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 text-sm font-extrabold group-hover:text-brand-text">
                      Pelajari program <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm leading-6 text-slate-600">
              Belum ada program keahlian yang ditampilkan.
            </p>
          )}
        </div>
      </section>

      <section>
        <div className="section-shell py-14 sm:py-20 lg:py-28">
          <SectionHeading
            label="Berita terbaru"
            title="Sorotan dari kampus."
            href="/berita"
            linkLabel="Lihat semua berita"
          />
          {news.length > 0 ? (
            <>
              <p className="mt-5 text-sm text-slate-600">
                Berita contoh untuk pratinjau.
              </p>
              <div className="mt-5 grid gap-8 md:grid-cols-3">
                {news.map((article) => (
                  <article key={article.id} className="min-w-0">
                    <Link
                      href={`/berita/${article.slug}`}
                      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-text"
                    >
                      <div className="relative aspect-video overflow-hidden bg-slate-100">
                        <LoadingImage
                          src={article.image?.url}
                          alt={article.image?.alt ?? ""}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.035]"
                        />
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-wider">
                        <span className="text-brand-text">
                          {article.category}
                        </span>
                        <time
                          dateTime={article.publishedAt}
                          className="text-slate-500"
                        >
                          {newsDate.format(new Date(article.publishedAt))}
                        </time>
                      </div>
                      <h3 className="mt-3 text-2xl leading-tight font-extrabold wrap-anywhere tracking-[-.035em] group-hover:text-brand-text">
                        {article.title}
                      </h3>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                        {article.excerpt}
                      </p>
                      <span className="mt-4 inline-block text-sm font-extrabold text-brand-text">
                        Baca selengkapnya <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-6 text-sm leading-6 text-slate-600">
              Belum ada berita yang diterbitkan.
            </p>
          )}
        </div>
      </section>

      <section className="bg-slate-100">
        <div className="section-shell py-14 sm:py-20 lg:py-28">
          <SectionHeading
            label="Sarana pembelajaran"
            title="Ruang praktik yang dirancang untuk bekerja."
            href="/sarana-prasarana"
            linkLabel="Lihat Sarana Prasarana"
          />
          {facilities.length > 0 ? (
            <div
              className={`mt-8 grid gap-6 ${showFeaturedFacility ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}
            >
              {facilities.map((facility, index) => {
                const featured = showFeaturedFacility && index === 0;
                return (
                  <article
                    key={facility.id}
                    className={`flex min-w-0 flex-col bg-white ${featured ? "lg:col-span-2 lg:row-span-2" : ""}`}
                  >
                    <div
                      className={`relative aspect-video overflow-hidden bg-slate-200 ${featured ? "lg:flex-1 lg:aspect-auto" : ""}`}
                    >
                      <LoadingImage
                        src={facility.image?.url}
                        alt={facility.image?.alt ?? ""}
                        sizes={
                          featured
                            ? "(min-width: 1024px) 66vw, 100vw"
                            : showFeaturedFacility
                              ? "(min-width: 1024px) 33vw, 100vw"
                              : "(min-width: 640px) 50vw, 100vw"
                        }
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <h3 className="text-2xl font-extrabold tracking-[-.035em]">
                        {facility.name}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {facility.learningFunction}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="mt-6 text-sm leading-6 text-slate-600">
              Informasi fasilitas sedang disiapkan.
            </p>
          )}
        </div>
      </section>

      <section>
        <div className="section-shell py-14 sm:py-20 lg:py-28">
          <SectionHeading
            label="Prestasi siswa"
            title="Pencapaian siswa."
            href="/kesiswaan#prestasi"
            linkLabel="Lihat prestasi siswa"
          />
          {achievements.length > 0 ? (
            <>
              <p className="mt-5 text-sm text-slate-600">
                Prestasi contoh untuk pratinjau.
              </p>
              <div className="mt-5 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-3">
                {achievements.map((achievement) => (
                  <article key={achievement.id} className="bg-white p-6 sm:p-7">
                    <p className="eyebrow">
                      {achievement.level} · {achievement.year}
                    </p>
                    <h3 className="mt-3 text-xl font-extrabold">
                      {achievement.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {achievement.description}
                    </p>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-6 text-sm leading-6 text-slate-600">
              Belum ada prestasi yang ditampilkan.
            </p>
          )}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="section-shell py-14 sm:py-20 lg:py-28">
          <SectionHeading
            label="Aplikasi"
            title="Layanan digital sekolah."
            href="/aplikasi"
            linkLabel="Buka katalog aplikasi"
          />
          {applications.length > 0 ? (
            <ul
              role="list"
              className="mt-8 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2"
            >
              {applications.map((application) => (
                <li key={application.id} className="bg-white p-6 sm:p-7">
                  <p className="eyebrow">{application.audiences.join(" · ")}</p>
                  <h3 className="mt-3 text-xl font-extrabold">
                    {application.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {application.description}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-sm leading-6 text-slate-600">
              Belum ada aplikasi aktif.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
