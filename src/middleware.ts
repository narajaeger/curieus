import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Middleware ini berjalan di edge sebelum tiap request.
// Fungsinya:
//   1. Inject security headers (CSP, X-Frame-Options, Referrer-Policy)
//   2. Cek referer untuk API PDF — hanya izinkan request dari domain sendiri
//      (mempersulit hotlinking PDF dari situs lain)
//
// CATATAN: validasi akses subscription (gratis vs premium) ada di API route,
// BUKAN di middleware, karena perlu membaca file dari disk.

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // Security headers global
  res.headers.set("X-Frame-Options", "SAMEORIGIN");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  // Anti-hotlink khusus untuk API PDF
  if (req.nextUrl.pathname.startsWith("/api/pdf/")) {
    const referer = req.headers.get("referer") ?? "";
    const host = req.headers.get("host") ?? "";

    // Izinkan jika request dari origin sendiri ATAU tidak ada referer
    // (browser memuat PDF via fetch dari halaman aplikasi).
    if (referer && !referer.includes(host)) {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }

  return res;
}

export const config = {
  matcher: [
    // Semua kecuali file statis Next.js
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
