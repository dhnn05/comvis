# GS-01 Gesture Synth — Netlify Static Fix

Versi sederhana tanpa `package.json`, lockfile, maupun npm build. Halaman tetap memakai MediaPipe Hand Landmarker, dengan dua CDN fallback (`unpkg` dan `jsDelivr`) untuk file `vision_bundle.mjs` dan WASM. Audio disintesis di browser.

## Update repo GitHub yang SAMA
1. **Hapus file lama** di root repository: `package.json`, `package-lock.json` (jika ada), `yarn.lock`, `pnpm-lock.yaml`, dan folder `scripts/` (yang berisi `build.mjs`). File/folder tersebut tidak dipakai lagi.
2. **Ganti** `index.html` dengan file dalam ZIP ini dan **ganti** `netlify.toml`.
3. Pastikan `index.html` dan `netlify.toml` berada **di root repository**, bukan dalam subfolder yang baru.
4. Commit. Di Netlify, buka **Deploys > Trigger deploy > Clear cache and deploy site** (jika tersedia), atau deploy commit baru.
5. Netlify harus memublikasikan root (`publish = "."`) tanpa `npm install`. Jika pengaturan base directory dan build command di dashboard berkonflik, gunakan base directory root, build command `echo Static site ready`, publish `.`.

## Pengujian
- Buka situs Netlify dengan HTTPS.
- Klik `START CAMERA + SOUND` dan izinkan kamera.
- Jika model gagal, buka DevTools (F12) > Console/Network. Lihat apakah `unpkg.com` dan `cdn.jsdelivr.net` dapat diakses. Website ini **masih memerlukan internet saat pertama kali memuat MediaPipe**.
- Ini memperbaiki kegagalan tahapan instalasi Netlify, bukan jaminan semua jaringan dapat membuka CDN.

## Diagnosis jika gagal lagi
Kirim log deploy **15-30 baris sebelum** `dependency_installation script returned non-zero exit code: 1`. Baris itu yang memperlihatkan penyebab sesungguhnya. Jika CDN tidak bisa dimuat di browser, opsi paling stabil adalah mengunduh asset MediaPipe dan menyimpannya secara lokal di repository.
