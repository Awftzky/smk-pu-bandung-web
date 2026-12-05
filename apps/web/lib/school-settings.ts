import type { ContentImage } from "./content";

export type SchoolSettings = {
  officialName: string;
  npsn: string | null;
  status: string;
  location: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  tagline: string;
  profileIntro: { title: string; description: string };
  introduction: string;
  principalMessage: string;
  principalName: string;
  principalPortrait?: ContentImage;
  history: string;
  vision: string;
  missions: string[];
  goals: string[];
};

export const schoolSettings: SchoolSettings = {
  officialName: "SMK PU Negeri Bandung",
  npsn: null,
  status: "Negeri",
  location: "Kota Bandung, Jawa Barat",
  description:
    "Sekolah vokasi teknologi dan rekayasa yang menyiapkan talenta kompeten, berkarakter, dan adaptif.",
  address: "Jl. Garut No. 10, Kacapiring\nBatununggal, Kota Bandung\nJawa Barat 40271",
  phone: "+62 22 7271455",
  email: "info@smkpunegeribandung.sch.id",
  tagline: "Tumbuh melalui karya, presisi, dan integritas.",
  profileIntro: {
    title: "Identitas yang dibangun melalui karya.",
    description:
      "Mengenal arah, sejarah, dan tata kelola SMK PU Negeri Bandung sebagai sekolah vokasi teknologi dan rekayasa.",
  },
  introduction:
    "SMK PU Negeri Bandung berfokus pada pendidikan vokasi di bidang teknologi dan rekayasa. Siswa belajar melalui kegiatan praktik serta proyek yang melatih ketelitian dan kerja sama.",
  principalMessage:
    "Melalui pembelajaran dan praktik, kami ingin setiap siswa tumbuh menjadi pribadi yang terampil dan bertanggung jawab.",
  principalName: "Contoh sambutan kepala sekolah",
  history: "Riwayat resmi sekolah sedang disiapkan.",
  vision:
    "Contoh visi: Menyiapkan lulusan vokasi yang terampil, berkarakter, dan siap berkembang.",
  missions: [
    "Mengembangkan keterampilan siswa melalui pembelajaran praktik.",
    "Melatih kerja sama dan tanggung jawab dalam kegiatan sekolah.",
  ],
  goals: [
    "Membekali siswa dengan kompetensi sesuai program keahliannya.",
    "Mempersiapkan siswa untuk bekerja atau melanjutkan pendidikan.",
  ],
};
