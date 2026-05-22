"use client";

import Link from "next/link";
import { useSubscription } from "@/context/SubscriptionContext";

export default function Navbar() {
  const { isSubscribed, loading } = useSubscription();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-900 font-bold text-white">
            C
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            curieus
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Beranda
          </Link>
          <Link
            href="/#bidang"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Bidang
          </Link>
          {!loading && (
            <span
              className={`ml-2 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                isSubscribed
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {isSubscribed ? "Premium" : "Gratis"}
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
