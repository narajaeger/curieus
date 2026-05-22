"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Worker pdf.js disajikan lokal (disalin dari node_modules via next.config.js)
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

type Props = {
  /** Endpoint API yang mengembalikan PDF sebagai ArrayBuffer */
  src: string;
  /** Watermark text — biasanya email/ID user agar leak bisa dilacak */
  watermark?: string;
};

export default function PDFViewer({ src, watermark = "curieus.id" }: Props) {
  const [pdfData, setPdfData] = useState<{ data: Uint8Array } | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [width, setWidth] = useState(800);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fetch PDF sebagai blob → ArrayBuffer (tidak pernah jadi URL yang bisa di-save)
  useEffect(() => {
    let cancelled = false;
    const ctrl = new AbortController();

    (async () => {
      try {
        const res = await fetch(src, {
          signal: ctrl.signal,
          credentials: "same-origin",
        });
        if (!res.ok) throw new Error(`Gagal memuat PDF (${res.status})`);
        const buf = await res.arrayBuffer();
        if (!cancelled) {
          // react-pdf menerima { data: Uint8Array }
          setPdfData({ data: new Uint8Array(buf) });
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Gagal memuat PDF");
        }
      }
    })();

    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, [src]);

  // Adaptive width
  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setWidth(Math.min(containerRef.current.clientWidth - 32, 900));
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Hardening: blokir keyboard shortcut umum untuk save/print
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ["s", "p", "u", "a", "c"].includes(k)) {
        e.preventDefault();
      }
      // PrintScreen tidak benar-benar bisa diblokir di semua OS, tapi
      // setidaknya hapus clipboard untuk mempersulit
      if (k === "printscreen") {
        navigator.clipboard?.writeText("").catch(() => {});
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative select-none"
      // Disable context menu (klik kanan → save as)
      onContextMenu={(e) => e.preventDefault()}
      // Disable drag (drag image keluar window)
      onDragStart={(e) => e.preventDefault()}
      // CSS layer untuk mempersulit print
      style={{ WebkitUserSelect: "none", userSelect: "none" }}
    >
      <Document
        file={pdfData}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        onLoadError={(e) => setError(e.message)}
        loading={
          <div className="flex h-96 items-center justify-center text-slate-500">
            Memuat dokumen...
          </div>
        }
        // Matikan worker eksternal yang bisa di-intercept
        options={{
          // larang pdf.js menulis console terlalu verbose
          verbosity: 0,
        }}
      >
        <div className="relative mx-auto" style={{ width }}>
          <Page
            pageNumber={pageNumber}
            width={width}
            // Matikan layer yang memudahkan select/copy text
            renderTextLayer={false}
            renderAnnotationLayer={false}
            className="shadow-lg"
          />
          {/* Watermark diagonal — menyulitkan screenshot bersih */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <div
              className="select-none text-6xl font-bold text-slate-900/10"
              style={{ transform: "rotate(-30deg)" }}
            >
              {watermark}
            </div>
          </div>
        </div>
      </Document>

      {/* Kontrol navigasi minimal: hanya prev/next + counter (TIDAK ada download/print/zoom) */}
      {numPages > 0 && (
        <div className="sticky bottom-4 mx-auto mt-6 flex w-fit items-center gap-3 rounded-full border border-slate-200 bg-white/95 px-4 py-2 shadow-lg backdrop-blur">
          <button
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            disabled={pageNumber <= 1}
            className="rounded-full px-3 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Sebelumnya
          </button>
          <span className="text-sm text-slate-600">
            Hal {pageNumber} / {numPages}
          </span>
          <button
            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
            disabled={pageNumber >= numPages}
            className="rounded-full px-3 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Selanjutnya →
          </button>
        </div>
      )}

      {/* Style global anti-print untuk halaman ini */}
      <style jsx global>{`
        @media print {
          body * {
            display: none !important;
          }
          body::after {
            content: "Konten dilindungi. Pencetakan tidak diizinkan.";
            display: block !important;
            padding: 2rem;
            font-family: sans-serif;
          }
        }
      `}</style>
    </div>
  );
}
