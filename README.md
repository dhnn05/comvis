# GS-01 Gesture Synth — Netlify/GitHub fix

Versi ini mempertahankan UI dan kontrol musik GS-01. Perbaikan utama: browser tidak lagi memuat MediaPipe dari `https://cdn.jsdelivr.net/.../+esm`. Ketika deploy, Netlify menginstal `@mediapipe/tasks-vision` melalui npm dan menyalin **vision_bundle.mjs**, **WASM**, dan (jika berhasil) **model tangan** ke folder website sendiri.

## Deployment via GitHub + Netlify

1. Salin **seluruh isi folder** ini ke **root repo GitHub** yang terhubung ke Netlify:
   - `index.html`
   - `package.json`
   - `netlify.toml`
   - `scripts/build.mjs`
2. Commit / push ke branch yang dipakai Netlify.
3. Netlify otomatis menjalankan build `npm run build` dan mempublikasikan folder `dist` melalui `netlify.toml`.
4. Di Netlify, buka **Deploys** dan tunggu deploy sukses (log build harus menyebut `MediaPipe JavaScript dan WASM berhasil disalin`).
5. Buka URL Netlify (`https://...netlify.app`) dan refresh keras (`Ctrl+Shift+R`), izinkan kamera, lalu klik **START CAMERA + SOUND**.

## Cara mengecek asset terdeploy

Ganti `https://NAMA-SITUS.netlify.app` dengan alamat situsmu:
- `https://NAMA-SITUS.netlify.app/mediapipe/vision_bundle.mjs`
- `https://NAMA-SITUS.netlify.app/mediapipe/wasm/vision_wasm_internal.wasm`
- `https://NAMA-SITUS.netlify.app/mediapipe/hand_landmarker.task` (tersedia jika unduhan build berhasil)

Dua URL pertama **harus bisa diakses**. Jika 404, lihat log deploy dan pastikan folder `dist` dipublikasikan; jangan upload `index.html` saja.

## Menguji lokal

Instal Node.js 20+ lalu jalankan:

```
npm install
npm run build
npx serve dist
```

Buka alamat `localhost` yang muncul. Perintah `python -m http.server` pada **root source** tidak cukup, karena folder `mediapipe/` baru dibuat oleh build di dalam `dist`.

## Catatan

- File `hand_landmarker.task` diunduh saat build dari URL resmi Google. Jika tidak tersedia saat build, program otomatis menggunakan URL resmi tersebut ketika browser membuka halaman.
- Aktifkan HTTPS dan izin kamera. Netlify menyediakan HTTPS pada subdomain `*.netlify.app`.
- Library audio tetap berbasis Web Audio API dan tidak membutuhkan CDN.
