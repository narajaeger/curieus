// Sumber kebenaran tunggal: dipakai oleh halaman bidang, halaman tahun,
// dan API route untuk validasi parameter.

export type Bidang = {
  slug: "matematika" | "fisika" | "biologi" | "kimia";
  nama: string;
  deskripsi: string;
  emoji: string;
  gradient: string; // class tailwind
};

export const BIDANG_LIST: Bidang[] = [
  {
    slug: "matematika",
    nama: "Matematika",
    deskripsi: "Aljabar, kombinatorika, geometri, teori bilangan",
    emoji: "∑",
    gradient: "from-sky-500 to-blue-700",
  },
  {
    slug: "fisika",
    nama: "Fisika",
    deskripsi: "Mekanika, termo, listrik-magnet, modern",
    emoji: "⚛",
    gradient: "from-violet-500 to-fuchsia-700",
  },
  {
    slug: "biologi",
    nama: "Biologi",
    deskripsi: "Sel, genetika, ekologi, fisiologi",
    emoji: "🧬",
    gradient: "from-emerald-500 to-teal-700",
  },
  {
    slug: "kimia",
    nama: "Kimia",
    deskripsi: "Anorganik, organik, fisik, analitik",
    emoji: "⚗",
    gradient: "from-amber-500 to-orange-700",
  },
];

// Tahun yang tersedia. Tambah/kurangi sesuai konten yang sudah dimiliki.
export const TAHUN_TERSEDIA = [2024, 2023, 2022, 2021, 2020] as const;
export type Tahun = (typeof TAHUN_TERSEDIA)[number];

// Tahun gratis (akses publik). Sisanya = premium.
export const TAHUN_GRATIS = 2024;

export function isTahunGratis(tahun: number): boolean {
  return tahun >= TAHUN_GRATIS;
}

export function getBidang(slug: string): Bidang | undefined {
  return BIDANG_LIST.find((b) => b.slug === slug);
}

export function isValidTahun(tahun: number): tahun is Tahun {
  return (TAHUN_TERSEDIA as readonly number[]).includes(tahun);
}
