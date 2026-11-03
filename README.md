# GS-01 Gesture Synth — perbaikan MediaPipe versi 0.10.35

## Akar masalah
Versi `@mediapipe/tasks-vision@0.10.22` di proyek lama tidak diterbitkan sebagai versi stabil di NPM. Ini memicu 404 saat import CDN maupun `npm install` pada Netlify.

## Cara deploy ke GitHub + Netlify
1. Ganti seluruh file situs lama dengan **index.html** dan **netlify.toml** dari direktori ini di root repo.
2. Hapus `package.json`, `package-lock.json`, dan folder `scripts` dari versi sebelumnya bila masih ada.
3. Pastikan Netlify terhubung dengan branch dan root folder yang berisi `index.html` baru. Publikasi folder `.` tanpa NPM.
4. Commit, lalu deploy ulang (Clear cache dan deploy site bila tersedia).
5. Kunjungi HTTPS situs, lakukan hard refresh `Ctrl+Shift+R`, klik START CAMERA + SOUND.

Versi ini menggunakan `@mediapipe/tasks-vision@0.10.35` dari jsDelivr/unpkg (dua alternatif). Jika CDN diblokir, pesan error sekarang akan menampilkan **rincian per sumber**. Kamera hanya dibuka sesudah model siap.

## Diagnose bila masih bermasalah
- Buka DevTools Chrome (F12) > Network, klik START. Filter `mjs`, `wasm`, `task`.
- 404 = file tidak ada; `ERR_BLOCKED_BY_CLIENT` = ekstensi/ad blocker; CSP/CORS atau 403 = pengaturan jaringan atau server.
- Jika kedua CDN benar-benar diblokir, gunakan pendekatan self-host aset MediaPipe via build lokal / repository.

**Nota:** file telah diuji struktur dan sintaks, belum diuji pada webcam/Netlify di lingkungan pengguna.
