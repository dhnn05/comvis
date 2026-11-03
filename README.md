# GS-04 — Gesture Synth: perbaikan deteksi ibu jari

Versi ini **mempertahankan** GS-03 (8 gestur, dua tangan, nada dan chord, recording, key/scale/waveform/filter/volume), tetapi memperbaiki deteksi ibu jari yang sebelumnya sering terbaca tertutup.

## Perbaikan

- Menghapus syarat lama `distance(thumbTip, middleMCP) > distance(thumbMCP, middleMCP) * 1.25` yang terlalu ketat.
- Mengukur posisi ibu jari relatif terhadap sumbu sisi telapak tangan (landmark 5 ke 17) dengan aspek rasio kamera yang dikoreksi.
- Mengurangi batas sudut sendi ibu jari serta membuatnya bisa disesuaikan menggunakan **SENSITIVITAS IBU JARI** (default 65).
- Menggunakan histeresis kecil untuk membantu menjaga status ibu jari saat bergerak.
- Menampilkan status langsung **IBU, TEL, TGH, MNS, KEL** untuk tangan kiri dan kanan. `1` = jari terbuka, `0` = jari tertutup.
- Tiga kombinasi gestur khusus tetap diperiksa sebelum penghitungan jumlah jari.

## Pengujian pertama

1. Pilih **KEY: C** dan **SCALE: MAJOR**.
2. Mulai kamera dengan `START CAMERA + SOUND`.
3. Tunjukkan satu tangan menghadap kamera, dengan ibu jari dibentangkan sedikit ke luar telapak.
4. Periksa label di atas video. Untuk lima jari terbuka, harus tampil `IBU:1 TEL:1 TGH:1 MNS:1 KEL:1` => **G**.
5. Untuk gestur B: ibu jari + telunjuk + kelingking; jari tengah dan manis terlipat. Harus tampil `IBU:1 TEL:1 TGH:0 MNS:0 KEL:1` => **B** / **Bdim**.
6. Untuk gestur A: ibu jari + kelingking => **A** / **Am**.
7. Untuk C tinggi: telunjuk + kelingking, **ibu jari terlipat** => **C tinggi**.

**Jika ibu jari masih terbaca `0` ketika sudah terbuka:** naikkan slider sensitivitas dari 65 ke sekitar 75–85. **Jika terbaca `1` saat sudah ditutup:** turunkan ke sekitar 45–55. Pencahayaan dan orientasi telapak berpengaruh; pastikan seluruh tangan terlihat.

## Deploy di GitHub + Netlify

Ganti `index.html` dan `netlify.toml` pada root repository dari versi sebelumnya; commit/push. Struktur:

```
index.html
netlify.toml
README.md   # opsional
```

Tidak memerlukan NPM atau build tambahan. Setelah deploy sukses, lakukan hard refresh `Ctrl + Shift + R`.

## Validasi

- Sintaks JavaScript lolos pemeriksaan Node.
- UI HTML diuji dirender pada Chromium (desktop dan mobile).
- Logika pengenalan diuji pada pose landmark **simulasi**, termasuk 7 gestur dasar dan 56 variasi rotasi/mirroring.
- **Belum ada pengujian langsung pada webcam pengguna**; akurasi dengan berbagai pose tangan harus diverifikasi pada browser dan perangkat sebenarnya.
