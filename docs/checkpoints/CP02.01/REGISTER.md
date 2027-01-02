# SHMO · CP02.01 · Daftar pengesahan stadium

SHMO-TASK-009 · Tarikh projek 2027-01-01. Ujian Chrome tempatan tamat pada 2027-01-02 (UTC+8). Prototaip persekitaran V0.2 dalam pembangunan. Tiada ujian T01–T15, pensijilan WA atau pengesahan pemasaan.

## Ruang

Sistem tangan kanan, satu unit semeter. X arah larian, Y atas, Z sisi. Sisi ukuran X=0 dan X=100. Julat simpanan X −3 hingga 117, Z 0 hingga 9.76. Panjang 120 m, lebar 9.76 m, luas 1,171.2 m². Permukaan sementara boleh ditanggalkan. Tiada trek atau cat rasmi.

| Ujian | Kaedah dan sasaran | Hasil | Status |
|---|---|---|---|
| SP01–04 | Konfigurasi unit, tanah, mula dan tamat | 1 m, Y=0, X=0, X=100 | PASSED |
| SP05–08 | Jarak, sempadan dan panjang | 100, −3, 117, 120 m | PASSED |
| SP09–13 | Bilangan, lebar nominal, jumlah, garisan dan luas | 8, 1.22 m, 9.76 m, 0.05 m, 1,171.2 m² | PASSED |
| SP14–15 | Hubungan formula dan nilai terhingga | Konsisten, konfigurasi dibekukan | PASSED |
| G01 | Box3 seluruh tapak dan tanah | X −23…137, Y −1.2…23.4, Z −88…24, permukaan tanah 0 | PASSED |
| G02 | Box3 ruang simpanan dan padang | Sempadan dalam 1e-6 m, pemisahan padang 5 m | PASSED |
| G03 | Transformasi serta unjuran XZ setiap objek kekal | Tiada pertindihan atau transformasi tidak terhingga | PASSED |

Ujian awal G01 membundarkan seluruh ketinggian menara menggunakan Float32. Nilai sebenar ialah 22 + separuh ketinggian panel Float32 (23.399999976 m). Jangkaan ujian dibetulkan tanpa mengubah geometri. 18/18 lulus selepas ujian semula. Toleransi aritmetik 1e-9 dan ketepatan bucu Float32 bukan toleransi pembinaan.

## Pelayar

Chrome 159.0.8154.113 bertetingkap pada macOS 27.2.1 ARM64, Apple M1 melalui ANGLE Metal, WebGL 2, DPR emulasi 1. Vite localhost 5173 untuk pembangunan dan 4173 untuk pratonton.

| ID | Kaedah dan sasaran | Pemerhatian | Status |
|---|---|---|---|
| SE-BT01 | Paparan WebGL | Model lengkap kelihatan | PASSED |
| SE-BT02 | Imej dan G01–02 | Padang hijau berasingan daripada ruang simpanan | PASSED |
| SE-BT03 | Pandangan Tribun | 14 tingkat dan kanopi jelas | PASSED |
| SE-BT04 | Pandangan Koridor dan G03 | Permukaan neutral tanpa halangan | PASSED |
| SE-BT05 | Tiga sudut pemeriksaan | Keseluruhan tapak muat, sudut dekat memfokuskan subjek | PASSED |
| SE-BT06 | Periksa pencahayaan | Bayang pokok dan tribun kelihatan | PASSED |
| SE-BT07 | Tukar saiz berulang | Kanvas sepadan bekas dan nisbah kamera, limpahan mendatar 0 | PASSED |
| SE-BT08 | Emulasi gerakan terhad | Gelung pemeriksaan berhenti, hanya lukisan semula apabila perlu | PASSED |
| SE-BT09 | WEBGL_lose_context | Amaran Melayu kelihatan, kod 37442 disengajakan | PASSED |
| SE-BT10 | restoreContext tanpa muat semula | Amaran hilang dan stadium kembali, kod 0 | PASSED |
| SE-BT11 | Runtime, Log dan Network | Tiada ralat luar jangka atau sumber gagal | PASSED |
| SE-BT12 | Ukuran berfokus ≥55 FPS, p95 ≤25 ms | Tiga larian memenuhi sasaran | PASSED |
| SE-BT13 | Binaan dan pratonton | Kod 0, 129 ms, paparan Stadium dan Tribun berfungsi | PASSED |
| SE-BT14 | Semak kod dan imej | Tiada trek sebenar, lorong, blok, atlet atau logik perlumbaan | PASSED |

## Prestasi dan saiz

Mod pembangunan `?inspect` melukis secara berterusan untuk pengukuran sahaja. Paparan biasa statik mengikut permintaan. Kamera pemeriksaan 34°, near 0.5, far jarak + 250 m. Peta bayang PCF 2048² disimpan untuk geometri statik. 9 objek mesh, 9 panggilan lukisan, 31,946 segi tiga, 3 geometri dan 3 tekstur menurut renderer.info. Tiada tekstur luaran.

1440 × 900, kanvas 1354 × 648. Pemanasan ≥5.2 s setiap larian. Larian bermula semula jika fokus hilang. FPS = 1000 × sela / ms. P95 menggunakan ceil(0.95 × n). Setiap sela sepadan dengan satu render. V0.1 sejarah 59.998 FPS. Resolusi kanvas berbeza. Tiada kesimpulan tentang masa perlumbaan, prestasi mudah alih fizikal atau skala masa hadapan.

| Larian | ms | Sela | FPS | Median ms | P95 ms | Maks ms | >50 ms |
|---|---|---|---|---|---|---|---|
| 1 | 30000.8 | 1800 | 59.998 | 16.70 | 17.40 | 21.00 | 0 |
| 2 | 30001.0 | 1800 | 59.998 | 16.70 | 17.70 | 17.80 | 0 |
| 3 | 30001.0 | 1800 | 59.998 | 16.70 | 17.60 | 17.80 | 0 |

Paparan emulasi → kanvas (piksel)

- 1920 × 1080 → 1824 × 778
- 1366 × 768 → 1284 × 553
- 1024 × 768 → 963 × 553
- 768 × 1024 → 722 × 737
- 390 × 844 → 362 × 456
- 1440 × 900 → 1354 × 648

## Bukti tempatan sahaja

- `01-overview.png` · 1440 × 900
- `02-grandstand.png` · 1440 × 900
- `03-corridor.png` · 1440 × 900
- `04-reduce.png` · 1440 × 900
- `05-reduce.png` · 1440 × 900
- `06-loss.png` · 1440 × 900
- `07-restored.png` · 1440 × 900
- `08-production.png` · 1440 × 900
- `09-preview-stand.png` · 1440 × 900
- `10-performance.png` · 1440 × 900
- `view-1024.png` · 1024 × 768
- `view-1366.png` · 1366 × 768
- `view-1440.png` · 1440 × 900
- `view-1920.png` · 1920 × 1080
- `view-390.png` · 390 × 844
- `view-768.png` · 768 × 1024
- `checks.json`
- `console.json`
- `environment.json`
- `frames.json`
