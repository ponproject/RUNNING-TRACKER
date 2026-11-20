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

## Pengingat latihan (H-1)
Di Profil ada kartu Pengingat Latihan.
- Ingatkan sehari sebelumnya: aktifkan saklar, izinkan notifikasi, lalu pilih jam pengingat (bawaan 19:00).
- Notifikasi dari app muncul saat app dibuka setelah jam pengingat. Di Android (app terpasang), kadang juga muncul di latar belakang.
- Unduh Kalender (.ics): paling andal. Buka file yang terunduh dengan aplikasi Kalender HP, maka tiap latihan punya pengingat sehari sebelumnya pada jam yang kamu pilih. Kalau rencana berubah, unduh dan buka ulang file-nya.
- iPhone: notifikasi web hanya jalan kalau app sudah ditambahkan ke Layar Utama (iOS 16.4 ke atas), dan tidak ada notifikasi latar belakang. Pakai kalender untuk pengingat yang pasti.
- Upload ulang `index.html` dan `sw.js` (keduanya berubah) ke GitHub.

## Kalau ChatGPT mengubah program
Di Profil ada kartu Perubahan Program dari ChatGPT.
1. Tekan Salin prompt perubahan, tempel di chat ChatGPT. ChatGPT membalas dengan JSON yang hanya berisi minggu yang berubah.
2. Tempel hasilnya di kotak kartu itu, lalu tekan Terapkan Perubahan. Hanya minggu yang disebut yang diganti; minggu lain dan catatan lari tetap.
3. Kalau sesi besok ikut berubah setelah pengingat terkirim, app mengirim notifikasi lagi dengan judul "Diubah, besok: ..." (setelah jam pengingat).
4. Notifikasi lama tidak bisa ditarik, dan kalender tidak ikut berubah sendiri. Untuk kalender: hapus kalender PONPROJ RUNNING yang lama, lalu unduh dan buka ulang file .ics (paling bersih kalau diimpor ke kalender baru bernama sama).

## Jadwal vs realisasi
- Dashboard, kartu Latihan Hari Ini: ring persentase, jarak jadwal vs realisasi, serta panel Jadwal dan Realisasi berdampingan (pace, zona), plus durasi, Avg HR, dan RPE. Siap di-screenshot.
- Lari di luar rencana (jarak lebih jauh dari jadwal, hari Rest, atau hari tanpa sesi) tetap tercatat dengan jarak sebenarnya dan diberi tanda "di luar rencana".
- Sesi dianggap Selesai kalau jaraknya minimal 80% dari rencana, kalau kurang tampil Sebagian.
- Formulir Catat punya isian Zona (opsional) untuk realisasi zona.

## Tema dan warna
Di Profil ada tiga tema: Aurora (latar gelap dengan kartu berpendar), Obsidian Black (gelap polos), dan Clean Light Glass (terang dengan kartu kaca). Di bawahnya ada 10 pasangan warna plus warna kustom. Pendar Aurora mengikuti pasangan warna yang dipilih. Tema lama (Kaca iOS, Midnight, Forest, Plum, AMOLED) diganti otomatis ke Aurora.

## Jadwal terealisasi dikunci
Sesi yang tanggalnya sudah punya catatan lari tidak ikut berubah saat kamu menempel rencana baru atau menerapkan perubahan dari ChatGPT: jarak, pace, zona, dan catatan jadwalnya tetap seperti semula, jadi perbandingan Jadwal vs Realisasi tidak bergeser. Kotak catatan di kartu Latihan Hari Ini selalu berisi catatan dari jadwal, bukan catatan lari. Catatan lari ada di Riwayat Lari dan detail sesi di tab Program. Untuk mengizinkan perubahan, hilangkan centang "Kunci sesi yang sudah terealisasi" di kartu Perubahan Program.

Kotak Catatan jadwal di kartu Latihan Hari Ini berupa dropdown: tertutup secara bawaan, ketuk untuk membuka ke bawah.

## Backup ke file, zona otomatis, dan bagikan gambar
- Profil, Backup & Data: Simpan Backup ke File (.json) dan Pulihkan dari File. Tidak ada pengingat backup di Dashboard.
- Zona tidak dipilih manual lagi. Zona dihitung dari Avg HR terhadap HR maksimal (isi di Profil, atau otomatis dari Max HR tertinggi yang tercatat): Zona 1 di bawah 60%, Zona 2 60-69%, Zona 3 70-79%, Zona 4 80-89%, Zona 5 90% ke atas.
- Bagikan sebagai gambar: tombol di kartu Latihan Hari Ini dan ikon bagikan di Riwayat Lari. Pilih model (Ring, Statistik, Jadwal vs Realisasi, Lencana ringkas), warna teks, ukuran (Kartu atau Story 9:16), dan watermark. Hasilnya PNG transparan.

## Tema dropdown dan opsi gambar bagikan
- Profil: tema dipilih lewat dropdown (Aurora dengan 10 warna, Obsidian Black, Clean Light Glass). Warna aksen untuk Obsidian dan Light juga dropdown.
- Bagikan sebagai gambar: model baru Kartu Dashboard dan Poster, pilihan Latar (Tema atau Transparan), ukuran Kartu, Story 9:16, atau Kotak 1:1, dan opsi menyembunyikan Avg HR dan RPE. Latar Tema memakai tampilan tema yang sedang aktif.

## Strength Training (hanya jadwal)
- Sesi strength cukup `{"day":4,"type":"strength","title":"Strength Training","km":0}`. Tidak ada daftar gerakan, durasi, atau catatan, dan tidak perlu dicatat.
- Di kartu Perubahan Program ada kotak centang "Minta jadwal Strength Training" (1x sampai 3x per minggu). Kalau dicentang, prompt yang disalin meminta ChatGPT menaruh sesi strength di hari yang sebelumnya Rest dan menulis semua sesi minggu itu.
- Dashboard dan Program menampilkan "Sesi Strength Training" dengan ikon dumbbell. Kalau kamu tetap lari di hari itu, lari tercatat sebagai di luar rencana.

## Format JSON ringkas, bagian-bagian, dan JSON terpotong
- Prompt rencana dan prompt perubahan sekarang meminta format ringkas: satu baris per minggu, sesi cukup day, type, km, pace (judul dan zona dilengkapi otomatis oleh app). Program panjang dibagi menjadi blok maksimal 6 minggu (BAGIAN 1/3, 2/3, ...).
- Tempel bagian satu per satu atau sekaligus di kotak yang sama. Bagian pertama memuat startDate, bagian berikutnya cukup {"weeks":[...]} dan digabung otomatis berdasarkan nomor minggu.
- Di bawah kotak tempel ada info "Terbaca N minggu". Kalau JSON terpotong, app membaca minggu yang lengkap dan memberi tahu minggu berikutnya yang perlu diminta ke ChatGPT.
- Tombol "Tempel dari clipboard" menempel isi clipboard sekali ketuk. Isi kotak rencana sekarang juga ditulis ringkas, satu baris per minggu.
