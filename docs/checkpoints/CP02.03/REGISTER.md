# SHMO · CP02.03 · Daftar ujian lorong

2027-01-02 (UTC+8) · V0.2 dalam pembangunan · Chrome 159.0.8154.113 bertetingkap pada macOS 27.2.1 ARM64, Apple M1, ANGLE Metal, WebGL 2 dipercepat perkakasan, DPR 1. Paparan asas 1440 × 900, kanvas 1354 × 648. D = Vite localhost:5173, I = D dengan ?inspect, P = pratonton localhost:4173, N = Node 26.14.0 dan Git tempatan. Rujukan nombor PNG merujuk senarai nama fail di bawah. Bukti mentah kekal tempatan. Penerbitan daftar memerlukan audit dan kelulusan berasingan.

| ID | Persekitaran | Kaedah | Jangkaan | Hasil | Bukti | Status |
|---|---|---|---|---|---|---|
| LN-BT01 | D,I | Pantau respons HTTP | Modul dan aset berjaya dimuatkan | Modul lorong dan aset tersedia | console.json | PASS |
| LN-BT02 | D,I | Semak konteks dan paparan | Trek terakota berterusan | WebGL 2, sembilan mesh stadium | 01, environment.json | PASS |
| LN-BT03 | D,I | Buka tanpa dan dengan parameter | Pemeriksa hanya di I dan sorotan dimatikan | Pilihan Tutup aktif pada I, tiada panel pada D | 01–02 | PASS |
| LN-BT04 | I | Tukar pilihan 1 hingga 8 | Lapan ID berfungsi | Semua lapan pilihan menukar paparan | 03–10 | PASS |
| LN-BT05 | I,N | Banding teks panel dengan modul | Semua koordinat dan lebar sepadan | Lapan set sepadan termasuk metadata kanan | checks.json, lanes.json | PASS |
| LN-BT06 | I,N | Banding Box3 dan arah vektor | 1 dekat padang, 8 paling jauh | Pusat Z 0.61 hingga 9.15, padang Z −57 hingga −5 | 03, 10–11, orientation.json | PASS |
| LN-BT07 | I | Periksa pusat dan dimensi diagnostik | Sorotan mengikut selang | Pusat X=57 dan Y=0, panjang 120 m dan lebar 1.22 m pada semua pusat Z | 03–11, checks.json | PASS |
| LN-BT08 | I | Lima kitaran lapan pilihan dan Tutup | Tiada pertumbuhan sumber | Geometri 5→4 setiap kali, sorotan hilang | 12, checks.json | PASS |
| LN-BT09 | I | Ubah saiz, pilih lorong dan tukar kamera | Nisbah tepat, panel boleh dibaca | 7/7, limpahan mendatar sifar, tatal menegak pada paparan pendek | 13–16, 1024.png, 1366.png, 1440.png | PASS |
| LN-BT10 | I | Gerakan terhad 1.1 s kemudian pilih | Tiada bingkai melahu dan lukis apabila dipilih | 349→349→350, mod biasa berterusan semula | checks.json, frames.json | PASS |
| LN-BT11 | I | WEBGL_lose_context.loseContext() | Amaran kelihatan | GL 37442 dan mesej sandaran | 17 | PASS |
| LN-BT12 | I | restoreContext() kemudian pilih 3 | Trek dan pilihan pulih | GL 0, pusat Z=3.05 | 18 | PASS |
| LN-BT13 | D,I,P | Pantau rangkaian dan konsol | Tiada ralat luar jangka | Semua respons berjaya, kehilangan konteks disengajakan | console.json | PASS |
| LN-BT14 | I | Sela animasi berbanding bingkai renderer | ≥55 FPS, P95 ≤25 ms, tiada ketidakpadanan | Tiga larian asas lulus, pemerhatian diagnostik berasingan | 20, frames.json | PASS |
| LN-BT15 | P | Buka biasa dan ?inspect, tukar kamera | Modul aktif tanpa panel diagnostik | Bilangan lorong daripada modul, trek kosong, panel tiada pada kedua-dua URL | 19, production-query.png | PASS |
| LN-BT16 | N,I,P | Semak kod, Git, hash dan skop | Tiada cat kekal atau bukti diterbitkan | 93 bukti lama sama, semua fail mentah diabaikan | LNG32, lanes.json, git check-ignore | PASS |

## Paparan emulasi

| Paparan | Kanvas | Nisbah kamera |
|---|---|---|
| 1920×1080 | 1824×778 | 2.3445 |
| 1366×768 | 1284×553 | 2.3219 |
| 1024×768 | 963×553 | 1.7414 |
| 768×1024 | 722×737 | 0.9796 |
| 390×844 | 362×456 | 0.7939 |
| 844×390 | 793×320 | 2.4781 |
| 1440×900 | 1354×648 | 2.0895 |

## Prestasi

Stadium, pemanasan 5.2 s setiap larian, tetingkap aktif dan berfokus. Sampel terputus akibat kehilangan fokus dibuang dan pemanasan diulang. Sela requestAnimationFrame diperiksa terhadap pembilang selepas renderer.render. PNG 20 menunjukkan ringkasan sementara selepas ukuran. Tiada kesimpulan tentang animasi atlet atau ketepatan jam. Tiada ujian peranti mudah alih fizikal, ujian simulator T01–T15 atau pensijilan WA.

| Mod | Tempoh ms | Sela / bingkai | FPS | Median ms | P95 ms | Maks ms | >50 ms | Ketidakpadanan | Panggilan / segi tiga / geometri / tekstur |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Asas 1 | 30001.0 | 1800/1800 | 59.9980 | 16.7 | 17.6 | 17.8 | 0 | 0 | 9 / 31952 / 4 / 3 |
| Asas 2 | 30000.6 | 1800/1800 | 59.9988 | 16.7 | 17.6 | 17.8 | 0 | 0 | 9 / 31952 / 4 / 3 |
| Asas 3 | 30001.0 | 1800/1800 | 59.9980 | 16.7 | 17.7 | 17.8 | 0 | 0 | 9 / 31952 / 4 / 3 |
| Lorong 5 | 10000.9 | 600/600 | 59.9946 | 16.7 | 17.6 | 17.8 | 0 | 0 | 10 / 31954 / 5 / 3 |

## Inventori tempatan

- 01-normal-track-overview.png
- 02-lane-inspector.png
- 03-lane-1.png
- 04-lane-2.png
- 05-lane-3.png
- 06-lane-4.png
- 07-lane-5.png
- 08-lane-6.png
- 09-lane-7.png
- 10-lane-8.png
- 1024.png
- 11-inner-outer-orientation.png
- 12-diagnostics-disabled.png
- 13-desktop.png
- 1366.png
- 14-tablet.png
- 1440.png
- 15-mobile-portrait.png
- 16-mobile-landscape.png
- 17-webgl-fallback.png
- 18-webgl-recovery.png
- 19-production-preview.png
- 20-performance.png
- checks.json
- console.json
- environment.json
- frames.json
- lanes.json
- orientation.json
- production-query.png
