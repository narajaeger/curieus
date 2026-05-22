import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { isTahunGratis, isValidTahun, getBidang } from "@/lib/bidang";

// CATATAN KEAMANAN PENTING:
// Saat ini, validasi premium di server route ini bersifat MOCK karena
// SubscriptionContext disimpan di localStorage (client-only). Untuk produksi:
//   1. Ganti dengan session cookie (NextAuth/Iron Session/Clerk).
//   2. Cek subscription di DB sebelum mengirim buffer.
//   3. Pertimbangkan signed URL berumur pendek + per-user watermark.
// Header yang dipakai di sini ("x-curieus-sub") HANYA simulasi — di produksi
// validasi WAJIB memakai server-side session, jangan header dari client.

export async function GET(
  req: NextRequest,
  { params }: { params: { bidang: string; tahun: string } }
) {
  const tahunNum = Number(params.tahun);
  const bidang = getBidang(params.bidang);

  if (!bidang || !isValidTahun(tahunNum)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  // Validasi akses
  if (!isTahunGratis(tahunNum)) {
    // SIMULASI: header ini di-set oleh client setelah "berlangganan".
    // Di produksi, ganti dengan: const session = await getSession();
    const subHeader = req.headers.get("x-curieus-sub");
    const cookieSub = req.cookies.get("curieus_sub")?.value;
    const subscribed = subHeader === "active" || cookieSub === "active";

    if (!subscribed) {
      return new NextResponse("Payment Required", { status: 402 });
    }
  }

  // Mapping ke file di disk. Path dibangun aman: hanya pakai param yang
  // sudah lolos validasi enum, jadi tidak ada risiko path traversal.
  const filePath = path.join(
    process.cwd(),
    "public",
    "pdfs",
    bidang.slug,
    `${tahunNum}.pdf`
  );

  try {
    const buf = await readFile(filePath);
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="curieus-${bidang.slug}-${tahunNum}.pdf"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("File belum tersedia", { status: 404 });
  }
}
