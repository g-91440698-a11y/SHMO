# SHMO · CP02.02 · Daftar pengesahan trek lurus

SHMO-TASK-010 · 2027-01-02 (UTC+8) · V0.2 dalam pembangunan. Lulus teknikal, menunggu penerimaan pemilik. Bukti PNG dan JSON hanya disimpan secara tempatan. Penerbitan daftar memerlukan audit dan kelulusan berasingan.

D = Chrome 159.0.8154.113 bertetingkap, macOS 27.2.1 ARM64, Apple M1, ANGLE Metal, WebGL 2 dipercepat perkakasan, localhost:5173/?inspect, DPR 1. P = pelayar sama pada localhost:4173/?inspect dengan binaan produksi. N = Node 26.14.0, npm 11.21.3, Three.js 0.188.0, Vite 8.4.6 dan Git tempatan. Saiz lalai 1440 × 900, kanvas 1354 × 648.

| ID | Persekitaran | Kaedah | Sasaran | Hasil | Bukti tempatan | Status |
|---|---|---|---|---|---|---|
| TG-BT01 | D | Periksa respons rangkaian awal | Semua 200 | 11/11 termasuk modul trek | console.json | PASS |
| TG-BT02 | D | Baca konteks dan periksa kanvas | Trek WebGL 2 kelihatan | 9 mesh, trek dipaparkan | environment.json, 01-track-overview.png | PASS |
| TG-BT03 | D,N | Periksa bahan dan pandangan dekat | Terakota kusam | #B65D47, kekasaran 0.94, tiada cat | geometry.json, 04-track-surface-detail.png | PASS |
| TG-BT04 | D,N | Periksa tapak dan kotak setiap instans | Trek rata tanpa halangan | Y=0, 0 daripada 2,649 menghalang | geometry.json, 02-track-grandstand.png | PASS |
| TG-BT05 | D,N | Bandingkan pandangan, bucu dan 15 sinar | Tiada muka berganda atau celah | Hanya trek terkena, tiada artifak jelas | TRG18, 03-track-corridor.png, 04-track-surface-detail.png | PASS |
| TG-BT06 | D | Aktifkan tiga butang | Trek kelihatan dari semua sudut | Stadium, Tribun dan Trek berfungsi | PNG 01–03 | PASS |
| TG-BT07 | D | Ubah saiz berulang dan tukar pandangan | Nisbah tepat, tiada limpahan | 7/7, limpahan mendatar 0 px | checks.json, PNG 05–08, 1024.png, 1366.png, 1440.png dan pasangan -track | PASS |
| TG-BT08 | D,P | Emulasi gerakan terhad, tunggu 1 s dan klik | Lukis atas permintaan sahaja | Bingkai D 662→662→663, panggilan drawElements P 6→6→8. Diagnostik berterusan hanya pada D | checks.json, reduced.png | PASS |
| TG-BT09 | D | WEBGL_lose_context.loseContext() | Amaran kelihatan | Konteks hilang, kod 37442 dan mesej dipaparkan | 09-webgl-fallback.png | PASS |
| TG-BT10 | D | restoreContext() | Trek kembali | Amaran hilang, ralat GL 0 | 10-webgl-recovery.png, checks.json | PASS |
| TG-BT11 | D,P | Pantau konsol dan rangkaian | Tiada ralat luar jangka | Semua 25 respons 200, hanya log Vite dan ujian konteks | console.json | PASS |
| TG-BT12 | D | Bandingkan sela animasi dengan pembilang renderer | ≥55 FPS, P95 ≤25 ms, tiada ketidakpadanan | 5,400/5,400, P95 tertinggi 18.1 ms | frames.json, 12-performance.png | PASS |
| TG-BT13 | P | Buka binaan dan tukar sudut | Aset relatif, WebGL berfungsi | HTML, JS dan CSS 200, trek kelihatan | 11-production-preview.png, preview-track.png, console.json | PASS |
| TG-BT14 | N,D | Semak sumber, skop, status Git dan aturan abaian | Bukti kekal peribadi, trek kosong | 93 fail mentah diabaikan, tiada staging, lorong, cat atau blok | TRG20, geometry.json, git check-ignore | PASS |

## Ukuran sebenar

Box3 dan bucu dunia menunjukkan X −3 hingga 117 m, Z 0 hingga 9.760000228881836 m dan Y=0. Pusat (57, 0, 4.880000114440918) m. Dua segi tiga berjumlah 1171.2000274658203 m². Sinar pada X=0 dan 100 mengesahkan 3 + 100 + 17 m. Had berangka Float32 0.000001 m dan 0.00012 m² berasingan daripada toleransi fizikal lorong ±0.01 m. Tiada transformasi tidak sah. G02/G03 kini memeriksa trek menggantikan ruang sementara.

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

Paparan Stadium aktif dan berfokus sepanjang setiap sampel selepas 5.2 s pemanasan. Sela requestAnimationFrame dibandingkan satu demi satu dengan pembilang bingkai aplikasi selepas renderer.render. PNG 12 menunjukkan tindihan diagnostik sementara selepas pengukuran.

| Larian | ms | Sela / bingkai | FPS | Median ms | P95 ms | Maks ms | >50 ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 30000.9 | 1800/1800 | 59.9982 | 16.7 | 17.6 | 17.7 | 0 |
| 2 | 30000.4 | 1800/1800 | 59.9992 | 16.7 | 17.6 | 18.4 | 0 |
| 3 | 30001.0 | 1800/1800 | 59.9980 | 16.7 | 18.1 | 18.8 | 0 |

Setiap sampel akhir mencatat 9 panggilan lukisan, 31,952 segi tiga, 4 geometri dan 3 tekstur. Berbanding TASK-009 pada konfigurasi setara, tambahan 6 segi tiga, P95 terburuk naik 0.4 ms dan maksimum turun 2.2 ms. Perbezaan kecil ini tidak membuktikan kesan sebab akibat.

node --test tests/world-config.test.js (18/18), node --test tests/track-geometry.test.js (20/20), node --test tests/*.test.js (38/38) dan npm run build (11 modul, 124 ms) semuanya kod 0. WATCH-001 MONITORING. JavaScript 550.19 kB, gzip 137.15 kB, amaran 500 kB kekal. Tiada ujian peranti mudah alih fizikal, latensi fizikal, animasi atlet, pemasaan atau pensijilan WA. T01–T15 NOT RUN.
