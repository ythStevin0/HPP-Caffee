# HPP Custom Coffee: konteks proyek untuk AI

Baca berkas ini lebih dulu sebelum mengubah apa pun. Perbarui bila ada keputusan baru.

## Tujuan
Kalkulator HPP (harga pokok produksi) untuk **Custom Coffee, Babat, Lamongan**. Owner awalnya mempertimbangkan sistem POS kasir, tetapi biayanya terlalu besar. Kebutuhan sebenarnya hanya **menghitung modal dan harga jual**, mengikuti alur video "Kalkulator HPP Roasting Kopi" (Ruangcerna.id).

Dua bagian aplikasi:
1. **Sangrai:** modal per kg kopi sangrai dan harga jual per kg dan per kemasan.
2. **Minuman:** modal per gelas dari resep dan harga jual otomatis. Harga kopi di resep bisa otomatis memakai modal sangrai sendiri.

Keduanya menghasilkan **catatan kesimpulan** yang bisa disalin atau dibagikan.

## Keputusan yang sudah final (jangan diubah tanpa diminta)
- **Offline total.** Tanpa server, VPS, akun, analitik, atau panggilan jaringan. Data hanya di HP, disimpan di `localStorage` kunci `cc-hpp-v1`.
- **Hanya susut yang dihitung.** Batch gagal dan biji cacat sengaja dihapus. Susut normal 16–18% (awal 17%); di luar itu hanya diberi peringatan.
- **Harga jual = modal + markup 40%** secara awal. Pilihan lain: margin (persen dari harga jual). Dibulatkan ke atas, awal Rp500.
- **Tanpa peran dan PIN, tanpa kasir dan struk.** Itu dibahas sebelumnya (owner/admin dan barista) tetapi sudah di luar cakupan sekarang.
- **Tampilan sederhana, mengutamakan HP.** Layar utama hanya isian yang sering dipakai. Isian jarang dipakai ada di jendela terpisah ("Biaya produksi", "Ukuran kemasan", "Harga bahan"). Penjelasan lewat tombol (i), bukan paragraf.
- Semua teks antarmuka dalam **Bahasa Indonesia**. Angka awal hanyalah contoh, bukan data asli kedai.

## Rumus (`roastCalc`, `price`, `roundUp` di `www/index.html`)
Sangrai:
- `buy = target / (1 - susut)`: green bean yang dibeli (kg)
- kg per biji = `buy × persen komposisi`; biaya green = jumlah (kg × harga/kg)
- `batch = ceil(buy / kapasitas)`; `menit = pemanasan + batch × lama batch`; `jam = menit / 60`
- gas = `jam × pemakaian gas × (harga tabung / isi tabung)`
- listrik = `jam × kW × tarif`; tenaga kerja = `jam × orang × upah/jam`; overhead = `overhead/kg × target`
- `total = green + ongkir + gas + listrik + tenaga kerja + overhead`; `modal/kg = total / target`

Harga:
- markup: `modal × (1 + persen/100)`; margin: `modal / (1 - persen/100)`; lalu bulatkan ke atas.
- kemasan: `modal/kg × gram/1000 + biaya kemasan`, lalu harga yang sama.

Minuman:
- biaya per takaran = `harga beli / jumlah beli`; bila "Kopi sangrai sendiri" aktif, biaya per gram = `modal/kg sangrai / 1000`
- modal menu = jumlah (takaran × biaya per takaran); harga jual otomatis atau manual bila diisi.

**Angka acuan untuk memeriksa perubahan rumus** (data awal, markup 40%, pembulatan Rp500):
- 10 kg, susut 17%: butuh green bean **12,05 kg**, modal **Rp147.919/kg**, jual **Rp207.500/kg**
- Es Kopi Susu: modal **Rp8.050**, jual **Rp11.500**

## Struktur
```text
www/index.html     seluruh antarmuka, hitungan, dan penyimpanan (HTML/CSS/JS biasa, tanpa framework)
src/native.js      jembatan ke Android: menu bagikan, berkas cadangan, tombol back
www/native.js      hasil bundel esbuild dari src/native.js (jangan diedit tangan)
android/           proyek Android hasil Capacitor 8
keystore/          kunci penandatangan APK (jangan dihapus atau diganti sembarangan)
.github/workflows/release-apk.yml   build dan rilis APK otomatis
```

## Perintah
```bash
npm install
npm run sync            # bundel native.js dan salin www/ ke proyek Android
npx cap open android    # buka Android Studio (butuh Node 22, Java 21)
```
Rilis: buat tag `v*` atau jalankan workflow secara manual. APK muncul di GitHub Releases.
Halaman `www/index.html` juga bisa dibuka langsung di browser untuk uji cepat.

## Aturan kerja
- **Data pengguna tidak boleh rusak.** Struktur data di `localStorage` boleh ditambah field, tetapi jangan ubah arti atau hapus field tanpa migrasi dari versi lama.
- **Kunci penandatangan harus tetap sama**, kalau tidak APK baru tidak bisa menimpa yang lama dan data pengguna hilang saat pemasangan ulang.
- Setelah mengubah rumus, **hitung ulang dengan tangan** dan cocokkan dengan angka acuan di atas.
- Tampilan harus muat di layar sempit (360 px) tanpa meluap ke samping. Target sentuh minimal 44 px. Jangan menambah banyak teks di layar utama.
- Jangan menambah dependensi atau framework tanpa alasan kuat. Kesederhanaan adalah tujuan.
- Uang disimpan dan ditampilkan dalam rupiah; tampilkan dengan format `Rp1.234.567`.

## Status dan batasan yang diketahui
- Belum ada tes otomatis untuk rumus. Menambah tes untuk `roastCalc`, `price`, dan `roundUp` adalah langkah yang baik berikutnya.
- Build APK di GitHub Actions dan fitur bagikan/back Android **belum teruji di perangkat asli**.
- Kunci penandatangan ikut tersimpan di repositori. Jangan jadikan repositori publik tanpa mengganti kunci (lihat README).
