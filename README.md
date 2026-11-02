# PONPROJ RUNNING

Aplikasi satu halaman (tanpa build). Isi folder ini:
index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png

## Deploy di Vercel (sama seperti sebelumnya)
1. Di repository GitHub, upload kelima file di atas ke bagian paling atas (bukan di dalam folder). File lama dengan nama sama akan diganti.
2. Kalau repository lama masih berisi folder `app`, `public`, dan `package.json` dari versi Next.js, hapus semuanya. Kalau tidak, Vercel masih mencoba build versi lama.
3. Commit. Vercel deploy ulang otomatis, lalu buka alamat Vercel-mu.

## Pasang di HP
Android (Chrome): menu titik tiga, lalu Instal aplikasi.
iPhone (Safari): tombol Bagikan, lalu Tambah ke Layar Utama.
Harus lewat alamat https (alamat Vercel).

## Cadangan
Data tersimpan di browser HP. Di tab Profil, bagian Backup & Data, tekan Salin Data Backup secara berkala.
