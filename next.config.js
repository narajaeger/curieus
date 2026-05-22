const fs = require("fs");
const path = require("path");

// Salin pdf.worker ke public/ agar tidak bergantung CDN eksternal
const workerSrc = path.join(
  __dirname,
  "node_modules",
  "pdfjs-dist",
  "build",
  "pdf.worker.min.mjs"
);
const workerDest = path.join(__dirname, "public", "pdf.worker.min.mjs");
if (fs.existsSync(workerSrc)) {
  fs.copyFileSync(workerSrc, workerDest);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Header keamanan global agar PDF/asset tidak mudah di-embed di luar
  async headers() {
    return [
      {
        source: "/api/pdf/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Disposition", value: "inline" },
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
        ],
      },
    ];
  },
  webpack: (config) => {
    // pdf.js butuh fallback canvas di node
    config.resolve.alias.canvas = false;
    return config;
  },
};

module.exports = nextConfig;
