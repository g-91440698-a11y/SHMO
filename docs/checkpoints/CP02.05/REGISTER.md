# SHMO · CP02.05 · Daftar ujian blok permulaan

2027-01-02 · TASK-013 · V0.2 dalam pembangunan. Chrome 159.0.8154.113 bertetingkap, macOS 27.2.1 ARM64, Apple M1 melalui ANGLE Metal, WebGL 2 dipercepat perkakasan. DPR 1, paparan 1440 × 900, kanvas 1354 × 648. D = localhost:5173, I = D dengan ?inspect, P = localhost:4173, N = Node 26.14.0. Nombor PNG merujuk inventori tempatan. Penerbitan daftar memerlukan kelulusan berasingan.

| ID | Mod | Kaedah | Sasaran | Hasil | Bukti tempatan | Status |
|---|---|---|---|---|---|---|
| SB-BT01 | D,I | Pantau respons Vite | Semua sumber tersedia | HTTP 200 atau 304 | console.json | PASS |
| SB-BT02 | D,I | Periksa konteks dan stadium | WebGL 2 aktif | ANGLE Metal, stadium dipaparkan | 01, environment.json | PASS |
| SB-BT03 | I,P | Pilih Mula | Satu blok setiap lorong | Lapan instans kekal | 02, 21 | PASS |
| SB-BT04 | I,N | Lihat rel dari atas | Satu rel tegar setiap set | Rel kelabu dengan 23 penanda kedudukan | 03, 07 | PASS |
| SB-BT05 | I | Zum plat | Dua plat berbeza | Dua pad gelap beralur dan beranjak | 08–09 | PASS |
| SB-BT06 | I,N | Banding pandangan sisi, depan dan belakang | Permukaan menghadap +X dan atas | Normal positif X,Y pada kedua-dua plat | 04–06, footplate-contacts.json | PASS |
| SB-BT07 | I,N | Banding cat dan bucu | Semua X negatif | Jarak minimum 0.200000003 m | 13, clearances.json | PASS |
| SB-BT08 | I,N | Semak semua kotak dan lorong hujung | Tiada pencerobohan | Jarak sisi sekurang-kurangnya 0.4179996 m | 11–12, assembly-bounds.json | PASS |
| SB-BT09 | I,N | Lihat sisi, uji bucu dan sinar | Sokongan Y=0 | Semua tapak menyentuh trek tanpa penembusan | 04, 10, SB26–28 | PASS |
| SB-BT10 | I | Tukar sudut dan lorong | Blok pilihan boleh diperiksa | Lima sudut, pilihan 1–8 | 03–06, 15 | PASS |
| SB-BT11 | I,N | Papar titik dan normal dalam panel, uji sinar | Pusat pada pad | 16 sentuhan geometri, jarak maksimum 5.89 × 10⁻⁹ m | 14, footplate-contacts.json | PASS |
| SB-BT12 | I | Sorot lorong 4 | Sorotan sian dan blok kekal | Dipaparkan bersama | lane-regression.png | PASS |
| SB-BT13 | I | Buka ukuran cat pada Tamat | Rujukan 0 dan 100 | 100 m, nombor 1–8 | marking-regression.png | PASS |
| SB-BT14 | I | Empat kitaran lapan pilihan dan Tutup | Sumber kembali ke asal | Geometri 7→6 setiap kitaran | 16, checks.json | PASS |
| SB-BT15 | I | Ubah saiz dan tukar Mula ke Blok | Panel dan blok boleh dilihat | 7/7, tiada limpahan mendatar | 17–18, PNG saiz | PASS |
| SB-BT16 | I | Gerakan terhad 1.1 s kemudian pilih | Lukis atas permintaan | 507→507→508, mod berterusan pulih | checks.json | PASS |
| SB-BT17 | I | WEBGL_lose_context.loseContext() | Amaran kelihatan | GL 37442 dan mesej sandaran | 19 | PASS |
| SB-BT18 | I | restoreContext() | Blok dan panel pulih | GL 0 dan amaran hilang | 20 | PASS |
| SB-BT19 | D,I,P | Pantau konsol dan HTTP | Tiada ralat luar jangka | 36 respons 200, 12 respons 304, hanya log Vite dan kehilangan/pemulihan disengajakan | console.json | PASS |
| SB-BT20 | I | Banding sela animasi dan bingkai renderer | ≥55 FPS, P95 ≤25 ms, sifar ketidakpadanan | 3/3 lulus, 5,401/5,401 | 22, frames.json | PASS |
| SB-BT21 | P | Pilih Mula dan Blok | Set lengkap dan cat | Lapan set, paparan dekat berfungsi | 21, production-detail.png | PASS |
| SB-BT22 | P | Buka biasa dan ?inspect | Pemeriksa tidak tersedia | Kedua-dua URL tanpa panel pembangunan | production-query.png, checks.json | PASS |

## Ukuran dan batasan

Semua ukuran peralatan ialah pilihan sementara SHMO. Rel 0.900 × 0.070 × 0.049 m. Dua plat 0.180 × 0.140 × 0.020 m termasuk pad 0.006 m. Plat depan kiri 45° pada X −0.48, belakang kanan 60° pada X −0.78. Ofset sisi ±0.113 m. Lapan set mempunyai X −1.100000024 hingga −0.200000003, Y 0 hingga 0.183884576, lebar 0.384 m. Jarak minimum belakang 1.899999976 m dan antara set 0.835999787 m. Satu geometri, satu bahan, sifar tekstur tambahan. Titik sentuhan dipaparkan dalam bentuk angka. Tiada simulasi daya, pin menembusi trek, atlet, penderia, SIS atau pensijilan WA.

Semakan awal menemui baki pengiraan Y −5.22 × 10⁻¹¹ m. Bucu tapak dalam 10⁻⁹ m dijajarkan kepada sifar. SB13 mula-mula gagal (45/46, kod 1, initial-test.json) kerana had 10⁻⁶ digunakan pada darjah. Normal segi tiga Float32 menghasilkan 60.000008207°. Nilai nominal diuji tepat dan sudut terukur dibanding dalam radian dengan had 10⁻⁶ rad berdasarkan ketepatan bucu pada panjang 0.18 m. Ujian semula 46/46 dan gabungan 154/154 lulus tanpa mengubah sudut atau ujian lama.

## Paparan emulasi

| Paparan | Kanvas | Nisbah |
|---|---|---|
| 1920×1080 | 1824×778 | 2.3445 |
| 1366×768 | 1284×553 | 2.3219 |
| 1024×768 | 963×553 | 1.7414 |
| 768×1024 | 722×737 | 0.9796 |
| 390×844 | 362×456 | 0.7939 |
| 844×390 | 793×320 | 2.4781 |
| 1440×900 | 1354×648 | 2.0895 |

Kanvas sepadan dengan bekas dan nisbah kamera pada setiap saiz. Panel boleh dibaca dengan tatal menegak pada paparan pendek. Peranti mudah alih fizikal tidak diuji.

## Prestasi

Pemanasan 5.2 s sebelum setiap sampel, DPR 1, tab kelihatan dan berfokus sepanjang lima sampel. Tiada gangguan, sela melebihi 50 ms atau ketidakpadanan. PNG 22 menunjukkan ringkasan sementara selepas ukuran. Tiada kesimpulan prestasi atlet atau pemasaan.

| Mod | ms | Sela / bingkai | FPS | Median ms | P95 ms | Maks ms | Panggilan / segi tiga / geometri / tekstur |
|---|---:|---:|---:|---:|---:|---:|---|
| Stadium 1 | 30001.7 | 1800/1800 | 59.9966 | 16.7 | 17.6 | 17.8 | 11 / 38934 / 6 / 3 |
| Stadium 2 | 30001.9 | 1800/1800 | 59.9962 | 16.7 | 18.1 | 18.7 | 11 / 38934 / 6 / 3 |
| Stadium 3 | 30018.1 | 1801/1801 | 59.9971 | 16.7 | 18.6 | 18.8 | 11 / 38934 / 6 / 3 |
| Blok 4 | 10015 | 601/601 | 60.0100 | 16.7 | 18.7 | 18.8 | 10 / 9366 / 6 / 3 |
| Blok 5 dan diagnostik | 10000.3 | 600/600 | 59.9982 | 16.7 | 18.7 | 18.8 | 11 / 9368 / 7 / 3 |

## Inventori tempatan

- 01-starting-block-stadium-overview.png
- 02-eight-starting-blocks.png
- 03-starting-block-top-view.png
- 04-starting-block-side-view.png
- 05-starting-block-front-view.png
- 06-starting-block-rear-view.png
- 07-central-rail-detail.png
- 08-front-footplate-detail.png
- 09-rear-footplate-detail.png
- 10-footplate-adjustment-detail.png
- 1024.png
- 11-lane-1-placement.png
- 12-lane-8-placement.png
- 13-starting-line-clearance.png
- 1366.png
- 14-footplate-contact-metadata.png
- 1440.png
- 15-starting-block-inspector.png
- 16-diagnostics-disabled.png
- 17-mobile-portrait.png
- 18-mobile-landscape.png
- 19-webgl-fallback.png
- 1920.png
- 20-webgl-recovery.png
- 21-production-preview.png
- 22-performance.png
- 768.png
- lane-regression.png
- marking-regression.png
- production-detail.png
- production-query.png
- assembly-bounds.json
- checks.json
- clearances.json
- console.json
- environment.json
- footplate-contacts.json
- frames.json
- initial-test.json
- starting-blocks.json
