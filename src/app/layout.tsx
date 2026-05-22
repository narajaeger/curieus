import type { Metadata } from "next";
import "./globals.css";
import { SubscriptionProvider } from "@/context/SubscriptionContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: {
    default: "curieus — Pembahasan Soal ONMIPA & OSN",
    template: "%s | curieus",
  },
  description:
    "Platform pembahasan soal olimpiade sains (ONMIPA & OSN) untuk Matematika, Fisika, Biologi, dan Kimia. Akses arsip pembahasan tahun-tahun sebelumnya.",
  keywords: ["ONMIPA", "OSN", "olimpiade sains", "pembahasan soal", "matematika", "fisika", "biologi", "kimia"],
  authors: [{ name: "curieus" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "curieus — Pembahasan Soal ONMIPA & OSN",
    description: "Platform pembahasan soal olimpiade sains untuk persiapan ONMIPA & OSN.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <SubscriptionProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="border-t border-slate-200 bg-white py-8 mt-16">
            <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-500">
              © {new Date().getFullYear()} curieus. Konten dilindungi.
            </div>
          </footer>
        </SubscriptionProvider>
      </body>
    </html>
  );
}
