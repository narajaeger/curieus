import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { BIDANG_LIST, getBidang, TAHUN_TERSEDIA, TAHUN_GRATIS } from "@/lib/bidang";

type Props = { params: { slug: string } };

// Static generation: pra-render semua bidang saat build
export function generateStaticParams() {
  return BIDANG_LIST.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const bidang = getBidang(params.slug);
  if (!bidang) return { title: "Bidang tidak ditemukan" };
  return {
    title: `Pembahasan Soal ${bidang.nama} ONMIPA & OSN`,
    description: `Arsip pembahasan soal ${bidang.nama} untuk persiapan ONMIPA dan OSN. ${bidang.deskripsi}.`,
    openGraph: {
      title: `Pembahasan Soal ${bidang.nama} ONMIPA & OSN | curieus`,
      description: bidang.deskripsi,
    },
  };
}

export default function BidangPage({ params }: Props) {
  const bidang = getBidang(params.slug);
  if (!bidang) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-700">
          Beranda
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">{bidang.nama}</span>
      </nav>

      {/* Header bidang */}
      <div className="mb-10 flex items-center gap-4">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${bidang.gradient} text-3xl text-white shadow-md`}
        >
          {bidang.emoji}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{bidang.nama}</h1>
          <p className="text-slate-600">{bidang.deskripsi}</p>
        </div>
      </div>

      {/* Grid tahun */}
      <h2 className="mb-4 text-lg font-semibold text-slate-900">Arsip pembahasan</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TAHUN_TERSEDIA.map((tahun) => {
          const gratis = tahun >= TAHUN_GRATIS;
          return (
            <Link
              key={tahun}
              href={`/bidang/${bidang.slug}/${tahun}`}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand-500 hover:shadow-md"
            >
              <div>
                <div className="text-2xl font-bold text-slate-900">{tahun}</div>
                <div className="text-sm text-slate-500">Pembahasan lengkap</div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  gratis
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {gratis ? "Gratis" : "Premium"}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
