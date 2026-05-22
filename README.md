# curieus

Platform pembahasan soal olimpiade sains (ONMIPA & OSN) — Next.js 14 (App Router) + Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur file

```
curieus/
├── public/
│   └── pdfs/                      # Letakkan PDF di sini: {bidang}/{tahun}.pdf
│       ├── matematika/2024.pdf
│       ├── matematika/2023.pdf
│       ├── fisika/2024.pdf
│       └── ...
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout + SubscriptionProvider
│   │   ├── page.tsx               # Landing page (hero + grid bidang)
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── bidang/[slug]/
│   │   │   ├── page.tsx           # List tahun per bidang (SSG)
│   │   │   └── [tahun]/
│   │   │       ├── page.tsx       # Server component: SEO metadata
│   │   │       └── TahunClient.tsx # Client: pilih PDFViewer atau PremiumGate
│   │   └── api/pdf/[bidang]/[tahun]/
│   │       └── route.ts           # Serve PDF sebagai buffer + validasi akses
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── BidangCard.tsx
│   │   ├── PDFViewer.tsx          # Viewer hardened (react-pdf)
│   │   ├── PremiumGate.tsx        # Overlay konten premium
│   │   └── SubscriptionModal.tsx  # Modal pembayaran (mock)
│   ├── context/
│   │   └── SubscriptionContext.tsx # State global subscription + localStorage
│   ├── lib/
│   │   └── bidang.ts              # Sumber data bidang & tahun
│   └── middleware.ts              # Security headers + anti-hotlink
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## Cara kerja akses konten

| Kondisi              | Hasil                                       |
| -------------------- | ------------------------------------------- |
| Tahun ≥ 2024         | PDF langsung tampil (gratis)                |
| Tahun < 2024, free   | PremiumGate ditampilkan + SubscriptionModal |
| Tahun < 2024, premium| PDF tampil                                  |

Logika di tiga lapis:

1. **`TahunClient.tsx`** — conditional rendering: tampilkan `PDFViewer` atau `PremiumGate` berdasarkan `isTahunGratis(tahun) || isSubscribed`.
2. **`/api/pdf/[bidang]/[tahun]`** — validasi akses sebelum membaca file. Premium content butuh cookie `curieus_sub=active`.
3. **`middleware.ts`** — security headers global + cek referer untuk mencegah hotlinking PDF dari domain lain.

## Hardening PDF Viewer

Yang sudah diterapkan di `PDFViewer.tsx`:

- PDF di-fetch sebagai `ArrayBuffer` dari API route, **tidak pernah** jadi URL yang bisa di-save.
- Render via `react-pdf` ke `<canvas>` (bukan `<iframe>`).
- `renderTextLayer={false}` — tidak ada teks yang bisa di-select/copy.
- Watermark diagonal di atas setiap halaman.
- Disable: context menu, drag, text selection, keyboard shortcut (Ctrl+S/P/U/A/C).
- `@media print` — sembunyikan seluruh konten saat user mencetak.
- Tidak ada tombol download/print/rotate/zoom di UI.
- Server response: `Content-Disposition: inline`, `Cache-Control: no-store`.

## Batasan & catatan jujur

Tidak ada DRM 100% di browser. Yang sudah diterapkan menahan **user biasa**, bukan attacker yang bersedia membuka DevTools. Untuk perlindungan lebih kuat:

1. **Per-user watermark** — sisipkan email pelanggan di watermark sehingga PDF yang bocor bisa dilacak ke akun tertentu.
2. **Signed URL berumur pendek** — token JWT yang expire dalam 60 detik per fetch.
3. **Server-side session yang sebenarnya** — saat ini status premium disimpan di `localStorage` (bisa dimanipulasi). Ganti dengan NextAuth/Iron Session yang menyimpan status di cookie httpOnly server-signed.
4. **Page-by-page streaming** — kirim 1 halaman per request, bukan seluruh PDF sekaligus, untuk membatasi exposure.
5. **Server-side rendering ke gambar** — render PDF jadi PNG di server, kirim gambar ke client. Paling aman, tapi paling mahal.
6. **PrintScreen di OS tidak bisa di-block** dari browser — terima saja keterbatasan ini.

## Mengganti pembayaran mock

`SubscriptionModal.tsx` saat ini langsung memanggil `subscribe()` setelah delay 1.5 detik. Untuk produksi:

1. Pasang Midtrans/Xendit/Stripe.
2. Redirect user ke checkout page.
3. Buat webhook endpoint `/api/webhook/payment` yang dipanggil payment gateway.
4. Webhook memverifikasi signature, lalu set cookie `curieus_sub=active` (httpOnly, signed) berdasarkan user ID.
5. Hapus penggunaan `localStorage` untuk status premium — gunakan session server.

## SEO

- `generateStaticParams` pada halaman bidang & tahun → semua kombinasi di-pre-render saat build.
- `generateMetadata` dinamis → title format: `Pembahasan Soal [Bidang] ONMIPA [Tahun] | curieus`.
- `alternates.canonical` untuk hindari duplicate content.
- OpenGraph tags di semua halaman utama.
