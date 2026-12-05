import { LoadingImage } from "../../components/LoadingImage";
import { PageIntro } from "../../components/PageIntro";
import { schoolSettings } from "../../lib/school-settings";

const organizationLevels: string[][] = [
  ["Kepala Sekolah"],
  ["Komite Sekolah", "Manajemen Mutu"],
  ["Wakasek & Tata Usaha", "Ketua Program Keahlian"],
];

export default function ProfilePage() {
  const settings = schoolSettings;
  const portrait = settings.principalPortrait;
  const facts = [
    { label: "Nama resmi", value: settings.officialName },
    { label: "Status", value: settings.status },
    { label: "Lokasi", value: settings.location },
  ].filter(({ value }) => value.trim());
  const npsn = settings.npsn?.trim();
  if (facts.length || npsn)
    facts.splice(1, 0, { label: "NPSN", value: npsn || "Belum tersedia" });

  const contact = [settings.phone, settings.email]
    .map((value) => value.trim())
    .filter(Boolean)
    .join(" · ");
  const address = settings.address.trim();
  const introduction = settings.introduction.trim();
  const principalMessage = settings.principalMessage.trim();
  const hasAbout = Boolean(introduction || address || contact);
  const history = settings.history.trim();
  const vision = settings.vision.trim();
  const profileLists = [
    { label: "Misi", items: settings.missions },
    { label: "Tujuan", items: settings.goals },
  ].filter(({ items }) => items.length > 0);
  const hasDirection = Boolean(
    vision || profileLists.length || organizationLevels.length,
  );
  const hasProfile = Boolean(
    facts.length || hasAbout || principalMessage || history || hasDirection,
  );

  return (
    <>
      <PageIntro
        eyebrow="Profil sekolah"
        title={
          settings.profileIntro.title.trim() || "Profil SMK PU Negeri Bandung"
        }
        description={
          settings.profileIntro.description.trim() ||
          (hasProfile ? "" : "Informasi profil sekolah sedang disiapkan.")
        }
      />
      {(facts.length > 0 || hasAbout || principalMessage) && (
        <section className="section-shell py-16 lg:py-24">
          {facts.length > 0 && (
            <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
              {facts.map(({ label, value }) => (
                <div key={label} className="bg-white p-6">
                  <p className="text-xs font-extrabold uppercase tracking-[.12em] text-brand-text">
                    {label}
                  </p>
                  <p className="mt-4 font-bold leading-6">{value}</p>
                </div>
              ))}
            </div>
          )}
          {(hasAbout || principalMessage) && (
            <div
              className={`grid gap-10 lg:gap-20 ${facts.length > 0 ? "mt-16" : ""} ${hasAbout && principalMessage ? "lg:grid-cols-2" : ""}`}
            >
              {hasAbout && (
                <div>
                  <p className="eyebrow">Tentang kami</p>
                  <h2 className="mt-5 text-4xl font-extrabold tracking-[-.045em]">
                    Sekolah untuk para pembangun masa depan.
                  </h2>
                  {introduction && (
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                      {introduction}
                    </p>
                  )}
                  {(address || contact) && (
                    <div className="mt-8 border-l-4 border-orange-500 bg-orange-50 p-6 text-sm leading-7 text-slate-700">
                      <strong>
                        {address ? "Alamat kampus" : "Kontak sekolah"}
                      </strong>
                      {address && (
                        <p className="whitespace-pre-line">{address}</p>
                      )}
                      {contact && <p className="wrap-anywhere">{contact}</p>}
                    </div>
                  )}
                </div>
              )}
              {principalMessage && (
                <article className="bg-slate-950 text-white">
                  {portrait?.url && (
                    <div className="relative aspect-[16/10]">
                      <LoadingImage
                        src={portrait.url}
                        alt={portrait.alt || "Kepala sekolah"}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-8">
                    <h2 className="eyebrow text-brand-on-dark">
                      Sambutan Kepala Sekolah
                    </h2>
                    <blockquote className="mt-5 text-lg font-bold leading-8">
                      “{principalMessage}”
                    </blockquote>
                    {settings.principalName.trim() && (
                      <p className="mt-5 text-sm text-slate-400">
                        {settings.principalName}
                      </p>
                    )}
                  </div>
                </article>
              )}
            </div>
          )}
        </section>
      )}
      {history && (
        <section className="bg-slate-50">
          <div className="section-shell grid gap-12 py-16 lg:grid-cols-[.8fr_1.2fr] lg:py-24">
            <div>
              <p className="eyebrow">Lintasan sejarah</p>
              <h2 className="mt-5 text-4xl font-extrabold tracking-[-.045em]">
                Tumbuh bersama kebutuhan pembangunan.
              </h2>
            </div>
            <p className="border-t border-slate-300 pt-7 text-lg leading-9 whitespace-pre-line text-slate-600">
              {history}
            </p>
          </div>
        </section>
      )}
      {hasDirection && (
        <section className="section-shell py-16 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {vision && (
              <article className="border-t-4 border-orange-500 bg-slate-950 p-8 text-white lg:col-span-3">
                <h2 className="eyebrow text-brand-on-dark">Visi</h2>
                <p className="mt-5 max-w-5xl text-3xl font-extrabold leading-tight tracking-[-.04em] sm:text-5xl">
                  {vision}
                </p>
              </article>
            )}
            {profileLists.map(({ label, items }) => (
              <article
                key={label}
                className="border border-slate-200 p-8 lg:col-span-1"
              >
                <h2 className="text-3xl font-extrabold">{label}</h2>
                <ol className="mt-6 grid gap-5">
                  {items.map((item, index) => (
                    <li
                      key={item}
                      className="flex gap-4 border-t border-slate-200 pt-4 text-sm leading-6"
                    >
                      <span className="font-extrabold text-brand-text">
                        0{index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
            {organizationLevels.length > 0 && (
              <article className="border border-slate-200 p-8 lg:col-span-1">
                <h2 className="text-3xl font-extrabold">Struktur Organisasi</h2>
                <div className="mt-8 grid gap-3 text-center text-xs font-extrabold">
                  {organizationLevels.map((roles, level) => (
                    <div key={roles[0]}>
                      {level > 0 && (
                        <div
                          className="mx-auto mb-3 h-5 w-px bg-slate-300"
                          aria-hidden="true"
                        />
                      )}
                      <div
                        className={`grid gap-3 ${level > 0 ? "sm:grid-cols-2" : "justify-center"}`}
                      >
                        {roles.map((role) => (
                          <div
                            key={role}
                            className={`p-4 wrap-anywhere ${level === 0 ? "bg-brand text-on-brand" : level === 1 ? "border border-slate-300" : "bg-slate-100"}`}
                          >
                            {role}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </div>
        </section>
      )}
    </>
  );
}
