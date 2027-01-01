# SHMO-100M — Master Blueprint V1.19
Tarikh 1 Januari 2027 | Pemilik: Project Owner | SHMO-LOG-026

Blueprint V1.19 | Matriks V1.2 | Simulator V0.0 | Sasaran V0.1

CP00 COMPLETED (5/5) · CP01 COMPLETED (6/6) · CP02–CP10 NOT STARTED

11/74 (14.9%) · Ujian simulator 0/15 (NOT RUN)

CP01.04 COMPLETED (8/8). CP01.05 COMPLETED (10/10). CP01.06 COMPLETED (12/12). Prototaip persekitaran V0.1 disahkan dalam Chrome pada macOS. Simulator kekal V0.0. CP02 NOT STARTED.

Semasa penyediaan SHMO-TASK-008, penyegerakan commit ketiga masih menunggu pengesahan. Hanya enam dokumen induk, sepuluh fail aplikasi dan [daftar ujian pelayar](docs/checkpoints/CP01.06/REGISTER.md) diluluskan untuk penerbitan. Semua 34 tangkapan skrin dan 10 fail JSON mentah kekal tempatan. Keputusan penyegerakan direkodkan dalam SHMO-TASK-008-REPORT.

## Aliran kerja tempatan
Codex → Local SHMO directory → Git → GitHub → GitHub Pages

## Matlamat dan skop
Latihan hakim masa 100m menggunakan jam randik fizikal digital. Lapan atlet, satu lorong pilihan, perlumbaan masa nyata 1×. START pada kilatan/asap; STOP pada torso di satah sisi dekat penamat. Tiada jam atau keputusan dipaparkan semasa perlumbaan. Selepas tamat, masukkan catatan dan lihat masa rujukan simulasi, ralat bertanda dan mutlak serta penukaran manual. Rujuk WA_COMPLIANCE_MATRIX.md untuk peraturan. Bukan sistem pemasaan pertandingan bertauliah.

## Teknologi dan kos
JavaScript, Three.js, Web Audio API, GitHub, GitHub Pages, Codex; Blender/Mixamo pilihan jika lesen sesuai. Sasaran RM0 tambahan di luar langganan sedia ada; akses Codex dan akaun GitHub disahkan, kuota dan pelan belum diuji. Persediaan disahkan melalui binaan npm + Vite dengan package-lock.json dan laluan aset relatif; tiada backend diperlukan V1.0. Jangan masukkan rahsia atau data murid ke repositori awam.

## Reka bentuk
- Koordinat meter: arah +X, sisi belakang garisan mula x=0, cat putih mula x=0..0.05; satah penamat x=100, cat x=100..100.05. Lebar nominal 9.76m, 8 lorong; garisan kanan termasuk lebar lorong. Ruang sebelum mula 3m dan selepas penamat 17m minimum. Trek rata ialah pilihan simulasi.
- Race engine menggunakan jam monotonik, seed boleh ulang, reaksi selepas t0, profil pecutan/kelajuan/ketahanan berbeza. Masa sasaran bukan masa lintasan sebenar. Contoh sasaran lorong 1–8: 12.84,12.36,12.08,12.21,12.57,12.73,13.12,12.95 s.
- State: idle → marks → set → stable hold berubah-ubah → signal → running → finished → results. T0 sama untuk kilatan/asap dan jam enjin; atlet menerima isyarat serentak. Audio hakim tertunda d/343 s (100m ≈0.292s, jarak 3D sebenar digunakan); bukan peraturan WA. Uji latency paparan/audio sebenar, jangan anggap jadual JS sama dengan masa fizikal.
- Torso mesh/proxy berasingan daripada anggota lain; ambil titik torso paling hadapan dalam koordinat dunia. Interpolasi lintasan pertama antara sampel yang mengapit x=100; uji normal, chest dip, shoulder finish (bahagian torso sahaja). Simpan masa sekali bagi setiap lorong.
- Kamera di pelantar sejajar satah penamat, offset ≥5m jika boleh. Pandang pelepas kemudian putar ke penamat tanpa teleport masa; jangan tukar kedudukan hakim. Uji occlusion dan keterlihatan semua lorong. Ketinggian/FOV ditentukan melalui ujian.
- Sasaran 60fps peranti utama, 120fps pilihan; resolusi bingkai 16.67/8.33ms. Sasaran ralat pengiraan ≤1ms terhadap oracle analitik bukan jaminan ketepatan paparan atau jam fizikal. Jika tab tersembunyi/frame drop kritikal, tandakan sesi tidak sah dan ulang.
- Hasil: raw input, masa rujukan, ralat signed=raw−reference, absolute=abs(signed), penukaran ke 0.1s seterusnya kecuali tepat. Gunakan integer unit masa/parse decimal untuk elak floating point. Rubrik dalaman ≤0.1 cemerlang, ≤0.2 baik, ≤0.3 memuaskan, >0.3 latihan lagi. Tidak boleh asingkan ralat START/STOP daripada elapsed time sahaja.

## Struktur repo
Enam fail induk di root; index.html, package.json, lockfile, src/{main,stadium,race-engine,athlete-controller,starting-signal,finish-detection,camera-controller,audio-engine,results}.js, styles.css, public/assets/{models,audio,textures}, tests/, docs/checkpoints/. Ini pelan struktur penuh. CP01.05 hanya menyediakan index.html, konfigurasi Vite, fail npm, src/main.js, src/styles.css dan folder aset kosong.

## Ujian penerimaan
| ID | Ujian | Bukti diperlukan |
|---|---|---|
| T01 | Jarak/garisan/ruang | ukuran koordinat |
| T02 | 8 lorong/blok | ukuran dan visual |
| T03 | kilatan t0 | log dan rakaman |
| T04 | asap t0 | rakaman |
| T05 | audio d/343 | log + pengukuran audiovisual |
| T06 | reaksi dan pose | log/visual |
| T07 | torso bukan anggota | kes negatif dan 3 teknik |
| T08 | interpolasi ≤1ms | oracle analitik, close finish |
| T09 | real time 1× | perbandingan jam monotonik |
| T10 | kamera tanpa masa hilang | rakaman dan log |
| T11 | 60fps sasaran | profil peranti sebenar |
| T12 | hasil/pembundaran | 10.01→10.1,10.10→10.1,10.11→10.2,10.20→10.2 |
| T13 | seed berulang | log dua larian |
| T14 | frame drop | ujian simulasi beban |
| T15 | jam fizikal | sesi pengguna, catatan dan maklum balas |
Semua NOT RUN.

## Roadmap dan kawalan
CP00 perancangan; CP01–CP09 versi V0.1–V0.9; CP10 V1.0 stabil. Checklist penuh di PROGRESS.md. False start/recall, beberapa hakim, variasi lanjutan, 200m/400m/relay dan rekod prestasi ialah cadangan masa depan, bukan skop wajib. Setiap checkpoint kemas kini fail ini (log), PROGRESS dan CHANGELOG; simpan bukti dalam docs/checkpoints/ dan commit sebenar apabila repo tersedia. Status NOT STARTED, IN PROGRESS, TESTING, FAILED, PASSED, COMPLETED. Jangan tandakan PASSED tanpa bukti.

## Log checkpoint
SHMO-LOG-008 hingga SHMO-LOG-013 bertarikh 2027-01-01. Penasihat projek dalam ChatGPT telah menyemak tangkapan skrin sejarah. Codex tidak menyemaknya secara bebas.

| ID | Versi | Hasil | Bukti / batasan |
|---|---|---|---|
| LOG-001 | 1.1 | Draf dan checklist | Perbualan; 3 ditanda |
| LOG-002 | 1.2 | Kelulusan V1.1 | Pernyataan pemilik |
| LOG-003 | 1.2 | Draf matriks | Dua PDF |
| LOG-004 | 1.3 | Pautan, kiraan dibetulkan 74 | Perbualan |
| LOG-005 | 1.4 | Starting Guidelines dan pindaan | Dua PDF tambahan |
| LOG-006 | 1.5 | Pindaan terkini disahkan pemilik | Bukan semakan web bebas |
| LOG-007 | 1.6 | Semakan silang skop teras, enam fail | Empat PDF, semakan pakej; tiada ujian simulator/commit |
| SHMO-LOG-008 | V1.7 | Pemilik meluluskan Blueprint V1.6 dan Matriks V1.2 serta menerima batasan audit. CP00 COMPLETED, CP01 IN PROGRESS. | Pengesahan pemilik. |
| SHMO-LOG-009 | V1.8 | CP01.01 PASSED — Akses Codex disahkan. | Tangkapan skrin Codex. Pelaksanaan kod belum diuji. |
| SHMO-LOG-010 | V1.9 | CP01.02 PASSED — Akses akaun GitHub disahkan. | Tangkapan skrin GitHub. |
| SHMO-LOG-011 | V1.10 | CP01.03 PASSED — Repositori awam SHMO berjaya dicipta. | Rekod pemilik. Sambungan GitHub belum diuji. |
| SHMO-LOG-012 | V1.11 | CP01.04.1 dan CP01.04.2 PASSED — ZIP diekstrak dan folder SHMO disediakan. | Tangkapan skrin Finder menunjukkan folder tempatan dan enam dokumen induk. |
| SHMO-LOG-013 | V1.12 | CP01.04.3 PASSED — Projek SHMO dibuka dalam Codex. | Tangkapan skrin mod “This computer”. |

| SHMO-LOG-014 | V1.13 | 2027-01-01 · SHMO-TASK-001 · Audit dokumentasi PASSED · Penerimaan pemilik APPROVED · CP01.04.4 COMPLETED | SHMO-TASK-001-REPORT · Enam dokumen induk diperiksa, empat dokumen yang dibenarkan dikemas kini. Integriti AGENTS.md dan WA_COMPLIANCE_MATRIX.md disahkan semasa Task 001. |
| SHMO-LOG-015 | V1.14 | 2027-01-01 · Project Owner meluluskan SHMO-TASK-001 dan CP01.04.4, membenarkan penggantian nama dengan “Project Owner” serta memberi kebenaran untuk SHMO-TASK-002. CP01.04.5 bermula dengan sasaran Blueprint V1.13. Kemajuan keseluruhan kekal 8/74 (10.8%). | Kebenaran Project Owner |
| SHMO-LOG-016 | V1.14 | 2027-01-01 · Penasihat projek menyemak SHMO-TASK-002-REPORT. CP01.04.5 memenuhi kriteria penerimaan. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-002 dan mengesahkan CP01.04.5 COMPLETED. | SHMO-TASK-002-REPORT |
| SHMO-LOG-017 | V1.15 | 2027-01-01 · Project Owner menerima SHMO-TASK-002-REPORT, meluluskan SHMO-TASK-002 dan CP01.04.5 serta membenarkan penyelarasan SHMO-LOG-015 dan SHMO-LOG-016, Blueprint V1.14, SHMO-TASK-003 dan CP01.04.6. ISSUE-001 RESOLVED, ISSUE-002 OPEN. CP01.04 5/8 (62.5%), projek 8/74 (10.8%). | Kebenaran Project Owner |
| SHMO-LOG-018 | V1.15 | 2027-01-01 · Penasihat projek menyemak SHMO-TASK-003-REPORT. Kesemua 11 kriteria penerimaan lulus. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-003 dan mengesahkan CP01.04.6 COMPLETED. | SHMO-TASK-003-REPORT dan semakan penasihat |
| SHMO-LOG-019 | V1.16 | 2027-01-01 · Project Owner menerima SHMO-TASK-003-REPORT, meluluskan SHMO-TASK-003 dan CP01.04.6, serta membenarkan Blueprint V1.15, penyelarasan SHMO-LOG-017 dan SHMO-LOG-018, SHMO-TASK-004 dan CP01.04.7. | Kebenaran Project Owner |
| SHMO-LOG-020 | V1.16 | 2027-01-01 · Penasihat projek menyemak SHMO-TASK-004-REPORT. Kesemua 14 kriteria penerimaan lulus. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-004 dan mengesahkan CP01.04.7 COMPLETED. | SHMO-TASK-004-REPORT dan semakan penasihat |
| SHMO-LOG-021 | V1.17 | 2027-01-01 · Project Owner menerima SHMO-TASK-004-REPORT, meluluskan SHMO-TASK-004 dan CP01.04.7 serta membenarkan Blueprint V1.16, penyelarasan LOG-019 dan LOG-020, commit dan push dokumentasi kedua, SHMO-TASK-005, CP01.04.8 dan penutupan bersyarat CP01.04. ISSUE-001 hingga ISSUE-003 RESOLVED. CP01.04 7/8 (87.5%), projek 8/74 (10.8%). | Kelulusan Project Owner |
| SHMO-LOG-022 | V1.17 | 2027-01-01 · Penasihat projek menyemak SHMO-TASK-005-REPORT. Semua 18 kriteria lulus. CP01.04.8 PASSED. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-005 dan mengesahkan CP01.04.8 serta CP01.04 COMPLETED (8/8). | SHMO-TASK-005-REPORT dan semakan penasihat |
| SHMO-LOG-023 | V1.18 | 2027-01-01 · Project Owner meluluskan SHMO-TASK-005, mengesahkan CP01.04 dan CP01.04.8 COMPLETED serta membenarkan Blueprint V1.17, LOG-021–022, SHMO-TASK-006 dan CP01.05. ISSUE-001 hingga ISSUE-003 RESOLVED. CP01 4/6, projek 9/74 (12.2%). | Kelulusan Project Owner |
| SHMO-LOG-024 | V1.18 | 2027-01-01 · Penasihat projek menyemak SHMO-TASK-006-REPORT (23/23 kriteria dilaporkan lulus, 10/10 subtugasan). Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-006 dan mengesahkan CP01.05 COMPLETED. | SHMO-TASK-006-REPORT dan semakan penasihat |
| SHMO-LOG-025 | V1.19 | 2027-01-01 · Project Owner menerima SHMO-TASK-006-REPORT, meluluskan SHMO-TASK-006 dan CP01.05 COMPLETED, membenarkan Blueprint V1.18, LOG-023–024 dan SHMO-TASK-007 serta meluluskan ISSUE-004 RESOLVED dan WATCH-001 MONITORING. | Kelulusan Project Owner |
| SHMO-LOG-026 | V1.19 | 2027-01-01 · Penasihat projek menyemak teks SHMO-TASK-007-REPORT tanpa memeriksa sendiri tangkapan skrin tempatan. Laporan mencatat 26/26 kriteria, 15/15 ujian pelayar dan 12/12 subtugasan CP01.06 lulus. Project Owner menerima laporan, meluluskan SHMO-TASK-007 dan mengesahkan CP01.06 serta CP01 COMPLETED. | SHMO-TASK-007-REPORT dan semakan penasihat |

### SHMO-LOG-014 — Keputusan pemilik
Penasihat projek menyemak SHMO-TASK-001-REPORT sebelum Project Owner menerima laporan dan meluluskan SHMO-TASK-001 serta penutupan CP01.04.4. Project Owner membenarkan penggantian nama peribadi dengan “Project Owner” dan pelaksanaan CP01.04.5.

Ketika kelulusan, projek mencapai 8/74 (10.8%), CP01 3/6 (50%) dan CP01.04 4/8 (50%). Simulator V0.0 dengan ujian penerimaan 0/15 (NOT RUN). Tindakan seterusnya ketika itu ialah CP01.04.5 — Mulakan Git tempatan.

### SHMO-LOG-016 — Bukti sejarah
Menurut SHMO-TASK-002-REPORT dan semakan penasihat, Git 2.54.0 (Apple Git-157) berjaya memulakan repositori tempatan pada cabang `main`. Enam dokumen induk dikekalkan, nama pemilik diganti dengan “Project Owner”, SHMO-LOG-014 diselaraskan, Blueprint V1.13 disahkan dan Matriks V1.2 dikekalkan. Ketika itu tiada remote, fail dalam indeks atau commit. CP01.04 mencapai 5/8 (62.5%), CP01 3/6 (50%) dan projek 8/74 (10.8%). Ujian simulator 0/15 (NOT RUN).

Project Owner membenarkan penyelarasan SHMO-LOG-015 dan SHMO-LOG-016, Blueprint V1.14 serta CP01.04.6.

### SHMO-LOG-018 — Bukti sejarah
Menurut SHMO-TASK-003-REPORT dan semakan penasihat, URL fetch dan push bagi `origin` sepadan dengan repositori SHMO yang diluluskan. Cabang tempatan kekal `main`. Semakan baca sahaja `git ls-remote origin` berjaya dengan kod keluar 0 tanpa rujukan atau sejarah luar jangka. Tiada fail dimasukkan ke indeks dan tiada commit, fetch, pull atau push dilakukan. Blueprint V1.14 disahkan, SHMO-LOG-015 dan SHMO-LOG-016 diselaraskan dan kedua-dua dokumen terlindung kekal sama. CP01.04 6/8 (75%), CP01 3/6 (50%), projek 8/74 (10.8%), ujian simulator 0/15 (NOT RUN).

### SHMO-LOG-019 — Syarat penerbitan
Project Owner meluluskan ISSUE-003 sebagai RESOLVED, membenarkan identiti Git tempatan menggunakan Project Owner dan alamat noreply GitHub yang disahkan serta mewajibkan audit privasi sebelum penerbitan awam. CP01.04 6/8 (75%), projek 8/74 (10.8%).

### SHMO-LOG-020 — Bukti sejarah
Menurut SHMO-TASK-004-REPORT dan semakan penasihat, Blueprint V1.15 disahkan dan SHMO-LOG-017 serta SHMO-LOG-018 diselaraskan. Identiti Git tempatan ditetapkan dan disahkan sebagai Project Owner dengan alamat noreply GitHub yang disahkan. Audit privasi repositori awam lulus. ISSUE-001, ISSUE-002 dan ISSUE-003 RESOLVED.

Commit pertama `e90aac2f717f080624c198f4f73029005bc3f2fa` dengan mesej `docs: initialize SHMO master documentation` merangkumi tepat enam dokumen yang dibenarkan. Commit dan push pertama ke `origin/main` masing-masing berjaya dengan kod keluar 0. Hash tempatan dan jauh sepadan, akses tulis GitHub disahkan dan `main` menjejaki `origin/main`. Empat dokumen dikemas kini selepas push dan belum dikomit ketika laporan itu disediakan. CP01.04 7/8 (87.5%), CP01 3/6 (50%), projek 8/74 (10.8%), ujian simulator 0/15 (NOT RUN).

### SHMO-LOG-022 — Bukti sejarah
Menurut SHMO-TASK-005-REPORT dan semakan penasihat, Blueprint V1.16 disahkan, LOG-019 dan LOG-020 diselaraskan, ketiga-tiga isu kekal RESOLVED, semakan identiti Git dan privasi lulus serta checksum dokumen terlindung sepadan. Commit kedua `7a9da258ae49fb7e14771db6b331ff1939470343` (`docs: synchronize SHMO setup checkpoints`) mengekalkan commit pertama sebagai induk. Commit dan push kedua masing-masing mengembalikan kod 0. HEAD, origin/main dan main di GitHub sepadan. Ahead 0, behind 0, enam hash blob sepadan, ruang kerja dan indeks bersih. Ketika penutupan CP01.04, CP01 4/6 (66.7%), projek 9/74 (12.2%), ujian simulator 0/15 (NOT RUN). Pembangunan simulator belum bermula.

### SHMO-TASK-006 — CP01.05
Node.js 26.14.0 LTS (arm64), npm 11.21.3, Vite 8.4.6 dan Three.js 0.188.0. Kedua-dua pakej langsung berlesen MIT. `npm install` berjaya, `npm audit` melaporkan 0 kerentanan. `npm run build` keluar dengan kod 0. JavaScript 546.65 kB (gzip 135.24 kB) melebihi ambang amaran 500 kB. Nilai masa muat semasa CP01.06. Semakan Node mengesahkan kedudukan kubus selepas pembetulan berdasarkan sempadan geometri, pautan aset relatif dan mesej ralat apabila WebGL disimulasikan gagal. Tiada ujian pelayar.

### SHMO-LOG-023 — Skop kelulusan
Pemilik membenarkan semakan Node.js dan npm, pemasangan pakej tempatan yang serasi, prototaip minimum Three.js dan pengesahan binaan produksi. Ujian pelayar belum dibenarkan ketika itu.

### SHMO-LOG-024 — Bukti sejarah
Menurut SHMO-TASK-006-REPORT dan semakan penasihat, Blueprint V1.17 diselaraskan secara tempatan bersama LOG-021 dan LOG-022. Matriks V1.2 dikekalkan. macOS ARM64, Node.js 26.14.0, npm 11.21.3, Vite 8.4.6 dan Three.js 0.188.0. Versi tepat dikunci dalam package-lock.json. npm audit melaporkan 0 kerentanan diketahui. Prototaip minimum V0.1 dimulakan dan kedudukan kubus dibetulkan serta diuji semula. Binaan berjaya (kod 0, 122 ms). JavaScript 546.656 kB, gzip 135.24 kB, satu amaran saiz. Checksum dokumen terlindung sepadan dan audit privasi lulus. Empat dokumen diubah dan sepuluh fail aplikasi dicipta tanpa staging, commit atau push. Paparan pelayar masih NOT RUN ketika itu. CP01 5/6 (83.3%), projek 10/74 (13.5%), ujian simulator 0/15 NOT RUN.

### SHMO-TASK-007 — CP01.06
SHMO-TASK-007 · Chrome pada macOS ARM64, WebGL 2 melalui Apple M1. Ujian awal menemukan kotak 2 × 2 × 4 akibat argumen kedalaman yang tertinggal dan permintaan favicon 404. src/main.js kini menggunakan dimensi 2 × 2 × 2, empat segmen dan jejari 0.09. index.html menggunakan ikon data kosong. Binaan dan ujian diulang. Pelayan pembangunan dan pratonton memberi HTTP 200. Binaan produksi keluar dengan kod 0 (116 ms). BT-01 hingga BT-15 lulus. Bukti tempatan di `docs/checkpoints/CP01.06/`. Tiada ujian peranti mudah alih fizikal atau ujian simulator.

### SHMO-LOG-025 — Skop kelulusan
Ujian WebGL dalam pelayar sebenar, animasi, kanvas responsif, gerakan terhad, konsol, FPS, pratonton produksi dan tangkapan skrin dibenarkan. Penutupan CP01 tertakluk semua kriteria lulus. Commit, push dan CP02 belum dibenarkan. CP01 5/6 (83.3%), projek 10/74 (13.5%).

### SHMO-LOG-026 — Bukti sejarah
Menurut SHMO-TASK-007-REPORT yang disemak penasihat, Blueprint V1.18 dan LOG-023–024 diselaraskan secara tempatan. Matriks V1.2 dikekalkan. Prototaip persekitaran V0.1 disahkan pada Chrome, macOS ARM64, Apple M1 dengan pecutan perkakasan WebGL 2.0 melalui ANGLE Metal. Pelayan pembangunan, localhost, kubus, kamera, pencahayaan, permukaan dan bayang lulus. Selepas pembetulan dimensi dan favicon, ujian regresi lulus tanpa ralat aplikasi luar jangka. Lima saiz paparan, gerakan terhad, kehilangan konteks WebGL sebenar, mesej sandaran dan pemulihan lulus.

Tiga larian berfokus masing-masing sekitar 59.998 FPS, kira-kira 90 saat keseluruhan, 5,400 sela bingkai dan p95 terburuk 17.7 ms. Binaan produksi berjaya (kod 0, 116 ms, JavaScript 546,658 bait, gzip 135.24 kB). WATCH-001 MONITORING. Pratonton produksi lulus. Inventori merangkumi 34 tangkapan skrin, 10 JSON mentah dan satu daftar ujian. Checksum dokumen terlindung sepadan, audit privasi lulus, tiada staging, commit atau push dan kedua-dua pelayan dihentikan. CP01.06 ditutup mengikut kebenaran bersyarat. CP01 6/6, projek 11/74 (14.9%), T01–T15 NOT RUN, CP02 NOT STARTED.

Tiada ujian pada peranti mudah alih fizikal, Safari atau Firefox. Kadar segar semula fizikal tidak disahkan secara bebas. Latensi paparan fizikal dan prestasi muatan internet sebenar tidak diukur. Prestasi satu kubus tidak menentukan prestasi stadium atau simulasi perlumbaan.

Project Owner meluluskan penyelesaian ISSUE-005 dan ISSUE-006 serta membenarkan satu commit ketiga dan push ke origin/main. SHMO-TASK-008 hanya memelihara V0.1. Binaan semula berjaya (kod 0, 118 ms, JavaScript kekal 546,658 bait). Ujian pelayar tidak diulang.

## Daftar isu
- **ISSUE-001 — RESOLVED**. Dalam SHMO-TASK-002, ralat awal `.git: Operation not permitted` diatasi dengan kebenaran pelaksanaan lebih tinggi yang diluluskan. Git berjaya dimulakan.
- **ISSUE-002 — RESOLVED**. Dalam SHMO-TASK-002, `user.name` belum ditetapkan dan `user.email` telah ditetapkan. Kesesuaian alamat asal untuk penerbitan awam belum disahkan. Project Owner membenarkan identiti tempatan bagi SHMO. Dalam SHMO-TASK-004, identiti tempatan, pengarang dan pembuat commit disahkan menggunakan Project Owner dan alamat noreply GitHub yang diluluskan. Konfigurasi global tidak berubah.
- **ISSUE-003 — RESOLVED**. Dalam SHMO-TASK-003, `git ls-remote origin` gagal dengan kod 128 (`Could not resolve host: github.com`). Percubaan kedua dengan akses rangkaian terhad yang diluluskan berjaya dengan kod 0 tanpa rujukan. Project Owner meluluskan penyelesaian ini. Sambungan seterusnya dan push pertama berjaya.
- **ISSUE-004 — RESOLVED**. Dalam SHMO-TASK-006, jarak kira-kira 0.042 unit diatasi menggunakan sempadan geometri sebenar. Ujian automatik susulan lulus. Tiada ruang jelas antara kubus dan grid semasa ujian pelayar SHMO-TASK-007.

- **ISSUE-005 — RESOLVED**. Satu dimensi tertinggal. `new RoundedBoxGeometry(2, 2, 4, 0.09)` dibetulkan kepada `new RoundedBoxGeometry(2, 2, 2, 4, 0.09)`. Ukuran 2 × 2 × 2 unit, Y minimum 0 dan maksimum 2. Paparan pelayar dan regresi lulus dalam SHMO-TASK-007.
- **ISSUE-006 — RESOLVED**. Permintaan ikon yang tiada menyebabkan 404. `<link rel="icon" href="data:,">` menghapuskan ralat tersebut. Ujian semula konsol dan pratonton produksi lulus dalam SHMO-TASK-007.

## Pemantauan teknikal
**WATCH-001 — MONITORING**. Binaan SHMO-TASK-006 berjaya dengan JavaScript 546.656 kB (gzip 135.24 kB), melebihi ambang 500 kB. Binaan akhir SHMO-TASK-007 546.658 kB (gzip 135.24 kB). Pratonton localhost mencatat load 45.6 ms dan panggilan lukisan pertama 53.4 ms. Ujian pembangunan 60.00, 60.00, 60.00 FPS. Prestasi internet belum diuji. Ambang kekal.

## Keputusan LOG-007 (sejarah sebelum penerimaan di SHMO-LOG-008)
5/74 tugasan ditanda berdasarkan dokumentasi dan pengesahan pemilik (6.8%); 0 ujian teknikal. CP00: 5/5 checklist, menunggu penerimaan batasan audit (Manual Timekeeping Guidelines tambahan belum diperoleh; tiada semakan portal bebas). CP00 belum ditutup secara formal; CP01 NOT STARTED. Seterusnya pemilik terima baseline skop teras dan batasan, kemudian setup repo dan uji aplikasi asas. Tiada commit atau penerbitan dibuat.
