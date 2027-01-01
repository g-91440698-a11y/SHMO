# SHMO-TASK-007-REPORT · CP01.06 · 2027-01-01

Chrome 159.0.8154.113 bertetingkap, macOS 27.2.1 ARM64, Apple M1 Metal melalui ANGLE, WebGL 2, DPR emulasi 1. Pelayan Vite pembangunan localhost:5173 dan pratonton localhost:4173. Semua saiz ialah emulasi komputer. Kadar segar semula fizikal tidak disahkan. T01–T15 kekal NOT RUN.

| ID | Kaedah | Sasaran | Hasil sebenar | Bukti tempatan | Status |
|---|---|---|---|---|---|
| BT-01 | npm run dev, strictPort dan lsof | Setempat sahaja | [::1]:5173, sedia 93 ms | Log HTTP | PASS |
| BT-02 | curl dan Chrome Network | HTML 200 dan aset lengkap | Kedua-dua HTML 200, aset 200/304 | Log rangkaian | PASS |
| BT-03 | Konteks, draw dan imej | WebGL aktif | WebGL 2, 1328 × 612, imej jelas | Maklumat WebGL dan imej | PASS |
| BT-04 | Imej dan sempadan geometri | Kubus menyentuh grid | 2 × 2 × 2, y minimum 0 selepas pembetulan | Imej sebelum dan selepas | PASS |
| BT-05 | Periksa perspektif dan matriks | Tiada potongan | Nisbah unjuran sepadan kanvas | Unjuran dan imej | PASS |
| BT-06 | Kod dan imej | Permukaan dan bayang jelas | HemisphereLight dan DirectionalLight dalam kod, sisi dan bayang kelihatan | Imej pelbagai saiz | PASS |
| BT-07 | rAF, draw, imej awal dan akhir | ≥60 s tanpa beku | 90 s berfokus, 21600 draw, maksimum 17.8 ms | Sela bingkai dan imej | PASS |
| BT-08 | Emulasi reduced motion | Putaran berhenti dan bersambung | Dua PNG sama selepas 1.7 s, berbeza apabila normal | Imej gerakan terhad | PASS |
| BT-09 | Tukar saiz berulang | Lima saiz tanpa limpahan mendatar | Perbezaan lebar 0, teks jelas. Landskap perlu tatal menegak untuk nota | Ukuran kanvas dan imej | PASS |
| BT-10 | Chrome Runtime, Log, Network | Tiada ralat luar jangka | Selepas pembetulan tiada ralat, pengecualian atau aset hilang | Log konsol dan rangkaian | PASS |
| BT-11 | WEBGL_lose_context kemudian muat semula | Amaran dan pulih | Mesej Melayu, log kehilangan disengajakan, kubus kembali | Imej kegagalan dan pemulihan | PASS |
| BT-12 | rAF, 1440 × 900, pemanasan ≥5.5 s | Setiap larian ≥55 FPS dan p95 ≤25 ms | 59.998 FPS, p95 17.6/17.7/17.3 ms | Masa bingkai | PASS |
| BT-13 | Binaan dan pratonton | HTTP 200, animasi dan saiz responsif | Kod 0, 116 ms, kubus bergerak dan saiz berubah | Imej dan ukuran produksi | PASS |
| BT-14 | Semak PNG sebenar | Tujuh kategori | 17 PNG akhir dan 17 sebelum pembetulan | Inventori imej | PASS |
| BT-15 | SHA-256, Git, semakan teks dan imej | Dokumen terlindung kekal, tiada rahsia atau staging | Dua checksum sepadan, dua commit, indeks bersih | Laporan Task 007 | PASS |

## Sumber dan skop
Keputusan ini berasal daripada ujian sebenar SHMO-TASK-007. Penasihat menyemak teks laporan sahaja. Sebanyak 34 tangkapan skrin dan 10 fail JSON mentah disimpan secara tempatan dan tidak diterbitkan. SHMO-TASK-008 tidak mengulangi ujian pelayar.

## Pembetulan dan pengukuran
Kedalaman 4 dan bilangan segmen pecahan menyebabkan kotak memanjang. Argumen RoundedBoxGeometry dibetulkan kepada (2, 2, 2, 4, 0.09). Ikon data kosong menghapuskan favicon 404. Ujian regresi lulus. Larian awal yang hilang fokus diketepikan. Pemuatan semula Vite menggunakan cache pembangunan. Profil ujian sementara dibuang.

Tiga larian berfokus selama kira-kira 30 saat setiap satu memberikan 59.998 FPS setiap larian (1,800 sela setiap larian, median 16.7 ms). FPS dikira daripada bilangan sela dibahagi masa sebenar dalam saat. P95 menggunakan kedudukan ceil(0.95 × n). Tiada sampel tersembunyi atau tanpa fokus dalam larian diterima.

Saiz paparan emulasi dan kanvas dalam piksel: 1440 × 900 → 1328 × 612, 1280 × 720 → 1178 × 490, 768 × 1024 → 707 × 696, 390 × 844 → 358 × 574 dan 844 × 390 → 776 × 310. Tiada limpahan mendatar. Halaman landskap penuh berukuran 844 × 471.

JavaScript produksi 546,658 bait (gzip 135.24 kB) melebihi ambang amaran 500 kB. WATCH-001 MONITORING. Muatan pertama localhost 45.6 ms, panggilan lukisan pertama 53.4 ms. Tiada ujian pada peranti mudah alih fizikal, Safari atau Firefox. Kadar segar semula fizikal tidak disahkan secara bebas. Latensi paparan fizikal dan prestasi muatan internet sebenar tidak diukur. Prestasi satu kubus tidak menentukan prestasi stadium atau simulasi perlumbaan.
