# Tes Kepribadian, Warna & Kacamata

Situs statis tanpa build dan tanpa dependensi.

- `index.html` : tes kepribadian dan laporan karier
- `warna.html` : cek warna dan gaya dari foto
- `kacamata.html` : saran bingkai kacamata dari bentuk wajah

- `laporan.html` : laporan gaya 17 halaman dari foto

## Menjalankan lokal
    python3 -m http.server 8000

Deteksi wajah di `kacamata.html` memakai MediaPipe (folder `vendor/`) dan
hanya jalan lewat server (lokal atau Vercel), bukan file yang dibuka langsung.

## Tes
    node test.js

## Deploy ke Vercel
Lewat CLI (butuh Node versi terbaru dan akun Vercel), dari folder ini:

    npx vercel          # pratinjau
    npx vercel --prod   # produksi

Atau unggah folder ini ke repositori Git, lalu impor di dashboard Vercel
dengan Framework Preset "Other", tanpa Build Command dan Output Directory.
