import Link from "next/link";
import { Bidang } from "@/lib/bidang";

export default function BidangCard({ bidang }: { bidang: Bidang }) {
  return (
    <Link
      href={`/bidang/${bidang.slug}`}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div
        className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${bidang.gradient} opacity-10 transition group-hover:opacity-20`}
      />
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${bidang.gradient} text-2xl text-white shadow-sm`}
      >
        {bidang.emoji}
      </div>
      <h3 className="text-lg font-bold text-slate-900">{bidang.nama}</h3>
      <p className="mt-1 text-sm text-slate-500">{bidang.deskripsi}</p>
      <div className="mt-4 inline-flex items-center text-sm font-medium text-brand-600">
        Lihat pembahasan
        <svg
          className="ml-1 h-4 w-4 transition group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  );
}
