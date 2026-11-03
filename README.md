# GS-03 — Gesture Synth: 8 Gestur, Dua Tangan

Sistem instrumen elektronik di browser dengan MediaPipe Hands / Hand Landmarker dan Web Audio API. Tidak memerlukan NPM atau build tool. Dapat di-host di GitHub + Netlify.

## Pemetaan gestur (Key = C; Scale = MAJOR)

| Gerakan tangan | Slot | Tangan kiri: satu nada | Tangan kanan: chord |
|---|---:|---|---|
| Angkat **1 jari** | 1 | C4 | C major: C-E-G |
| Angkat **2 jari** (kecuali pola khusus) | 2 | D4 | D minor: D-F-A |
| Angkat **3 jari** (kecuali pola khusus) | 3 | E4 | E minor: E-G-B |
| Angkat **4 jari** | 4 | F4 | F major: F-A-C |
| Angkat **5 jari** | 5 | G4 | G major: G-B-D |
| **Ibu jari + kelingking** saja | 6 | A4 | A minor: A-C-E |
| **Ibu jari + telunjuk + kelingking** saja | 7 | B4 | B diminished: B-D-F |
| **Telunjuk + kelingking** saja | 8 | C5 | C major satu oktaf lebih tinggi |
| Kepalkan tangan (0 jari) | 0 | Diam | Diam |

Pola khusus diperiksa **sebelum** jumlah jari. Misalnya, dua jari ibu+kelingking dimaknai sebagai slot 6 (A), bukan slot 2 (D).

**Penting:** ketika kontrol KEY atau SCALE diubah, nada/chord akan mengikuti skala terpilih. Agar sesuai tabel C-D-E-F-G-A-B-C, pilih **KEY = C** dan **SCALE = MAJOR**. Pada PENTATONIC, lima nada pertama adalah C-D-E-G-A, lalu berlanjut C-D-E di oktaf atas.

## Fitur

- Webcam dengan pelacakan hingga **dua tangan** dan visualisasi landmark.
- **Kiri**: melodi (satu nada dengan harmonik); **kanan**: chord (3 nada bersamaan).
- Delapan kartu preview nada/chord di bawah kamera; bisa dicoba tanpa webcam.
- Pilihan Key, Scale (Major/Minor/Pentatonic), Wave, Volume, Y-axis untuk mengatur karakter/filter suara.
- Perekaman audio browser maksimal 15 detik.
- Tombol TUKAR KIRI / KANAN jika klasifikasi tangan terbalik.
- 3 frame berturut-turut untuk stabilisasi gestur.

## Cara deploy (GitHub + Netlify)

1. Upload **index.html** dan **netlify.toml** ke **root** repo GitHub yang dipakai Netlify. README opsional.
2. Hapus konfigurasi lama `package.json`, `package-lock.json`, dan folder `scripts/` jika masih ada dari versi terdahulu; versi ini tidak menggunakan NPM.
3. Commit/push. Konfigurasi `netlify.toml` memublikasikan root repository `.`.
4. Tunggu status deploy sukses di Netlify dan buka situs HTTPS.
5. Hard refresh dengan `Ctrl + Shift + R`, klik **START CAMERA + SOUND**, beri izin webcam.
6. Pilih **KEY = C** dan **SCALE = MAJOR** untuk menguji tabel di atas.

## Cara uji

- Pertama, klik tombol preview **L: A4**, **R: Am**, **L: B4**, **R: Bdim**, **L: C5**, **R: C ↑** agar yakin sound engine bekerja.
- Tampilkan kedua tangan secara utuh ke kamera, cukup terang, dan pisahkan jari yang diangkat.
- Jangan buka jari tengah/manis ketika membuat salah satu dari tiga gestur khusus.
- Lihat status kiri/kanan dan kartu yang menyala untuk mengecek hasil pengenalan.
- Jika angka/pola sering salah, coba jaga tangan menghadap kamera, naikkan pencahayaan, dan lakukan gerakan lebih lambat.

## Implementasi dan catatan

Versi MediaPipe tetap **0.10.35** dan mengambil asset MediaPipe dari CDN (unpkg atau jsDelivr). File model diambil dari URL resmi Google. Butuh internet saat pemuatan model, meskipun tidak ada NPM/build saat deploy.

File JavaScript telah diperiksa sintaksnya, serta fungsi pemetaan gestur dan nada/chord diuji melalui simulasi fungsi. **Belum diuji langsung dengan webcam atau perangkat audio fisik di komputer pengguna**.
