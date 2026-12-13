# HPP Custom Coffee

Kalkulator HPP (modal) untuk Custom Coffee Babat, Lamongan. Aplikasi Android yang berjalan **sepenuhnya offline**: tanpa server, tanpa VPS, tanpa internet. Semua data tersimpan di HP.

- **Sangrai:** target kg, biji campuran, susut, biaya gas/listrik/tenaga/overhead, modal dan harga jual per kg, serta per kemasan.
- **Minuman:** harga bahan, resep per menu, modal dan harga jual otomatis (markup atau margin).
- **Catatan kesimpulan** yang bisa disalin atau dikirim lewat menu bagikan (WhatsApp, dll).
- **Cadangan data** ke berkas lewat menu bagikan, dan dimuat lagi dari berkas.

## Merilis APK (tanpa Android Studio)

APK dibangun otomatis oleh GitHub Actions (`.github/workflows/release-apk.yml`).

1. Unggah proyek ini ke repositori GitHub.
2. Buat rilis dengan salah satu cara:
   - tekan **Actions → Rilis APK Android → Run workflow**, isi tag misalnya `v1.0.0`; atau
   - buat tag: `git tag v1.0.0 && git push origin v1.0.0`.
3. Tunggu sekitar 5 sampai 10 menit. APK muncul di halaman **Releases** dengan nama `hpp-custom-coffee-v1.0.0.apk`.

## Memasang di HP

1. Buka halaman Releases di HP, unduh berkas `.apk`.
2. Saat diminta, izinkan pemasangan dari sumber ini (Pengaturan Android, "Pasang aplikasi tidak dikenal").
3. Buka berkasnya lalu pasang.

## Memperbarui

Rilis versi baru dengan tag yang lebih baru (misalnya `v1.0.1`), unduh APK-nya, lalu **pasang menimpa** yang lama. **Jangan hapus aplikasi lebih dulu**, karena data ikut terhapus. Penimpaan hanya berhasil karena semua APK memakai kunci yang sama (`keystore/hpp.keystore`).

Sebelum memperbarui, simpan cadangan lewat Pengaturan (ikon roda gigi), lalu Simpan.

## Catatan keamanan kunci

`keystore/hpp.keystore` sengaja ikut disimpan di repositori supaya pembaruan bisa menimpa versi lama. Kata sandinya tertulis di `android/app/build.gradle`. Ini cukup untuk alat internal yang dipasang sendiri di HP owner. Kalau repositori dibuat publik atau aplikasinya akan dibagikan luas, buat kunci baru, simpan di GitHub Secrets, dan ubah `signingConfigs` di `build.gradle`. Mengganti kunci berarti aplikasi lama harus dihapus dulu, jadi simpan cadangan sebelumnya.

## Pengembangan lokal

Butuh Node.js 22, Java 21, dan Android Studio.

```bash
npm install
npm run sync          # bundel native.js dan salin www/ ke proyek Android
npx cap open android  # buka di Android Studio
```

Halaman utama ada di `www/index.html` (HTML, CSS, dan JavaScript biasa, tanpa framework). Jembatan ke fitur Android ada di `src/native.js`. Halaman juga bisa dibuka langsung di browser untuk uji cepat.

## Struktur

```text
www/index.html         kalkulator (seluruh antarmuka dan hitungan)
src/native.js          menu bagikan, berkas cadangan, tombol back (dibundel ke www/native.js)
android/               proyek Android hasil Capacitor
keystore/              kunci penandatangan APK
.github/workflows/     build dan rilis APK otomatis
```
