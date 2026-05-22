"use client";

import { useState } from "react";
import { useSubscription } from "@/context/SubscriptionContext";

type Props = {
  open: boolean;
  onClose: () => void;
  bidang?: string;
  tahun?: number;
};

type Paket = {
  id: string;
  nama: string;
  hari: number;
  harga: number;
  badge?: string;
};

const PAKET: Paket[] = [
  { id: "bulanan", nama: "Bulanan", hari: 30, harga: 49000 },
  { id: "kuartalan", nama: "3 Bulan", hari: 90, harga: 129000, badge: "Hemat 12%" },
  { id: "tahunan", nama: "Tahunan", hari: 365, harga: 449000, badge: "Terbaik" },
];

const formatRupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export default function SubscriptionModal({ open, onClose, bidang, tahun }: Props) {
  const { subscribe } = useSubscription();
  const [selected, setSelected] = useState<string>("kuartalan");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!open) return null;

  const handlePay = async () => {
    const paket = PAKET.find((p) => p.id === selected);
    if (!paket) return;

    setProcessing(true);
    // Simulasi delay pembayaran (di produksi: redirect ke Midtrans/Xendit)
    await new Promise((r) => setTimeout(r, 1500));
    subscribe(paket.hari);

    // Set cookie ringan untuk memungkinkan API route mengirim file premium.
    // CATATAN: ini SIMULASI. Di produksi, cookie ini di-set oleh server
    // setelah verifikasi webhook pembayaran (signed, httpOnly).
    document.cookie = `curieus_sub=active; path=/; max-age=${paket.hari * 86400}; SameSite=Lax`;

    setProcessing(false);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
      // Reload agar viewer fetch ulang PDF dengan akses baru
      window.location.reload();
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-brand-600 to-brand-900 px-6 py-5 text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Akses Premium</h2>
            <button
              onClick={onClose}
              className="rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white"
              aria-label="Tutup"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {bidang && tahun && (
            <p className="mt-1 text-sm text-white/80">
              Buka pembahasan {bidang} {tahun} + seluruh arsip
            </p>
          )}
        </div>

        {/* Body */}
        {success ? (
          <div className="px-6 py-10 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
              <svg className="h-7 w-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Pembayaran berhasil</h3>
            <p className="mt-1 text-sm text-slate-600">Akses premium Anda telah aktif.</p>
          </div>
        ) : (
          <div className="space-y-4 px-6 py-6">
            <p className="text-sm text-slate-600">
              Buka seluruh arsip pembahasan ONMIPA & OSN dari tahun-tahun sebelumnya.
            </p>

            <div className="space-y-2">
              {PAKET.map((p) => {
                const isSelected = selected === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p.id)}
                    className={`flex w-full items-center justify-between rounded-xl border-2 p-4 text-left transition ${
                      isSelected
                        ? "border-brand-600 bg-brand-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{p.nama}</span>
                        {p.badge && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500">Akses {p.hari} hari</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">{formatRupiah(p.harga)}</div>
                      <div className="text-xs text-slate-500">
                        {formatRupiah(Math.round(p.harga / (p.hari / 30)))} / bulan
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handlePay}
              disabled={processing}
              className="w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {processing ? "Memproses..." : "Bayar Sekarang"}
            </button>

            <p className="text-center text-xs text-slate-400">
              Simulasi pembayaran. Tidak ada transaksi nyata.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
