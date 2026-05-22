"use client";

import { useState } from "react";
import SubscriptionModal from "./SubscriptionModal";

type Props = {
  bidang: string;
  tahun: number;
};

export default function PremiumGate({ bidang, tahun }: Props) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {/* Preview blur placeholder */}
        <div
          aria-hidden
          className="h-96 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100"
          style={{ filter: "blur(8px)" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 p-8 text-center backdrop-blur">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
            <svg className="h-7 w-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900">Konten Premium</h3>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Pembahasan tahun {tahun} hanya tersedia untuk pelanggan. Silakan berlangganan untuk mengakses
            seluruh arsip pembahasan {bidang}.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="mt-5 rounded-xl bg-brand-600 px-6 py-2.5 font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            Berlangganan Sekarang
          </button>
          <p className="mt-3 text-xs text-slate-400">Mulai Rp 49.000 / bulan</p>
        </div>
      </div>

      <SubscriptionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        bidang={bidang}
        tahun={tahun}
      />
    </>
  );
}
