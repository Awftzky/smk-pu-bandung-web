export type ContentImage = {
  url: string;
  alt: string;
};

export type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: ContentImage;
  cta?: { label: string; href: string };
};

type AcademicProgram = {
  id: string;
  slug: string;
  acronym: string;
  name: string;
  summary: string;
  profile: string;
  image?: ContentImage;
  learningGoals: string[];
  competencies: string[];
  subjects: string[];
  certifications: string[];
  pathways: string[];
};

const geomaticsProgram: AcademicProgram = {
  id: "geomatika",
  slug: "teknik-geomatika",
  acronym: "GEO",
  name: "Teknik Geomatika",
  summary:
    "Mempelajari pengukuran, pemetaan, dan pengolahan data spasial melalui kegiatan praktik.",
  profile:
    "Siswa berlatih mengambil data di lapangan, memeriksa hasil pengukuran, dan mengolahnya menjadi peta yang dapat dibaca dan digunakan.",
  image: {
    url: "/images/surveying-campus.png",
    alt: "Ilustrasi praktik pengukuran dengan peralatan survei",
  },
  learningGoals: ["Menyajikan hasil pengukuran dalam peta sederhana."],
  competencies: ["Survei terestris dan pengolahan data spasial."],
  subjects: ["Dasar survei", "Sistem informasi geografis"],
  certifications: ["Contoh asesmen: survei dan pemetaan dasar."],
  pathways: ["Asisten surveyor", "Studi lanjut bidang geomatika"],
};

export const academicPrograms: AcademicProgram[] = [
  {
    id: "dpib",
    slug: "desain-pemodelan-dan-informasi-bangunan",
    acronym: "DPIB",
    name: "Desain Pemodelan dan Informasi Bangunan",
    summary: "Belajar membaca gambar konstruksi dan membuat model bangunan.",
    profile:
      "Siswa mengembangkan rancangan dari sketsa hingga gambar kerja dan model digital, lalu berlatih menghitung kebutuhan bahan berdasarkan rancangan tersebut.",
    image: {
      url: "/images/hero-architecture.png",
      alt: "Ilustrasi gedung dengan fasad modern",
    },
    learningGoals: ["Menyusun gambar kerja untuk bangunan sederhana."],
    competencies: ["Gambar teknik, pemodelan digital, dan estimasi volume."],
    subjects: ["Gambar konstruksi", "Pemodelan informasi bangunan"],
    certifications: ["Contoh asesmen: pembuatan gambar kerja bangunan."],
    pathways: ["Drafter bangunan", "Studi lanjut bidang teknik sipil"],
  },
  geomaticsProgram,
  {
    id: "titl",
    slug: "teknik-instalasi-tenaga-listrik",
    acronym: "TITL",
    name: "Teknik Instalasi Tenaga Listrik",
    summary: "Belajar membaca diagram dan merancang instalasi listrik dasar.",
    profile:
      "Siswa mengenal komponen instalasi dan melatih keterampilan pengukuran di lingkungan praktik yang diawasi, dengan perhatian pada keselamatan kerja.",
    learningGoals: ["Menjelaskan fungsi dan pengamanan rangkaian dasar."],
    competencies: ["Pembacaan diagram dan pengukuran kelistrikan."],
    subjects: ["Dasar kelistrikan", "Instalasi penerangan"],
    certifications: ["Contoh asesmen: perakitan panel latihan."],
    pathways: ["Asisten teknisi listrik", "Studi lanjut bidang teknik elektro"],
  },
  {
    id: "tkro",
    slug: "teknik-kendaraan-ringan-otomotif",
    acronym: "TKRO",
    name: "Teknik Kendaraan Ringan Otomotif",
    summary:
      "Mengenal sistem kendaraan ringan, pemeriksaan, dan perawatan dasar.",
    profile:
      "Siswa mempelajari cara kerja komponen kendaraan dan berlatih melakukan pemeriksaan berkala serta mencatat hasilnya sesuai prosedur bengkel.",
    learningGoals: ["Melakukan pemeriksaan berkala dengan panduan kerja."],
    competencies: ["Pemeriksaan mesin, rem, dan kelistrikan kendaraan."],
    subjects: ["Pemeliharaan mesin", "Kelistrikan kendaraan ringan"],
    certifications: ["Contoh asesmen: pemeriksaan berkala kendaraan ringan."],
    pathways: ["Asisten teknisi bengkel", "Studi lanjut bidang otomotif"],
  },
  {
    id: "tpm",
    slug: "teknik-pemesinan",
    acronym: "TPM",
    name: "Teknik Pemesinan",
    summary:
      "Belajar membaca gambar teknik dan membuat komponen sesuai ukuran.",
    profile:
      "Siswa mengenal alat ukur dan proses pemesinan, lalu berlatih memeriksa ketepatan hasil pekerjaan terhadap gambar kerja.",
    image: {
      url: "/images/workshop-cnc.png",
      alt: "Ilustrasi bengkel praktik dengan mesin CNC",
    },
    learningGoals: ["Menghasilkan komponen latihan sesuai gambar kerja."],
    competencies: ["Pengukuran presisi dan pemeriksaan hasil pemesinan."],
    subjects: ["Gambar teknik mesin", "Dasar pemesinan CNC"],
    certifications: ["Contoh asesmen: pengukuran komponen hasil pemesinan."],
    pathways: ["Operator mesin pemula", "Studi lanjut bidang teknik mesin"],
  },
  {
    id: "tjkt",
    slug: "teknik-jaringan-komputer-dan-telekomunikasi",
    acronym: "TJKT",
    name: "Teknik Jaringan Komputer dan Telekomunikasi",
    summary:
      "Belajar merakit perangkat, menyiapkan jaringan lokal, dan memeriksa konektivitas.",
    profile:
      "Siswa mempelajari perangkat komputer dan dasar komunikasi data melalui praktik pemasangan, konfigurasi, serta pemecahan masalah jaringan di lab.",
    learningGoals: [
      "Membangun dan mendokumentasikan jaringan lokal sederhana.",
    ],
    competencies: [
      "Instalasi perangkat dan pemeriksaan konektivitas jaringan.",
    ],
    subjects: ["Dasar jaringan komputer", "Administrasi sistem dasar"],
    certifications: [
      "Contoh asesmen: pemasangan dan pengujian jaringan lokal.",
    ],
    pathways: [
      "Asisten teknisi jaringan",
      "Studi lanjut bidang teknologi informasi",
    ],
  },
];

export type Facility = {
  id: string;
  name: string;
  description: string;
  learningFunction: string;
  servedPrograms: string[];
  image?: ContentImage;
};

const machiningWorkshop: Facility = {
  id: "bengkel-pemesinan",
  name: "Bengkel Praktik Pemesinan",
  description: "Area praktik dengan mesin pemesinan dan alat ukur presisi.",
  learningFunction:
    "Ruang praktik untuk mengenal peralatan pemesinan dan prosedur kerja yang aman.",
  servedPrograms: ["TPM"],
  image: {
    url: "/images/workshop-cnc.png",
    alt: "Ilustrasi bengkel praktik dengan mesin CNC",
  },
};

// Data contoh untuk pratinjau katalog sebelum terhubung ke CMS.
export const facilities: Facility[] = [
  {
    id: "studio-pemodelan-bangunan",
    name: "Studio Pemodelan Bangunan",
    description:
      "Ruang kerja untuk menggambar dan membuat model bangunan digital.",
    learningFunction:
      "Siswa menyusun gambar kerja dan meninjau model bersama sebelum presentasi proyek.",
    servedPrograms: ["DPIB"],
  },
  {
    id: "laboratorium-geomatika",
    name: "Laboratorium Geomatika",
    description:
      "Ruang untuk menyiapkan peralatan survei dan mengolah hasil pengukuran.",
    learningFunction:
      "Siswa memeriksa data lapangan dan menyajikannya dalam peta sederhana.",
    servedPrograms: ["GEO"],
    image: {
      url: "/images/surveying-campus.png",
      alt: "Ilustrasi kegiatan pengukuran dengan peralatan survei",
    },
  },
  {
    id: "laboratorium-kelistrikan",
    name: "Laboratorium Kelistrikan",
    description:
      "Ruang praktik dengan panel latihan dan alat ukur kelistrikan.",
    learningFunction:
      "Siswa belajar membaca diagram dan memeriksa rangkaian latihan dengan pendampingan guru.",
    servedPrograms: ["TITL"],
  },
  {
    id: "bengkel-otomotif",
    name: "Bengkel Kendaraan Ringan",
    description:
      "Area latihan untuk pengenalan komponen dan perawatan kendaraan ringan.",
    learningFunction:
      "Siswa berlatih mengikuti prosedur pemeriksaan berkala dan mencatat hasilnya.",
    servedPrograms: ["TKRO"],
  },
  machiningWorkshop,
  {
    id: "laboratorium-jaringan-komputer",
    name: "Laboratorium Jaringan Komputer",
    description: "Ruang praktik dengan komputer dan perangkat jaringan lokal.",
    learningFunction:
      "Siswa menyiapkan jaringan lokal, memeriksa konektivitas, dan mendokumentasikan hasil latihan.",
    servedPrograms: ["TJKT"],
  },
];

export type NewsSummary = {
  id: string;
  slug: string;
  category: string;
  department: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  image?: ContentImage;
};

type NewsArticle = NewsSummary & {
  author: string;
  body: string[];
  tags: string[];
};

// Data contoh untuk pratinjau Beranda dan katalog Berita.
export const newsArticles: NewsArticle[] = [
  {
    id: "contoh-praktik-pemetaan",
    slug: "praktik-pengukuran-dan-pemetaan",
    category: "Pembelajaran",
    department: "Akademik",
    title: "Mengenal Praktik Pengukuran dan Pemetaan",
    excerpt:
      "Liputan pengenalan alat ukur dan proses pencatatan data di lapangan.",
    publishedAt: "2026-12-01",
    author: "Tim Akademik",
    body: [
      "Siswa Geomatika berlatih membagi peran dalam tim. Ada yang menyiapkan alat, mencatat hasil, dan memeriksa kembali data pengukuran.",
      "Di kelas, hasil catatan dibandingkan dan diolah menjadi sketsa peta. Setiap kelompok menjelaskan data yang dipakai untuk membuat sketsanya.",
    ],
    tags: ["Geomatika", "Praktik Lapangan"],
    image: {
      url: "/images/surveying-campus.png",
      alt: "Ilustrasi praktik pengukuran di lapangan",
    },
  },
  {
    id: "contoh-pameran-karya",
    slug: "pameran-karya-siswa",
    category: "Kegiatan Siswa",
    department: "Kesiswaan",
    title: "Pameran Karya Siswa di Lingkungan Sekolah",
    excerpt:
      "Siswa menampilkan proyek dan menceritakan proses pembuatannya kepada pengunjung.",
    publishedAt: "2026-11-27",
    author: "Tim Kesiswaan",
    body: [
      "Setiap kelas menyiapkan satu meja pameran. Pengunjung dapat melihat sketsa, model, dan catatan dari proses pengerjaan.",
      "Selama pameran, siswa bergiliran menjawab pertanyaan. Masukan yang diterima dicatat untuk memperbaiki karya pada kesempatan berikutnya.",
    ],
    tags: ["Pameran", "Karya Siswa"],
    image: {
      url: "/images/hero-architecture.png",
      alt: "Ilustrasi gedung sekolah",
    },
  },
  {
    id: "contoh-guru-tamu-pemesinan",
    slug: "sesi-guru-tamu-di-bengkel-pemesinan",
    category: "Kemitraan",
    department: "Hubungan Industri",
    title: "Sesi Guru Tamu di Bengkel Pemesinan",
    excerpt:
      "Sesi diskusi membahas cara membaca gambar kerja dan memeriksa hasil pemesinan.",
    publishedAt: "2026-11-23",
    author: "Tim Hubungan Industri",
    body: [
      "Sesi dimulai dengan contoh gambar kerja dan komponen yang sudah jadi. Siswa diminta membandingkan ukuran pada gambar dengan hasil pengukuran komponen.",
      "Guru tamu kemudian membahas cara mendokumentasikan hasil pemeriksaan. Siswa menutup sesi dengan menyusun catatan untuk praktik berikutnya.",
    ],
    tags: ["Pemesinan", "Guru Tamu"],
    image: {
      url: "/images/workshop-cnc.png",
      alt: "Ilustrasi bengkel pemesinan dengan mesin CNC",
    },
  },
  {
    id: "contoh-latihan-presentasi",
    slug: "latihan-presentasi-proyek-kelas",
    category: "Pembelajaran",
    department: "Akademik",
    title: "Latihan Presentasi Proyek Kelas",
    excerpt:
      "Kelompok siswa berlatih menjelaskan keputusan yang mereka ambil selama mengerjakan proyek.",
    publishedAt: "2026-11-19",
    author: "Tim Akademik",
    body: [
      "Kelompok menyiapkan presentasi singkat tentang tujuan proyek, keputusan utama, dan hasil akhirnya. Setiap anggota mendapat giliran untuk berbicara.",
      "Setelah presentasi, teman sekelas memberi masukan tentang bagian yang mudah dipahami dan bagian yang masih perlu diperjelas.",
    ],
    tags: ["Proyek Kelas", "Presentasi"],
  },
];

type SchoolApplication = {
  id: string;
  name: string;
  description: string;
  audiences: string[];
  active: boolean;
  url?: string;
  icon?: ContentImage;
};

export const schoolApplications: SchoolApplication[] = [
  {
    id: "pembelajaran-daring",
    name: "Portal Pembelajaran Daring",
    description:
      "Ruang untuk mengakses materi, mengumpulkan tugas, dan membaca pengumuman kelas.",
    audiences: ["Siswa", "Guru"],
    active: true,
  },
  {
    id: "portal-pkl",
    name: "Portal Praktik Kerja Lapangan",
    description:
      "Layanan untuk melihat penempatan PKL, mengisi jurnal kegiatan, dan menyampaikan laporan kepada pembimbing.",
    audiences: ["Siswa", "Guru Pembimbing"],
    active: true,
  },
  {
    id: "bursa-kerja-khusus",
    name: "Bursa Kerja Khusus",
    description:
      "Katalog peluang kerja dan informasi rekrutmen untuk lulusan sekolah.",
    audiences: ["Alumni"],
    active: true,
  },
  {
    id: "tracer-study",
    name: "Tracer Study Alumni",
    description:
      "Layanan bagi lulusan untuk menyampaikan kabar tentang pendidikan dan pekerjaan setelah lulus.",
    audiences: ["Alumni"],
    active: true,
  },
  {
    id: "layanan-perpustakaan",
    name: "Layanan Perpustakaan",
    description: "Pencarian koleksi dan informasi peminjaman buku sekolah.",
    audiences: ["Siswa", "Guru"],
    active: false,
  },
];

type StudentAchievement = {
  id: string;
  title: string;
  level: "Kota" | "Provinsi" | "Nasional" | "Internasional";
  year: number;
  description: string;
  image?: ContentImage;
};

export const studentAchievements: StudentAchievement[] = [
  {
    id: "contoh-lomba-survei-pemetaan",
    title: "Juara II Lomba Survei dan Pemetaan",
    level: "Provinsi",
    year: 2026,
    description:
      "Tim Geomatika menyelesaikan pengukuran lapangan dan menyajikan hasilnya dalam peta sederhana.",
    image: {
      url: "/images/surveying-campus.png",
      alt: "Ilustrasi praktik survei lapangan dengan alat ukur",
    },
  },
  {
    id: "contoh-lomba-pemesinan",
    title: "Finalis Lomba Kompetensi Bidang Pemesinan",
    level: "Nasional",
    year: 2026,
    description:
      "Peserta membuat komponen berdasarkan gambar kerja dan memeriksa ketepatan hasilnya dengan alat ukur presisi.",
    image: {
      url: "/images/workshop-cnc.png",
      alt: "Ilustrasi bengkel praktik dengan mesin CNC",
    },
  },
  {
    id: "contoh-festival-karya-ilmiah",
    title: "Juara III Festival Karya Ilmiah Remaja",
    level: "Kota",
    year: 2025,
    description:
      "Tim siswa mempresentasikan hasil pengamatan dan usulan pengurangan sampah di lingkungan sekolah.",
  },
];

type HomeContent = {
  slides: Slide[];
  programs: AcademicProgram[];
  news: NewsSummary[];
  facilities: Facility[];
  achievements: StudentAchievement[];
  applications: SchoolApplication[];
};

export const homeContent: HomeContent = {
  slides: [
    {
      id: "school-introduction",
      eyebrow: "Pendidikan vokasi di Bandung",
      title: "SMK PU Negeri Bandung",
      description:
        "Kenali program keahlian, kegiatan belajar, dan ruang praktik di sekolah kami.",
      image: {
        url: "/images/hero-architecture.png",
        alt: "Ilustrasi gedung sekolah dengan fasad modern",
      },
      cta: { label: "Kenali Sekolah Kami", href: "#profil" },
    },
    {
      id: "vocational-programs",
      eyebrow: "Program keahlian",
      title: "Belajar melalui praktik.",
      description:
        "Jelajahi program keahlian, dari pemodelan bangunan hingga jaringan komputer.",
      image: {
        url: "/images/surveying-campus.png",
        alt: "Ilustrasi praktik pengukuran dengan peralatan survei",
      },
      cta: { label: "Lihat Program Keahlian", href: "/akademik" },
    },
    {
      id: "learning-facilities",
      eyebrow: "Sarana pembelajaran",
      title: "Ruang untuk berkarya.",
      description:
        "Kenali bengkel, laboratorium, dan studio yang mendukung pembelajaran vokasi.",
      image: {
        url: "/images/workshop-cnc.png",
        alt: "Ilustrasi bengkel praktik dengan mesin CNC",
      },
      cta: { label: "Lihat Sarana Prasarana", href: "/sarana-prasarana" },
    },
  ],
  programs: academicPrograms,
  news: newsArticles.slice(0, 3),
  facilities: [
    "bengkel-pemesinan",
    "studio-pemodelan-bangunan",
    "laboratorium-geomatika",
  ]
    .map((id) => facilities.find((facility) => facility.id === id))
    .filter((facility) => facility !== undefined),
  achievements: studentAchievements.slice(0, 3),
  applications: schoolApplications.filter(({ active }) => active),
};
