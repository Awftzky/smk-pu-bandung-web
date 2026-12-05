import Image from "next/image";
import { Empty } from "../../components/ui/empty";
import { PageIntro } from "../../components/PageIntro";
import { schoolApplications } from "../../lib/content";

export default function ApplicationsPage() {
  const applications = schoolApplications.filter((app) => app.active);
  return (
    <>
      <PageIntro
        eyebrow="Portal aplikasi"
        title="Layanan digital dalam satu tempat."
        description="Pratinjau katalog layanan untuk pembelajaran, PKL, dan karier. Tautan resmi akan ditambahkan saat tersedia."
      />
      <section className="section-shell py-16 lg:py-24">
        {applications.length === 0 ? (
          <Empty
            title="Belum ada aplikasi aktif"
            description="Layanan sekolah akan muncul di sini setelah tersedia."
          />
        ) : (
          <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-2">
            {applications.map((app, index) => {
              const icon = app.icon;
              return (
                <article
                  key={app.id}
                  className="flex flex-col bg-white p-7 sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="grid h-14 w-14 place-items-center overflow-hidden rounded-lg bg-brand text-xl font-extrabold text-on-brand">
                      {icon?.url ? (
                        <Image
                          src={icon.url}
                          alt=""
                          width={56}
                          height={56}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        String(index + 1).padStart(2, "0")
                      )}
                    </div>
                    <div className="flex flex-wrap justify-end gap-1">
                      {app.audiences.map((audience) => (
                        <span
                          key={audience}
                          className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-extrabold text-brand-text"
                        >
                          {audience}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h2 className="mt-10 text-3xl font-extrabold tracking-[-.04em]">
                    {app.name}
                  </h2>
                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                    {app.description}
                  </p>
                  {app.url ? (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5 text-sm font-extrabold hover:text-brand-text focus-visible:underline"
                    >
                      Buka Aplikasi <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <p className="mt-8 border-t border-slate-200 pt-5 text-sm text-slate-600">
                      Tautan belum tersedia
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
