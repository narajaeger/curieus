"use client";

import dynamic from "next/dynamic";
import { useSubscription } from "@/context/SubscriptionContext";
import { isTahunGratis } from "@/lib/bidang";
import PremiumGate from "@/components/PremiumGate";

// PDFViewer di-load dynamic (no SSR) karena pdf.js worker hanya jalan di browser
const PDFViewer = dynamic(() => import("@/components/PDFViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
      Menyiapkan viewer aman...
    </div>
  ),
});

type Props = {
  bidang: string;
  bidangNama: string;
  tahun: number;
};

export default function TahunClient({ bidang, bidangNama, tahun }: Props) {
  const { isSubscribed, loading } = useSubscription();

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
        Memuat...
      </div>
    );
  }

  const hasAccess = isTahunGratis(tahun) || isSubscribed;

  if (!hasAccess) {
    return <PremiumGate bidang={bidangNama} tahun={tahun} />;
  }

  return <PDFViewer src={`/api/pdf/${bidang}/${tahun}`} watermark="curieus.id" />;
}
