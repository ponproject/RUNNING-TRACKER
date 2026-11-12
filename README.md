# PawPaw (APK Android)

Pencatat servis dan sparepart motor dengan notifikasi terjadwal yang dihitung ulang setiap KM diperbarui.

## Cara membuat APK
1. Buat repository GitHub (sebaiknya **publik**, supaya tombol "Cek pembaruan" di app bisa jalan), lalu upload **isi** folder ini, termasuk folder `.github`.
2. Buka tab **Actions**, pilih **Build APK**, klik **Run workflow**. Build juga jalan otomatis tiap ada perubahan di branch `main`.
3. Setelah hijau, buka halaman **Releases** di repository, unduh `app-debug.apk`, dan install di HP.
4. Buka PawPaw dan izinkan notifikasi.

## Memperbarui aplikasi
- Ubah `www/index.html`, commit, tunggu build selesai.
- Di HP, buka Profil, ketuk **Cek pembaruan**, lalu unduh dan install APK barunya.
- Kunci tanda tangan dibuat tetap (`debug.keystore`), jadi APK baru terpasang **di atas** yang lama dan datamu tetap ada.
- Hanya sekali: kalau di HP masih ada APK dari build lama (sebelum kunci tetap ini), uninstall dulu karena tanda tangannya beda.

## Notifikasi
Atur per sparepart di tab Pengingat. Supaya tidak telat, atur baterai PawPaw ke "Tidak dibatasi" di pengaturan HP.

## Catatan
- Data tersimpan di HP. Pakai Profil, **Backup data**, sebelum uninstall atau ganti HP.
- **Scan KM:** foto odometer dibaca otomatis di HP (tanpa internet). Hasilnya selalu perlu kamu periksa sebelum disimpan. Foto dari dekat, terang, tanpa pantulan cahaya, dan hanya angka odometer supaya akurat. Kalau tidak terbaca, ketik manual.
- Fitur baca foto menambah ukuran APK sekitar belasan MB.
- Folder `android/` dibuat otomatis saat build.
