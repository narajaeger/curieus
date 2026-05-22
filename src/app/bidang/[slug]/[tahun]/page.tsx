import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BIDANG_LIST,
  TAHUN_TERSEDIA,
  getBidang,
  isValidTahun,
  isTahunGratis,
} from "@/lib/bidang";
import TahunClient from "./TahunClient";

type Props = { params: { slug: string; tahun: string } };

export function generateStaticParams() {
  return BIDANG_LIST.flatMap((b) =>
    TAHUN_TERSEDIA.map((t) => ({ slug: b.slug, tahun: String(t) }))
  );
}

export function generateMetadata({ params }: Props): Metadata {
  const bidang = getBidang(params.slug);
  const tahunNum = Number(params.tahun);
  if (!bidang || !isValidTahun(tahunNum)) return { title: "Tidak ditemukan" };

  const title = `Pembahasan Soal ${bidang.nama} ONMIPA ${tahunNum}`;
  const description = `Pembahasan lengkap soal ONMIPA & OSN ${bidang.nama} tahun ${tahunNum}. ${bidang.deskripsi}.`;

  return {
    title,
    description,
    openGraph: { title: `${title} | curieus`, description },
    alternates: { canonical: `/bidang/${bidang.slug}/${tahunNum}` },
  };
}

export default function TahunPage({ params }: Props) {
  const bidang = getBidang(params.slug);
  const tahunNum = Number(params.tahun);
  if (!bidang || !isValidTahun(tahunNum)) notFound();

  const gratis = isTahunGratis(tahunNum);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-700">Beranda</Link>
        <span className="mx-2">/</span>
        <Link href={`/bidang/${bidang.slug}`} className="hover:text-slate-700">
          {bidang.nama}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">{tahunNum}</span>
      </nav>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Pembahasan {bidang.nama} {tahunNum}
          </h1>
          <p className="text-sm text-slate-500">
            {gratis ? "Akses gratis" : "Konten premium"}
          </p>
        </div>
      </div>

      {/* Konten viewer / gate ditangani di client component */}
      <TahunClient bidang={bidang.slug} bidangNama={bidang.nama} tahun={tahunNum} />
    </div>
  );
}
