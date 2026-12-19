# PirateCapt: landing page

Landing page marketing untuk PirateCapt. Dibuat dengan [Astro](https://astro.build) sebagai situs statis: hasil build-nya hanya `index.html`, satu file CSS, dan satu file JS kecil, tanpa library berat.

Alamat online: https://piratecapt.github.io/main_ship/

## Menjalankan di laptop

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:4321/main_ship/ di browser.

Untuk membuat versi siap-upload:

```bash
npm run build
```

Hasilnya ada di folder `dist/`, dan bisa di-host di mana saja (GitHub Pages, Netlify, Vercel, Firebase Hosting).

## Deploy

Setiap push ke branch `main` otomatis di-build dan dipublikasikan ke GitHub Pages lewat `.github/workflows/deploy.yml`. Syaratnya, di **Settings → Pages** pada repo, bagian **Source** harus diatur ke **GitHub Actions**.

Kalau nanti pindah ke domain sendiri atau ke host lain, ubah `site` dan hapus `base` di `astro.config.mjs`.

## Struktur file

| File | Isi |
|---|---|
| `src/pages/index.astro` | Struktur halaman (HTML) |
| `src/styles/styles.css` | Semua tampilan, termasuk tema terang/gelap |
| `src/scripts/main.js` | Semua teks ID/EN, ganti bahasa, ganti tema, menu mobile, form |
| `src/components/Icon.astro` | Ikon outline Tabler, ditanam sebagai SVG saat build |
| `src/components/HeroScene.astro` | Ilustrasi hero low-poly beranimasi (kapal, kapten, ombak), SVG murni |
| `src/components/SeaDivider.astro` | Pembatas ombak antar bagian |
| `src/layouts/Base.astro` | `<head>`, meta tag, dan script kecil anti-kedip tema |
| `src/pages/kebijakan-privasi/index.astro` | Halaman kebijakan privasi (masih placeholder) |

## Placeholder yang harus diisi sebelum launch

| Apa | Di mana |
|---|---|
| Lama masa coba `[X]` | `CONFIG.trialDays` di `src/scripts/main.js` (otomatis dipakai di semua teks ID dan EN) |
| Harga `[HARGA]` | `CONFIG.price` di `src/scripts/main.js` |
| Ilustrasi langkah (kotak bergaris putus-putus) | Cari `illo-placeholder` di `src/pages/index.astro`: 3 di "Cara berlayar". Ganti dengan `<img>` yang punya `alt`. Ilustrasi hero sudah jadi (`HeroScene.astro`). |
| Link Instagram dan TikTok | Konstanta `SOCIAL` di bagian atas `src/pages/index.astro` |
| Testimoni | Isi dua kartu di bagian "Testimoni" di `src/pages/index.astro`, lalu ubah `TESTIMONIALS_HIDDEN` menjadi `false`. Pakai testimoni asli saja, dengan izin pemiliknya. |
| Kebijakan privasi | `src/pages/kebijakan-privasi/index.astro`. Wajib diisi (UU PDP) sebelum mengumpulkan data sungguhan. |

## Menyambungkan form

Semua form (daftar coba gratis dan waitlist ebook/workshop) memanggil satu fungsi, `submitLead({ name, contact, source })`, di `src/scripts/main.js`. Saat ini fungsi itu baru mencatat data ke console browser. Ganti isinya (ada komentar `// TODO: connect to email/WA provider`) supaya mengirim data ke layanan email atau WhatsApp. Kalau pengiriman gagal, buat fungsinya melempar error, supaya pengunjung melihat pesan "gagal kirim".

Nilai `source`: `trial` (form utama), `ebook`, dan `workshop`.

## Bahasa dan tema

- Semua teks ada di objek `copy` (`id` dan `en`) di `src/scripts/main.js`. Elemen HTML menunjuk ke teksnya lewat atribut `data-i18n`.
- Bahasa default Indonesia, kecuali bahasa browser pengunjung berawalan `en`. Pilihan pengunjung disimpan di `localStorage` (`pc-lang`).
- Tema default mengikuti pengaturan perangkat. Pilihan pengunjung disimpan di `localStorage` (`pc-theme`). Semua warna ada sebagai CSS custom properties di bagian atas `styles.css`.

## Animasi

- Hero: adegan low-poly SVG dengan ombak, kapal yang terombang-ambing, bendera berkibar, uap kopi, awan, dan burung camar. Siang di tema terang, malam berbintang di tema gelap.
- Pembatas ombak antar bagian, kapal kecil di bawah header yang bergerak sesuai posisi scroll, kartu yang muncul pelan saat di-scroll, dan garis rute antar langkah.
- Semua animasi berhenti total kalau pengunjung memilih "kurangi gerakan" di pengaturan perangkatnya, dan otomatis dijeda saat bagiannya tidak terlihat di layar (hemat baterai).
- Tanpa library animasi: hanya CSS dan sedikit JavaScript di `main.js` (`initMotion`).
