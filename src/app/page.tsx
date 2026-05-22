import BidangCard from "@/components/BidangCard";
import { BIDANG_LIST } from "@/lib/bidang";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white" />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Update terbaru: Pembahasan 2024 tersedia gratis
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              Kuasai olimpiade sains lewat{" "}
              <span className="bg-gradient-to-r from-brand-600 to-brand-900 bg-clip-text text-transparent">
                pembahasan terstruktur
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
              Arsip pembahasan soal ONMIPA dan OSN lengkap untuk Matematika, Fisika, Biologi,
              dan Kimia. Dirancang untuk pelajar dan mahasiswa yang serius bersiap.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#bidang"
                className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                Mulai belajar
              </a>
              <a
                href="#bidang"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Lihat bidang
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Bidang */}
      <section id="bidang" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Pilih bidang</h2>
            <p className="mt-1 text-slate-600">
              Empat bidang utama olimpiade sains dengan arsip pembahasan multi-tahun.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BIDANG_LIST.map((b) => (
            <BidangCard key={b.slug} bidang={b} />
          ))}
        </div>
      </section>
    </>
  );
}
