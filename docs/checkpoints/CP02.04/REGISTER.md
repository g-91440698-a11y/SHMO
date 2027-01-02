# SHMO · CP02.04 · Daftar ujian garisan dan rujukan ukuran

2027-01-02 · TASK-012 · V0.2 dalam pembangunan. Chrome 159.0.8154.113 bertetingkap pada macOS 27.2.1 ARM64, Apple M1 melalui ANGLE Metal, WebGL 2 dipercepat perkakasan. DPR 1, paparan asas 1440 × 900, kanvas 1354 × 648. D = localhost:5173, I = D dengan ?inspect, P = localhost:4173, N = ujian geometri Node 26.14.0. Nombor PNG merujuk inventori tempatan. Penerbitan memerlukan kelulusan dan audit privasi berasingan.

| ID | Mod | Kaedah | Sasaran | Pemerhatian | Bukti | Status |
|---|---|---|---|---|---|---|
| MK-BT01 | D,I | Pantau respons Vite | Modul dan aset dimuatkan | 200 atau validasi cache 304 | console.json | PASS |
| MK-BT02 | D,I | Periksa kanvas dan konteks | WebGL 2 | ANGLE Metal aktif, stadium kelihatan | 01, environment.json | PASS |
| MK-BT03 | D,I | Banding paparan umum dan atas | Garisan putih kekal | Garisan merentasi trek terakota, halus dari jauh | 01–02 | PASS |
| MK-BT04 | I,N | Zum sebelah padang dan ukur bucu | Lebar 50 mm di luar lorong 1 | Z −0.05…0, disokong tanah | 03, markings.json | PASS |
| MK-BT05 | I,N | Zum tepi luar | Hanya satu garisan luar | Kanan 8 pada Z 9.71…9.76 | 04, MK07 | PASS |
| MK-BT06 | I,N | Banding lapan jalur dengan lanes.js | Semua di kanan lorong | 8/8, sisihan lebar maksimum kurang 0.000001 m | 05, 09, MK25–27 | PASS |
| MK-BT07 | I | Pilih Mula | Cat putih melintang | X 0…0.05, semua lorong | 06–07 | PASS |
| MK-BT08 | I | Pilih Tamat | Cat melintang dengan tanda persilangan | X 100…100.05 nominal | 08–09 | PASS |
| MK-BT09 | I,P | Lihat arah +X | Nombor tegak 1–8 | Sebelum tamat, tiada set kedua di mula | 08, 10–11, 19, lane-numbers.json | PASS |
| MK-BT10 | I,N | Buka Ukuran cat dan banding bucu | Sisi 0 dan 100 | Jarak 100 m, pusat cat berasingan | 07, 09, 12, measurement-edges.json | PASS |
| MK-BT11 | I | Periksa beberapa sudut dan zum | Tiada konflik kedalaman jelas | Tiada pertindihan kelihatan pada sampel | 02–06, 11–14 | PASS |
| MK-BT12 | I | Tukar semua pilihan empat kitaran | Sorotan masih berfungsi | Lorong 4 dipaparkan selepas pertukaran | 13, checks.json | PASS |
| MK-BT13 | I | Tutup selepas setiap kitaran | Kembali ke bilangan asal | Geometri 6→5 empat kali | 14, checks.json | PASS |
| MK-BT14 | I | Tujuh saiz dan tukar kamera | Nisbah betul, panel boleh dibaca | Limpahan mendatar 0 px, tatal menegak pada skrin pendek | 15–16 dan PNG saiz, checks.json | PASS |
| MK-BT15 | I | Kurangkan gerakan, tunggu 1.1 s dan pilih | Tiada bingkai melahu | 357→357→358, mod berterusan pulih | checks.json | PASS |
| MK-BT16 | I | WEBGL_lose_context.loseContext() | Amaran kelihatan | GL 37442, mesej sandaran | 17 | PASS |
| MK-BT17 | I | restoreContext() | Garisan dan nombor pulih | GL 0, amaran hilang | 18 | PASS |
| MK-BT18 | D,I,P | Pantau log dan respons | Tiada kegagalan luar jangka | 34 respons 200, 11 respons 304, hanya log Vite dan konteks disengajakan | console.json | PASS |
| MK-BT19 | I | Banding sela animasi dan bingkai sebenar | ≥55 FPS dan P95 ≤25 ms | 3/3 lulus, 5,400/5,400 sepadan | 20, frames.json | PASS |
| MK-BT20 | P | Pilih Tamat, buka ?inspect dan pilih Trek | Cat kekal tanpa diagnostik | Kedua-dua URL tanpa panel, HTML/CSS/JS 200 | 19, production-query.png | PASS |

## Sumber dan tafsiran

[Peraturan 2026](https://worldathletics.org/download/download?filename=e7faf2e8-0385-4686-bbd0-acdb5d958e8f.pdf&urlslug=Competition+and+Technical+Rules+%E2%80%93+2026+Edition) · [Manual 2019](https://worldathletics.org/responsive/download/downloaddirect?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=track+and+field+facilities+manual+2019+edition+-+chapters+1-3) · [Pelan 400 m](https://worldathletics.org/download/download?filename=596848ce-6afe-4f00-8eb0-62a019ee215e.pdf&urlslug=track%2Band%2Bfield%2Bfacilities%2Bmanual%2B2019%2Bedition%2B-%2Bmarking%2Bplan%2B400m%2Bstandard%2Btrack) · [Pindaan Disember 2026](https://images.worldathletics.org/image/private/fl_attachment/prd/ujmghlaweb2pc6piwjo2.pdf)

| Perkara | Rujukan | Tafsiran dan pelaksanaan | Status |
|---|---|---|---|
| Dalam | TR14.1–2, Rajah TR14, Manual Rajah 2.2.2.1 | Pengganti bendul lurus putih 50 mm. Tepi lorong Z=0, jalur di luar lebar nominal. Garis ukuran selekoh tidak mengubah rujukan lurus. | Disemak |
| Lorong | TR14.4, Manual §2.2.1.6 | Putih 50 mm di kanan termasuk dalam 1.22 m ±0.01 m. Jalur 8 juga sempadan luar. | Disemak |
| Panjang | Manual §2.2.2.1 Rajah 2.2.2.1, pelan 400 m kawasan A/B | Pelan gabungan menunjukkan kawasan mula dan sambungan selekoh. SHMO memilih X −3 hingga 100.05 tanpa sambungan selekoh dalam ruang selepas tamat. | Pilihan projek |
| Mula dan tamat | TR14.3, TR16.1, TR18.1, Manual §2.2.1.6 | Putih 50 mm berserenjang merentasi lapan lorong. Sisi jauh mula X=0 dan dekat tamat X=100. | Disemak |
| Satah | TR18.2, TR19.2, WA08 | Metadata satah menegak X=100 sahaja. Tiada pengesanan atau pemasaan. | Disemak |
| Nombor | TR16.1, TR17.2.1–2, Manual §2.2.1.6 Finish Line dan Rajah 2.2.2.1 | Susunan kiri ke kanan. Nombor pilihan sebelum tamat ≥0.50 m tinggi. SHMO memilih putih 1 × 0.6 m dibaca ke +X, ruang 0.5 m sebelum tamat. | Disemak dan pilihan projek |
| Persilangan | Manual §2.2.1.6 dan Rajah 2.2.2.1 C | Hitam 0.05 × 0.02 m pada lapan persilangan kanan bermula di sisi dekat. | Disemak |
| Pindaan | Pindaan Disember 2026, matriks V1.2 | Semakan terus kali ini. TR17.14 dan TR20.4.1 tidak mengubah geometri ini. | Disemak |

Had berangka 0.000001 m untuk definisi dan jarak. Bucu hujung jauh cat tamat ialah Float32 terdekat 100.05000305175781 m, ralat +0.000003051758 m dalam setengah ULP (0.0000038146973 m). Kedua-dua sisi ukuran kekal tepat. Dalam markings.json, bahagian melintang melengkapkan jalur kanan pada persilangan. Tiada pensijilan WA.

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

## Prestasi

Stadium, pemanasan 5.2 s, tetingkap aktif dan berfokus. Dua gangguan fokus dalam larian kedua menyebabkan sampel dibuang dan pemanasan diulang. PNG 20 ialah ringkasan sementara selepas ukuran.

| Mod | ms | Sela / bingkai | FPS | Median ms | P95 ms | Maks ms | >50 ms | Ketidakpadanan | Panggilan / segi tiga / geometri / tekstur |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Asas 1 | 30001.0 | 1800/1800 | 59.9980 | 16.7 | 17.6 | 17.8 | 0 | 0 | 10 / 32118 / 5 / 3 |
| Asas 2 | 30000.8 | 1800/1800 | 59.9984 | 16.7 | 17.5 | 17.7 | 0 | 0 | 10 / 32118 / 5 / 3 |
| Asas 3 | 30000.9 | 1800/1800 | 59.9982 | 16.7 | 17.4 | 17.8 | 0 | 0 | 10 / 32118 / 5 / 3 |
| Lorong 5 dan ukuran | 10017 | 601/601 | 59.9980 | 16.7 | 17.4 | 17.8 | 0 | 0 | 11 / 32120 / 6 / 3 |

Tiada ujian telefon fizikal, animasi atlet, latensi fizikal atau T01–T15. Nama fail 10 mengikut senarai tugas dan menunjukkan kawasan mula tanpa nombor. Bukti nombor sebenar terdapat pada 08, 11 dan 19.

## Inventori tempatan

- 01-marked-stadium-overview.png
- 02-track-top-view.png
- 03-inner-boundary.png
- 04-outer-boundary.png
- 05-lane-separators.png
- 06-starting-line.png
- 07-start-measurement-edge.png
- 08-finishing-line.png
- 09-finish-measurement-edge.png
- 10-start-lane-numbers.png
- 1024.png
- 11-finish-area-overview.png
- 12-measurement-inspector.png
- 13-lane-inspector-regression.png
- 1366.png
- 14-diagnostics-disabled.png
- 1440.png
- 15-mobile-portrait.png
- 16-mobile-landscape.png
- 17-webgl-fallback.png
- 18-webgl-recovery.png
- 19-production-preview.png
- 1920.png
- 20-performance.png
- 768.png
- production-query.png
- checks.json
- console.json
- environment.json
- frames.json
- lane-numbers.json
- markings.json
- measurement-edges.json
