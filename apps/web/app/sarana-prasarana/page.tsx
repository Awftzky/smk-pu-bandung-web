import { FacilityExplorer } from "../../components/FacilityExplorer";
import { PageIntro } from "../../components/PageIntro";
import { facilities } from "../../lib/content";

const campusZones: { name: string; appearance: string }[] = [
  {
    name: "Zona A · Ruang Teori",
    appearance: "col-span-2 bg-brand text-on-brand",
  },
  {
    name: "Zona B · Studio DPIB / TJKT",
    appearance: "col-span-2 bg-slate-800 text-white",
  },
  { name: "Perpustakaan", appearance: "bg-slate-300" },
  { name: "Lapangan Utama", appearance: "col-span-2 bg-orange-200" },
  { name: "Masjid", appearance: "bg-slate-300" },
  {
    name: "Zona C · Bengkel Otomotif / CNC",
    appearance: "col-span-2 bg-slate-700 text-white",
  },
  {
    name: "Zona D · Listrik / Geomatika",
    appearance: "col-span-2 bg-orange-400 text-on-brand",
  },
];

const publicFacilities: string[] = [
  "Perpustakaan",
  "Masjid",
  "Lapangan olahraga",
  "Unit Kesehatan Sekolah",
];

export default function FacilitiesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sarana prasarana"
        title="Ruang yang membuat belajar menjadi nyata."
        description="Laboratorium, bengkel, studio, dan fasilitas publik dirancang sebagai lingkungan belajar yang aman, relevan, dan kolaboratif."
      />
      <section className="section-shell py-16 lg:py-24">
        <div
          className={`grid gap-6 ${campusZones.length > 0 ? "lg:grid-cols-[.7fr_1.3fr]" : ""}`}
        >
          <div>
            <p className="eyebrow">Denah sekolah</p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-[-.045em]">
              Kampus dalam beberapa zona belajar.
            </h2>
          </div>
          {campusZones.length > 0 ? (
            <div className="relative aspect-video overflow-hidden border border-slate-300 bg-slate-100 p-6">
              <div className="grid h-full grid-cols-4 grid-rows-3 gap-2 text-center text-[10px] font-extrabold">
                {campusZones.map(({ name, appearance }) => (
                  <div
                    key={name}
                    className={`grid place-items-center ${appearance}`}
                  >
                    {name}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm leading-6 text-slate-600">
              Denah sekolah belum tersedia.
            </p>
          )}
        </div>
      </section>
      <section className="bg-slate-50">
        <div className="section-shell py-16 lg:py-24">
          <div className="mb-10">
            <p className="eyebrow">Katalog fasilitas</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-.045em] sm:text-6xl">
              Laboratorium & bengkel.
            </h2>
          </div>
          <FacilityExplorer facilities={facilities} />
        </div>
      </section>
      {publicFacilities.length > 0 && (
        <section className="section-shell py-16 lg:py-24">
          <p className="eyebrow">Fasilitas publik</p>
          <div className="mt-8 grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {publicFacilities.map((item) => (
              <div key={item} className="bg-white p-7">
                <div className="mb-12 h-10 w-10 rounded-full border border-orange-500" />
                <h2 className="text-lg font-extrabold">{item}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Fasilitas bersama untuk mendukung kesehatan, karakter,
                  literasi, dan keseimbangan aktivitas siswa.
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
