# SHMO-100M — Master Blueprint V1.33
Tarikh 2 Januari 2027 | Pemilik: Project Owner | SHMO-LOG-058

Blueprint V1.33 | Matriks V1.2 | Simulator V0.0 | Garis dasar teknikal V0.3

CP00 COMPLETED (5/5) · CP01 COMPLETED (6/6) · CP02 COMPLETED (6/6) · CP03 COMPLETED (6/6) · CP04–CP10 NOT STARTED

Teknikal 23/74 (31.1%) · Diluluskan 23/74 (31.1%) · Ujian simulator 0/15 (NOT RUN)

CP01.04 COMPLETED (8/8). CP01.05 COMPLETED (10/10). CP01.06 COMPLETED (12/12). Prototaip persekitaran V0.1 disahkan dalam Chrome pada macOS. Simulator kekal V0.0.

CP02.01–CP02.06 COMPLETED. Pemilik menerima TASK-015 dan TASK-015-RESUME. V0.2 disimpan di GitHub dengan Blueprint V1.26. CP03.01 COMPLETED. Pemilik menerima TASK-016, semua 18 keputusan sementara dan batas audit. CP03.02 COMPLETED. Pemilik menerima TASK-017, sepuluh keputusan sementara dan batas audit. CP03.03 COMPLETED. Pemilik menerima sepuluh keputusan sementara TASK-018 dan batas audit. CP03.04 COMPLETED di bawah kelulusan SHMO-LOG-055. Pemilik menerima 12 keputusan TASK-019, dapatan, pembetulan atribusi dan batas audit. CP03.05 COMPLETED atas kelulusan SHMO-LOG-057. Pemilik menerima 18 keputusan TASK-020, termasuk batas D13–D16 dan pembetulan kamera individu. ISSUE-001–014 RESOLVED. WATCH-001 dan WATCH-002 MONITORING. [CP03.06](docs/checkpoints/CP03.06/REGISTER.md) COMPLETED (SHMO-LOG-059). [Laporan integrasi V1.0](docs/SHMO_INTEGRATED_RACE_ENGINE_VERIFICATION_REPORT.md). Manifest SHA-256 asal wajib disimpan dan disahkan sebelum pembangunan, diikuti perbandingan akhir.

TASK-014 · [Laporan dimensi V1.0](docs/SHMO_DIMENSIONAL_VERIFICATION_REPORT.md) · [Daftar CP02.06](docs/checkpoints/CP02.06/REGISTER.md). Lapan ukuran 100 m tepat, 16 sentuhan pad, 220/220 ujian, 24/24 semakan pelayar, 22/22 subtugasan dan 96/96 kriteria lulus. WATCH-001 MONITORING.

SHMO-TASK-013 · Lapan set blok dan 16 titik sentuhan geometri siap. Lulus 154/154 ujian automatik, 22/22 ujian pelayar, 20/20 subtugasan dan 84/84 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.05](docs/checkpoints/CP02.05/REGISTER.md).

SHMO-TASK-012 · Garisan putih, lapan nombor dan metadata ukuran siap. Lulus 108/108 ujian automatik, 20/20 ujian pelayar, 19/19 subtugasan dan 72/72 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.04](docs/checkpoints/CP02.04/REGISTER.md).

SHMO-TASK-011 · Lapan lorong nominal 1.22 m ditakrifkan dalam ruang tanpa garisan rasmi. Lulus 70/70 ujian automatik, 16/16 ujian pelayar, 17/17 subtugasan dan 61/61 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.03](docs/checkpoints/CP02.03/REGISTER.md).

SHMO-TASK-010 · Trek terakota 120 × 9.76 m merangkumi 3 m sebelum mula, 100 m larian dan 17 m selepas penamat. Lulus 38/38 ujian automatik, 14/14 ujian pelayar, 15/15 subtugasan dan 48/48 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.02](docs/checkpoints/CP02.02/REGISTER.md).

SHMO-TASK-009 · 18/18 ujian automatik (SP01–15, G01–03) dan 14/14 ujian pelayar stadium lulus. Binaan 129 ms, JavaScript 549,613 bait (+2,955), gzip 136.90 kB. WATCH-001 MONITORING, satu amaran melebihi 500 kB. Lihat [daftar CP02.01](docs/checkpoints/CP02.01/REGISTER.md). Bukti mentah kekal tempatan.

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
| SHMO-LOG-027 | V1.20 | 2027-01-01 · Project Owner menerima SHMO-TASK-007-REPORT dan meluluskan SHMO-TASK-007, CP01.06 serta CP01 COMPLETED. Blueprint V1.19, LOG-025–026, SHMO-TASK-008, pemeliharaan V0.1, commit ketiga dan push dibenarkan. ISSUE-005 dan ISSUE-006 RESOLVED, WATCH-001 MONITORING. | Kelulusan Project Owner |
| SHMO-LOG-028 | V1.20 | 2027-01-01 · Penasihat menyemak teks SHMO-TASK-008-REPORT tanpa pemeriksaan bebas komputer atau fail GitHub. Laporan mencatat 29/29 kriteria dan 12/12 subtugasan lulus. Project Owner menerima laporan, meluluskan SHMO-TASK-008 COMPLETED dan mengesahkan pemeliharaan V0.1. | SHMO-TASK-008-REPORT |
| SHMO-LOG-029 | V1.21 | Kelulusan V1.20 dan CP02.01 | Project Owner |
| SHMO-LOG-030 | V1.21 | Semakan laporan CP02.01 | SHMO-TASK-009-REPORT, semakan teks sahaja |
| SHMO-LOG-031 | V1.22 | Kelulusan V1.21 dan CP02.02 | Project Owner |
| SHMO-LOG-032 | V1.22 | Audit laporan CP02.02 | SHMO-TASK-010-REPORT, semakan teks |
| SHMO-LOG-033 | V1.23 | 2027-01-02 · Kelulusan TASK-010 dan TASK-011 dibenarkan | Project Owner |
| SHMO-LOG-034 | V1.23 | 2027-01-02 · Semakan laporan TASK-011 | Laporan bertulis sahaja |
| SHMO-LOG-035 | V1.24 | 2027-01-02 · TASK-011 diterima, TASK-012 dibenarkan | Project Owner |
| SHMO-LOG-036 | V1.24 | 2027-01-02 · Semakan TASK-012 | Laporan bertulis sahaja |
| SHMO-LOG-037 | V1.25 | 2027-01-02 · TASK-012 APPROVED, CP02.04 COMPLETED, TASK-013 dibenarkan | Project Owner menerima kesemua 11 keputusan TASK-012 |
| SHMO-LOG-038 | V1.25 | 2027-01-02 · TASK-013 PASSED | SHMO-TASK-013-REPORT |
| SHMO-LOG-039 | V1.26 | 2027-01-02 · TASK-013 APPROVED, CP02.05 COMPLETED | Project Owner |
| SHMO-LOG-040 | V1.26 | 2027-01-02 · TASK-014 PASSED | SHMO-TASK-014-REPORT |
| SHMO-LOG-041 | V1.27 | 2027-01-02 · Pemilik membenarkan TASK-015 dan penyimpanan V0.2 | Project Owner |
| SHMO-LOG-042 | V1.27 | 2027-01-02 · TASK-015 BLOCKED | Baris kosong akhir tests/dimensional-verification.test.js, kriteria 32 gagal. 36/47 lulus, satu gagal, sepuluh tersekat. Tiada commit keempat atau push ketika itu. |
| SHMO-LOG-043 | V1.27 | 2027-01-02 · TASK-015-RESUME dibenarkan | Buang tepat satu baris kosong akhir, satu pengecualian SHA-256 dan sambung TASK-015 secara terkawal. |
| SHMO-LOG-044 | V1.27 | 2027-01-02 · TASK-015-RESUME PASSED | 15/15 asal, 14/14 sambungan, 47/47 kriteria, 220/220 ujian, 4/4 kawalan negatif. ISSUE-011 RESOLVED. Commit keempat 8771a87fb2f5cc650e9e77b2c0783ffcb3b13fc8 diselaraskan ke GitHub. V0.2 disimpan, 37 fail dijejak, 256 bukti peribadi, direktori kerja bersih. |
| SHMO-LOG-045 | V1.28 | 2027-01-02 · Pemilik membenarkan TASK-016 dan pelan enam tugas CP03 | Project Owner |
| SHMO-LOG-046 | V1.28 | 2027-01-02 · TASK-016 lulus teknikal | 88/88 kriteria, 20/20 subtugasan, 220/220 sejarah, 47/47 atlet, 267/267 gabungan, 24/24 pelayar, 285/285 SHA-256. Lapan atlet, 16 mesh dan 17 nod setiap model, 14 geometri bersama, satu bahan. Purata 59.9757 FPS, P95 terburuk 17.6 ms. 301 bukti peribadi. Tiada staging, commit atau push. |
| SHMO-LOG-047 | V1.29 | CP03.01 diterima | TASK-017 dibenarkan |
| SHMO-LOG-048 | V1.29 | Audit TASK-017 | 346/346 ujian. ISSUE-013 dibuka selepas gangguan, 108 nilai asal belum tersedia. |
| SHMO-LOG-049 | V1.29 | Pemulihan dibenarkan | TASK-017-RESUME 40/40 kriteria, 15/15 subtugasan. 108/108 dipulihkan, 333/333 sepadan. |
| SHMO-LOG-050 | V1.29 | CP03.02 lulus teknikal | TASK-017 108/108 kriteria, 24/24 subtugasan. Cadangan penutupan ISSUE-013 tanpa pengecualian. |
| SHMO-LOG-051 | V1.30 | Pemilik menerima TASK-017 dan pemulihan, CP03.02 COMPLETED | ISSUE-013 RESOLVED tanpa pengecualian. TASK-018 dibenarkan. |
| SHMO-LOG-052 | V1.30 | TASK-018 | TASK-018 lulus teknikal. 104/104 kriteria, 22/22 subtugasan, 346/346 sejarah + 77/77 baharu = 423/423 ujian, 9/9 kawalan negatif baharu, 24/24 pelayar, 42/42 jadual, 494/494 fail diakaunkan, sifar perubahan tanpa izin. |
| SHMO-LOG-053 | V1.31 | CP03.03 COMPLETED | Pemilik menerima TASK-018 dan membenarkan TASK-019. |
| SHMO-LOG-054 | V1.31 | Audit TASK-019 | TASK-019 lulus teknikal. 108/108 kriteria, 22/22 subtugasan, 423/423 sejarah + 70/70 baharu = 493/493, 14/14 kawalan negatif baharu, 24/24 pelayar, 5/5 seed, 24/24 sempadan, 104/104 perbandingan bingkai, 545/545 fail, sifar perubahan tanpa izin. |
| SHMO-LOG-055 | V1.32 | CP03.04 COMPLETED | Pemilik menerima TASK-019 dan membenarkan TASK-020. |
| SHMO-LOG-056 | V1.32 | Audit TASK-020 | TASK-020 lulus teknikal. 140/140 kriteria, 26/26 subtugasan, 493/493 sejarah + 81/81 baharu = 574/574 ujian, 25/25 kawalan negatif baharu (56/56 keseluruhan), 28/28 pelayar, 3/3 prestasi, 8,000/8,000 profil, 624/624 pemerhatian atlet-masa, 603/603 fail, sifar perubahan tanpa izin. |
| SHMO-LOG-057 | V1.33 | CP03.05 COMPLETED | Pemilik menerima TASK-020 dan membenarkan TASK-021. |
| SHMO-LOG-058 | V1.33 | Audit CP03.06 | TASK-021 lulus dengan 136/136 kriteria, 25/25 subtugasan, 663/663 ujian, 72/72 kawalan negatif, 30/30 semakan pelayar dan 700/700 fail asal. Audit meliputi 8,040 profil, 47,472 pemerhatian geometri dan 9,984 perbandingan bingkai pada purata sekitar 59.997 FPS. Tiada perubahan tanpa izin atau perubahan kod pengeluaran dalam TASK-021. |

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

### SHMO-LOG-027 — Skop penerbitan
Hanya daftar ujian pelayar yang lulus audit privasi boleh diterbitkan sebagai bukti. Tangkapan skrin dan JSON mentah mesti kekal tempatan. CP02 belum dibenarkan. Kemajuan 11/74 (14.9%).

### SHMO-LOG-028 — Bukti sejarah
Menurut SHMO-TASK-008-REPORT, Blueprint V1.19 diselaraskan secara tempatan dan di GitHub, LOG-025 dan LOG-026 direkodkan dan Matriks V1.2 dikekalkan. Enam isu RESOLVED, WATCH-001 MONITORING, tiada halangan baharu. Sumber V0.1 dan konfigurasi pakej kekal. Binaan berjaya (kod 0, 118 ms), JavaScript 546,658 bait (gzip 135.24 kB), saiz sama seperti Task 007. npm audit ketika itu melaporkan sifar kerentanan diketahui. 17 fail lulus semakan privasi. Daftar pelayar ditapis dan diterbitkan. Semua 34 tangkapan skrin dan 10 JSON mentah kekal tempatan dengan 44 checksum sepadan sebelum dan selepas penerbitan.

Commit ketiga `eb874173f14cb9a1fa2c4cd764f1f5322cb44d5d` (`feat: establish browser-validated SHMO v0.1 baseline`) berinduk `7a9da258ae49fb7e14771db6b331ff1939470343`. Push berjaya (kod 0), HEAD, origin/main dan main GitHub sepadan. 17 hash blob sepadan, ahead/behind 0/0, ruang kerja dan indeks bersih, tiga commit kekal. V0.1 diselaraskan, ujian pelayar sejarah 15/15 lulus, T01–T15 NOT RUN, projek 11/74 (14.9%), CP02 NOT STARTED.

Peranti mudah alih fizikal, Safari dan Firefox belum diuji. Latensi paparan fizikal dan prestasi internet sebenar belum diukur. Prestasi kubus tidak menentukan prestasi stadium. Pemasaan simulator dan pematuhan WA belum diuji. Bukti peribadi tiada sandaran GitHub. GitHub Pages tidak diaktifkan.

Project Owner kemudian membenarkan CP02.01, seni bina modular dan sistem tangan kanan XYZ dengan satu unit semeter. X positif arah larian, Y ketinggian, Z sisi. Y=0 aras tanah. X=0 dan X=100 ialah sisi rujukan ukuran mula dan sisi dekat penamat, bukan pusat cat.

### CP02.01 — Reka bentuk sementara
Rujukan WA01–03 dan lapan lorong projek ditetapkan dalam src/config/world-config.js. Ruang simpanan X −3 hingga 117 dan Z 0 hingga 9.76 berukuran 120 × 9.76 m (1,171.2 m²). Paparan neutral boleh ditanggalkan. Tiada lorong atau garisan. Tapak 160 × 112 m (X −23…137, Z −88…24) memberi ruang pengembangan. Padang 128 × 52 m (Z −57…−5), tribun 122 m dengan 14 tingkat dan 2,464 tempat duduk, kanopi lapan bahagian serta empat menara setinggi 23.4 m ialah pilihan reka bentuk projek, bukan ukuran rasmi WA. Kamera pemeriksaan perspektif sementara, pencahayaan siang dan geometri berulang secara instans. Ujian prestasi menggunakan mod pembangunan berterusan. Paparan biasa statik. Tiada pengesahan masa perlumbaan.

### SHMO-LOG-029 — Autorisasi sejarah
Project Owner menerima SHMO-TASK-008, mengesahkan pemeliharaan V0.1 dan meluluskan V1.20 serta penyelarasan LOG-027 dan LOG-028. ISSUE-001 hingga ISSUE-006 kekal RESOLVED dan WATCH-001 MONITORING. Pemilik membenarkan permulaan CP02, XYZ, skala satu unit semeter, seni bina modular dan TASK-009 untuk CP02.01 sahaja. Tiada kebenaran commit, push atau pembangunan CP02.02 ketika itu. CP00 5/5, CP01 6/6, CP02 0/6, keseluruhan 11/74 (14.9%), ujian simulator 0/15 NOT RUN.

### SHMO-LOG-030 — Semakan penasihat
Penasihat menyemak teks SHMO-TASK-009-REPORT sahaja tanpa menjalankan semula ujian. Menurut laporan Codex tersebut, TASK-009 PASSED dan CP02.01 PASSED menunggu penerimaan pemilik. Kriteria 36/36, subtugasan 14/14, ujian ruang 18/18 dan pelayar 14/14 lulus. Blueprint tempatan V1.20, GitHub V1.19, matriks V1.2, prototaip V0.2 dalam pembangunan. Koridor 120 × 9.76 m tanpa halangan kekal, tapak 160 × 112 m, padang 128 × 52 m, tribun 122 m dan 2,464 tempat duduk. G01 gagal pada awalnya akibat jangkaan Float32. Pengiraan jangkaan dibetulkan tanpa mengubah geometri stadium (ISSUE-007).

Purata 59.998 FPS, P95 terburuk 17.7 ms, maksimum 21.0 ms, 9 panggilan lukisan dan 31,946 segi tiga setiap bingkai. Binaan dan pratonton produksi lulus. JavaScript 549.61 kB, gzip 136.90 kB, WATCH-001 MONITORING. Bukti peribadi 64 fail, lapan fail dijejak berubah, lima fail baharu layak, indeks kosong, tiga commit sedia ada, tiada commit atau push baharu. CP02 1/6 (16.7%), keseluruhan 12/74 (16.2%), ujian simulator 0/15 NOT RUN, CP02.02 NOT STARTED ketika itu.

### Keputusan pemilik semasa — CP02.02
Project Owner menerima SHMO-TASK-009 dan mengesahkan CP02.01 COMPLETED. Pemilik meluluskan V1.21, penyelarasan LOG-029 dan LOG-030, ISSUE-007 RESOLVED, WATCH-001 MONITORING, permukaan terakota dan modul trek berasaskan WORLD_CONFIG untuk CP02.02 sahaja. Commit, push dan pembangunan CP02.03 memerlukan kelulusan baharu.

### CP02.02 — Trek lurus
Modul track.js menggunakan CORRIDOR daripada WORLD_CONFIG. Dua segi tiga berkongsi bucu dengan bukaan tanah pada Y=0. Empat trapezium menggantikan muka atas penuh supaya tiada pertindihan. Permukaan sementara dibuang. Warna #B65D47 ialah pilihan projek, bukan syarat WA. Kamera Tribun turut merangkumi trek. G02 dan G03 kini merujuk trek sebenar dengan pemeriksaan aras, sempadan dan halangan dikekalkan.

### SHMO-LOG-031 — Kelulusan terdahulu
Project Owner menerima SHMO-TASK-009, mengesahkan CP02.01 COMPLETED dan meluluskan Blueprint V1.21 serta penyelarasan LOG-029 dan LOG-030. ISSUE-001 hingga ISSUE-007 RESOLVED, WATCH-001 MONITORING. Permukaan terakota, modul trek dan ukuran daripada WORLD_CONFIG diluluskan untuk CP02.02 sahaja. Tiada kebenaran commit, push atau CP02.03 pada ketika itu. CP00 5/5, CP01 6/6, CP02 1/6, keseluruhan 12/74 (16.2%), ujian simulator 0/15 NOT RUN.

### SHMO-LOG-032 — Audit laporan CP02.02
Penasihat projek menyemak teks SHMO-TASK-010-REPORT tanpa menjalankan ujian atau memeriksa tangkapan skrin tempatan secara bebas. Semua angka sejarah berikut berasal daripada laporan Codex tersebut. TASK-010 PASSED, CP02.02 PASSED menunggu penerimaan pemilik. Kriteria 48/48, subtugasan 15/15, ujian ruang 18/18, trek 20/20, gabungan 38/38, pelayar 14/14, prestasi 3/3 dan perbandingan hash 72/72 lulus. Binaan, pratonton dan audit privasi lulus tanpa isu aplikasi baharu.

Trek X −3 hingga 117 m, Z 0 hingga 9.760000228882 m, Y=0, variasi menegak 0 m, tiada halangan kekal. Panjang 120 m (3 + 100 + 17), lebar nominal 9.76 m, luas 1,171.200027466 m². Toleransi perisian 0.000001 m dan 0.00012 m². Toleransi fizikal lebar lorong ±0.01 m. Modul track.js menggunakan empat bucu dan dua segi tiga berindeks. Bukaan tanah mengelakkan pertindihan. Terakota #B65D47, kekasaran 0.94, kemetalan 0. Seni bina stadium dikekalkan tanpa lorong individu atau garisan rasmi ketika itu.

Purata 59.9985 FPS, P95 terburuk 18.1 ms, maksimum 18.8 ms, 5,400 sela, sifar ketidakpadanan dan sifar sela melebihi 50 ms. Sembilan panggilan lukisan, 31,952 segi tiga, empat geometri dan tiga tekstur. JavaScript 550,199 bait (gzip 137.15 kB), jumlah 553,362 bait, 124 ms. Amaran 500 kB dikekalkan, WATCH-001 MONITORING.

64 bukti lama + 24 PNG + 5 JSON = 93 fail peribadi diabaikan Git. Penasihat mencatat perbezaan nama fail potret mudah alih. Semakan tempatan TASK-011 mendapati kedua-dua fail wujud. 07-mobile-portrait.png menunjukkan stadium dan 07-mobile-portrait-track.png menunjukkan trek. Tiada penamaan semula. Tiada penerbitan. Tiga commit, 17 fail dijejak, lapan berubah, lapan baharu layak, sifar staging, commit baharu atau push. HEAD, origin/main dan main GitHub sepadan. CP02 2/6 (33.3%), keseluruhan 13/74 (17.6%), ujian simulator 0/15 NOT RUN, CP02.03 NOT STARTED ketika itu.

### Keputusan semasa pemilik
Project Owner menerima TASK-010 dan mengesahkan CP02.02 COMPLETED. V1.22, penyelarasan LOG-031 dan LOG-032 serta lanes.js untuk lapan lorong nominal 1.22 m berdasarkan WORLD_CONFIG diluluskan dengan syarat orientasi dan sempadan WA disemak dahulu. ISSUE-001 hingga ISSUE-007 kekal RESOLVED, WATCH-001 MONITORING. Hanya CP02.03 dibenarkan. Commit, push dan CP02.04 memerlukan kelulusan lanjut.

### CP02.03 — Orientasi dan sempadan
Semakan terus sebelum pelaksanaan menggunakan [peraturan WA edisi 2026](https://worldathletics.org/download/download?filename=e7faf2e8-0385-4686-bbd0-acdb5d958e8f.pdf&urlslug=Competition+and+Technical+Rules+%E2%80%93+2026+Edition) TR14.1–14.5, Rajah TR14, TR16.1, TR17.2.1–2 serta [Manual Kemudahan 2019](https://worldathletics.org/responsive/download/downloaddirect?filename=7d39b677-8043-45f4-89f4-6c8814023057.pdf&urlslug=track+and+field+facilities+manual+2019+edition+-+chapters+1-3) §2.2.2.1, Rajah 2.2.2.1. Pindaan Disember 2026 disemak melalui matriks V1.2 sahaja (WA4). Tiada pensijilan WA.

TR17.2.1 menetapkan bahagian dalam di kiri dan lorong pertama di situ untuk acara berselekoh. TR17.2.2 membenarkan kedua-dua orientasi bagi larian lurus. TR16.1 menetapkan susunan mula dari kiri ke kanan menghadap arah larian. SHMO memilih padang di kiri berdasarkan geometri sebenar (Z −57 hingga −5). +X × +Y = +Z ke kanan. Lorong 1 bermula pada Z=0, lorong 8 berakhir pada Z=9.76. TR14.5 menyarankan sekurang-kurangnya lapan lorong bagi kategori World Rankings Competition 1(a–c) dan 2(a–b). Bilangan tepat lapan ialah keputusan projek.

TR14.3 mengekalkan rujukan X=0 dan 100. TR14.4 menetapkan lebar nominal sama 1.22 m ±0.01 m termasuk garisan putih kanan 0.05 m. Metadata garisan ialah [maks Z − 0.05, maks Z], pusat maks Z − 0.025. Sempadan dalam tertakluk kepada TR14.1 dan perlu dinilai secara berasingan dalam CP02.04. Pusat lorong SHMO ialah rujukan penempatan. Ia tidak menentukan laluan wajib atau garis ukuran TR14.2. Tiada cat rasmi atau blok dibina.

### SHMO-LOG-033 — 2 Januari 2027
Project Owner menerima TASK-010, menutup CP02.02 dan meluluskan TASK-011, modul lanes.js serta lapan lorong nominal 1.22 m berasaskan WORLD_CONFIG. Semakan orientasi WA diwajibkan. ISSUE-001 hingga ISSUE-007 kekal RESOLVED, WATCH-001 MONITORING. Tiada staging, commit, push atau pembangunan CP02.04 dibenarkan ketika itu.

### SHMO-LOG-034 — 2 Januari 2027
Menurut SHMO-TASK-011-REPORT, TASK-011 PASSED. CP02.03 PASSED menunggu penerimaan pemilik pada masa itu. Penasihat menyemak laporan bertulis tanpa menjalankan aplikasi atau memeriksa tangkapan skrin asal dan JSON mentah secara bebas. Kriteria 61/61, subtugasan 17/17, ujian stadium 18/18, trek 20/20, lorong 32/32, gabungan 70/70, pelayar 16/16 dan perbandingan hash 106/106 lulus.

WORLD_CONFIG dan CORRIDOR menentukan lapan lorong 1.22 m, jumlah 9.76 m. Lorong 1 terdekat dengan padang dan 8 terjauh. Larian +X, kiri −Z dan kanan +Z. Selang garisan kanan termasuk dalam lebar nominal. Tiada mesh cat kekal ketika itu. Purata asas 59.9983 FPS, P95 terburuk 17.7 ms, maksimum 17.8 ms, sifar ketidakpadanan, sembilan panggilan lukisan dan 31,952 segi tiga.

Binaan dan pratonton produksi lulus. JavaScript 550,792 bait, gzip 137.38 kB, jumlah 554,517 bait, 122 ms. Tambahan 24 PNG dan 6 JSON menjadikan 123 bukti peribadi diabaikan Git. Perbezaan nama fail potret sejarah diselesaikan. Tiada kecacatan aplikasi baharu dilaporkan, tiada commit atau push baharu. Kemajuan teknikal 14/74, diluluskan 13/74, ujian simulator 0/15 NOT RUN.

### Keputusan pemilik semasa
TASK-011 APPROVED, CP02.03 COMPLETED. Pemilik membenarkan CP02.04 IN PROGRESS, Blueprint V1.23, LOG-033 dan LOG-034, modul markings.js dan semakan sisi X=0 serta 100. Pemilik menerima orientasi TR16.1 dan TR17.2.2 serta batasan sejarah capaian pindaan. Kemajuan diluluskan 14/74, CP02 3/6. ISSUE-001 hingga ISSUE-007 RESOLVED, WATCH-001 MONITORING. Tiada kebenaran staging, commit, push atau CP02.05.

### CP02.04 — Rujukan cat dan ukuran
TR14.1–4, TR16.1, TR17.2, TR18.1–2, TR19.2, Manual §2.2.1.6 dan §2.2.2.1 serta pelan WA disemak. Pindaan Disember 2026 berjaya dicapai secara langsung kali ini tanpa perubahan kepada geometri berkaitan. Rujuk jadual sumber dalam [daftar CP02.04](docs/checkpoints/CP02.04/REGISTER.md). Tiada pensijilan WA.

Jalur dalam putih Z −0.05…0 di atas tanah rata sedia ada. Lapan jalur kanan 0.05 m mengikut lanes.js, termasuk sempadan luar. Untuk trek lurus ini SHMO memilih X −3…100.05. Garisan melintang Z 0…9.76 pada X 0…0.05 dan 100…100.05. Sisi jauh mula 0 dan sisi dekat tamat 100 menghasilkan 100 m tepat, berasingan daripada pusat 0.025 dan 100.025. Satah X=100 hanya metadata. Tanda hitam persilangan kanan terhad pada 0.02 m pertama selepas sisi dekat. Nombor pilihan 1–8 putih berukuran 1 × 0.6 m sebelum tamat, menghadap pelari. Satu mesh berindeks pada Y=0 menggunakan polygon offset untuk kedalaman paparan sahaja.

Bucu Float32 hujung jauh cat tamat menyimpang +0.000003051758 m, kurang daripada setengah ULP setempat. Had perisian 0.000001 m bagi definisi dan jarak dikekalkan. Dua gangguan fokus semasa larian kedua menyebabkan sampel dibuang dan pemanasan diulang. Ketiga-tiga sampel diterima lulus tanpa ketidakpadanan. Tiada isu aplikasi baharu.

### SHMO-LOG-035 — 2 Januari 2027
Project Owner menerima TASK-011, menutup CP02.03 dan membenarkan CP02.04 serta TASK-012. Pemilik menerima orientasi TR16.1 dan TR17.2.2 dan batasan sejarah capaian pindaan Disember 2026. Modul markings.js dan rujukan X=0 serta X=100 tertakluk kepada semakan WA diluluskan. ISSUE-001 hingga ISSUE-007 kekal RESOLVED, WATCH-001 MONITORING. Kemajuan diluluskan 14/74. Tiada kebenaran staging, commit, push atau CP02.05 ketika itu.

### SHMO-LOG-036 — 2 Januari 2027
Menurut SHMO-TASK-012-REPORT, TASK-012 PASSED, CP02.04 PASSED menunggu penerimaan pemilik ketika itu. Penasihat menyemak laporan bertulis sahaja tanpa menjalankan aplikasi, memeriksa tangkapan skrin asal atau JSON mentah atau mendapatkan sendiri pindaan WA. Kriteria 72/72, subtugasan 19/19, stadium 18/18, trek 20/20, lorong 32/32, cat 38/38, gabungan 108/108, pelayar 20/20, hash 139/139, tujuh saiz paparan dan tiga larian prestasi lulus.

Purata 59.9982 FPS, P95 terburuk 17.6 ms, maksimum 17.8 ms, sifar ketidakpadanan. Sepuluh panggilan lukisan, 32,118 segi tiga, lima geometri dan tiga tekstur. Binaan dan pratonton lulus. JavaScript 553,228 bait, gzip 138.22 kB, jumlah 557,552 bait, 132 ms. Tambahan 26 PNG dan 7 JSON menjadikan 156 bukti peribadi diabaikan Git. Ukuran sebenar 100.000000 m dari sisi X=0 ke sisi X=100. Codex mendapatkan dan menyemak sendiri pindaan Disember 2026 tanpa menemui perubahan berkaitan geometri cat. Tiada kecacatan aplikasi baharu tertunggak, commit atau push baharu. Kemajuan teknikal 15/74, diluluskan 14/74, T01–T15 NOT RUN.

### Keputusan pemilik semasa
TASK-012 APPROVED, CP02.04 COMPLETED. Pemilik membenarkan CP02.05 IN PROGRESS, TASK-013, modul starting-blocks.js, V1.24 serta LOG-035 dan LOG-036. Diluluskan 15/74, CP02 4/6. Pemilik menerima semakan WA termasuk pindaan Disember 2026 dan mengekalkan ISSUE-001 hingga ISSUE-007 RESOLVED dan WATCH-001 MONITORING. Sebelas keputusan TASK-012 diterima bersama reka bentuk stensil putih prosedur.

1. Jalur X −3 hingga 100.05.
2. Sempadan dalam Z −0.05 hingga 0.
3. Nombor sejurus sebelum tamat.
4. Saiz nombor 1.00 × 0.60 m.
5. Jarak nombor 0.50 m sebelum tamat.
6. Tiada nombor kedua di mula.
7. Tanda persilangan hitam 50 × 20 mm.
8. Satu mesh cat berindeks.
9. Polygon offset tanpa perubahan aras fizikal.
10. Paparan Atas, Mula dan Tamat.
11. Had perwakilan Float32 setempat dengan ujian tepat sisi ukuran.

### CP02.05 — Blok permulaan
[Peraturan WA 2026](https://worldathletics.org/download/download?filename=e7faf2e8-0385-4686-bbd0-acdb5d958e8f.pdf&urlslug=Competition+and+Technical+Rules+%E2%80%93+2026+Edition) TR15.1–15.4 ms102–103, TR16.3 ms105 dan TR16.6. Blok wajib dalam 100 m. Dua plat condong pada rangka tegar, permukaan sesuai untuk kasut berpaku, pelarasan membujur yang dikunci dan penetapan pada trek tanpa gerakan. Tiada bahagian boleh meliputi garisan mula. Pengecualian terhad bagi belakang rangka ke arah luar tanpa menghalang atlet lain tidak digunakan. Kedua-dua kaki menyentuh plat semasa posisi mula dan Set. Pada kedudukan awal kedua-dua tangan dan sekurang-kurangnya satu lutut menyentuh tanah. Kedua-dua tangan kekal di tanah ketika Set.

TR15.3 memerlukan SIS diperakui bagi World Rankings Competition 1(a–c), 2(a–b) dan prestasi dikemukakan untuk pengesahan rekod dunia di bawah CR32. Disyorkan bagi pertandingan lain. TR15.4 mengawal penggunaan blok penganjur. [Panduan mula Disember 2022](https://worldathletics.org/download/download?filename=c026ec66-6739-4792-b977-d63362fff3fc.pdf&urlslug=Starting+Guidelines) dan matriks WA04–06 menyokong semakan persediaan. Manual 2019 Bab 3 membincangkan permukaan kawasan penetapan. Pindaan Disember 2026 tidak mengubah geometri blok. Tiada SIS, sensor, daya, isyarat mula, atlet, pengesanan atau pensijilan WA.

[Spesifikasi peralatan PBS-03 §II](https://www.sportartikel-schneider.de/mediafiles/Sonstiges/Polanik_PDF/16-05-30-PBS-03-technical-specification.pdf) memberi perbandingan skala sahaja. Pilihan sementara SHMO ialah rel 900 × 70 × 49 mm, dua plat 180 × 140 × 20 mm, depan kiri 45° pada X −0.48 m, belakang kanan 60° pada X −0.78 m, ofset sisi ±0.113 m dan jarak mula 0.20 m. Titik penetapan, mekanisme kunci dan pad beralur ialah perwakilan visual. Pelarasan melalui definisi untuk kerja akan datang, tanpa kawalan pengguna. Satu geometri berinstans dan satu bahan. Konfigurasi ini belum disahkan secara biomekanik.

Pemeriksaan awal mengesan baki Y −5.22 × 10⁻¹¹ m, dijajarkan kepada sifar pada tapak. SB13 gagal dahulu (45/46) akibat perbandingan sudut darjah dengan ambang angka yang tidak sesuai. Ujian semula memeriksa sudut nominal tepat dan normal Float32 dalam had 10⁻⁶ rad. 46/46 dan 154/154 lulus. Tiada perubahan ujian lama.

### SHMO-LOG-037 — 2 Januari 2027

Pemilik menerima TASK-012 termasuk semua sebelas keputusan di atas, menutup CP02.04 dan membenarkan TASK-013.

### SHMO-LOG-038 — 2 Januari 2027

TASK-013 PASSED. Lulus 84/84 kriteria, 20/20 subtugasan, 108/108 regresi, 46/46 ujian blok, 154/154 keseluruhan, 22/22 pelayar, 3/3 larian prestasi serta dua pemerhatian tambahan. 175/175 SHA-256 sepadan. Lapan set, lapan rel, 16 plat dan 16 titik sentuhan geometri. Purata 59.9966 FPS, P95 terburuk 18.6 ms. JavaScript 558,192 bait, gzip 140.21 kB. 196 fail bukti peribadi. Tiada staging, commit atau push.

### Kelulusan sebelum audit CP02.06

Pemilik menerima TASK-013, menutup CP02.05 dan meluluskan V1.25, penyelarasan kedua-dua log, batas semakan WA dan penasihat, laporan dimensi V1.0 serta audit TASK-014. Keputusan prototaip SHMO yang diterima berikut bukan spesifikasi universal WA.

1. Central rail dimensions · 900 × 70 × 49 mm.
2. Footplate dimensions · 180 × 140 × 20 mm.
3. Front inclination · 45°.
4. Rear inclination · 60°.
5. Left foot forward and right foot rearward.
6. Contact-centre X positions · −0.48 m and −0.78 m.
7. Lateral offsets · ±0.113 m.
8. Starting-line clearance · 0.20 m.
9. Adjustment station pitch · 30 mm.
10. Twenty-three visible adjustment indicators.
11. Ground supports and visible anchor heads.
12. Dark contact pads with grip strips.
13. Shared instanced geometry and material.
14. Numerical contact-coordinate and normal-vector visualization.
15. Production close-up defaulting to Lane 4.
16. Five equipment inspection angles.
17. Ground-coordinate residual correction and separate angular tolerance.

Audit CP02.06 lulus secara teknikal. Bukti dan keputusan terperinci dalam laporan dimensi. Pada akhir TASK-014, CP02 masih menunggu penerimaan pemilik dan CP03 belum dibenarkan.

### SHMO-LOG-039 — 2 Januari 2027

Project Owner menerima TASK-013 dan CP02.05, kesemua 17 keputusan sementara blok di atas serta laporan dimensi V1.0 sebagai hasil yang dikehendaki. Pemilik membenarkan CP02.06 dan TASK-014. ISSUE-001 hingga ISSUE-009 RESOLVED. WATCH-001 MONITORING.

### SHMO-LOG-040 — 2 Januari 2027

TASK-014 PASSED. Lulus 96/96 kriteria, 22/22 subtugasan, 154/154 regresi sejarah dan 66/66 ujian dimensi bebas termasuk empat kawalan negatif, keseluruhan 220/220. Lulus 24/24 semakan pelayar merangkumi tujuh saiz paparan. SHA-256 sepadan 222/222. Lapan lorong masing-masing berukuran 100.000 m secara bebas, lapan set blok, 16 plat dan 16 rekod sentuhan disahkan.

Tiga larian asas lulus dengan purata 59.9983 FPS dan P95 terburuk 17.4 ms. Dua pemerhatian tambahan direkodkan. Binaan dan pratonton produksi lulus. JavaScript 558,192 bait, gzip 140.21 kB. Tambahan 46 tangkapan skrin dan 14 JSON menjadikan 256 fail bukti peribadi. SHMO Dimensional Verification Report V1.0 siap. Tiada perubahan kod aplikasi, staging, commit atau push dalam TASK-014.

### Keputusan pemilik selepas CP02

Project Owner menerima TASK-014, CP02.06, laporan dimensi V1.0 berdasarkan laporan Codex serta batas audit. CP02 COMPLETED (6/6). Pemilik meluluskan V1.26, LOG-039 dan LOG-040, V0.2 sebagai garis dasar teknikal serta TASK-015 untuk satu commit keempat dan satu push ke main. Kesemua 256 fail bukti kekal tempatan di luar Git. CP03 belum dibenarkan.

Geometri digital lulus semakan WA dalam TASK-014. Peraturan wajib dibezakan daripada pilihan reka bentuk sementara SHMO. Pengesahan menyeluruh pindaan seterusnya tidak tersedia. Tiada pensijilan WA. Operasi peralatan fizikal dan biomekanik atlet belum disahkan. TASK-015 tidak mengulang audit peraturan.

### Kelulusan selepas penyimpanan V0.2

Pemilik menerima TASK-015 dan sambungannya, menutup penyimpanan V0.2 serta meluluskan pelan modular atlet dan enjin perlumbaan. Pelaksanaan terhad kepada CP03.01. Semua dimensi badan adalah sementara. Rujukan torso berasingan daripada pelvis dan anggota. CP05 perlu menilai semula anatomi yang layak mengikut peraturan WA sebelum sebarang pengesanan penamat.

| Task | Checkpoint | Scope |
|---|---|---|
| TASK-016 | CP03.01 | Basic Athlete Models |
| TASK-017 | CP03.02 | Athlete Identity and Lane Assignment |
| TASK-018 | CP03.03 | Race Clock and Simulation Engine |
| TASK-019 | CP03.04 | Athlete Reaction Model |
| TASK-020 | CP03.05 | Sprint Acceleration and Velocity |
| TASK-021 | CP03.06 | Integrated Race Engine Verification |

### Kelulusan selepas CP03.01

Pemilik menutup CP03.01 dan menerima 18 keputusan TASK-016. Pelan enam tugas dikekalkan. Kelulusan semasa meliputi identiti, lorong, bib dan posisi statik “On your marks” dengan kedua-dua tangan, lutut kanan dan kedua-dua kasut bersentuhan. Tiada peralihan Set, jam atau gerakan. GitHub kekal V1.26. Semakan TR16.1 merujuk garisan dan penomboran. Arahan terkandung dalam TR16.2.1, dan sentuhan dalam TR16.3. Matriks V1.2 kekal. Tiada pensijilan WA.

## Daftar isu
- **ISSUE-001 — RESOLVED**. Dalam SHMO-TASK-002, ralat awal `.git: Operation not permitted` diatasi dengan kebenaran pelaksanaan lebih tinggi yang diluluskan. Git berjaya dimulakan.
- **ISSUE-002 — RESOLVED**. Dalam SHMO-TASK-002, `user.name` belum ditetapkan dan `user.email` telah ditetapkan. Kesesuaian alamat asal untuk penerbitan awam belum disahkan. Project Owner membenarkan identiti tempatan bagi SHMO. Dalam SHMO-TASK-004, identiti tempatan, pengarang dan pembuat commit disahkan menggunakan Project Owner dan alamat noreply GitHub yang diluluskan. Konfigurasi global tidak berubah.
- **ISSUE-003 — RESOLVED**. Dalam SHMO-TASK-003, `git ls-remote origin` gagal dengan kod 128 (`Could not resolve host: github.com`). Percubaan kedua dengan akses rangkaian terhad yang diluluskan berjaya dengan kod 0 tanpa rujukan. Project Owner meluluskan penyelesaian ini. Sambungan seterusnya dan push pertama berjaya. Semasa TASK-015-RESUME, semakan baca sahaja GitHub tamat masa selepas kira-kira 75 saat. Cubaan semula terhad berjaya. Hanya satu push dibenarkan dan dilaksanakan.
- **ISSUE-004 — RESOLVED**. Dalam SHMO-TASK-006, jarak kira-kira 0.042 unit diatasi menggunakan sempadan geometri sebenar. Ujian automatik susulan lulus. Tiada ruang jelas antara kubus dan grid semasa ujian pelayar SHMO-TASK-007.

- **ISSUE-005 — RESOLVED**. Satu dimensi tertinggal. `new RoundedBoxGeometry(2, 2, 4, 0.09)` dibetulkan kepada `new RoundedBoxGeometry(2, 2, 2, 4, 0.09)`. Ukuran 2 × 2 × 2 unit, Y minimum 0 dan maksimum 2. Paparan pelayar dan regresi lulus dalam SHMO-TASK-007.
- **ISSUE-006 — RESOLVED**. Permintaan ikon yang tiada menyebabkan 404. `<link rel="icon" href="data:,">` menghapuskan ralat tersebut. Ujian semula konsol dan pratonton produksi lulus dalam SHMO-TASK-007.
- **ISSUE-007 — RESOLVED**. G01 TASK-009 menjangka tinggi menara 23.399999618530273 m tetapi mengukur 23.399999976158142 m. Reka bentuk 23.4 m. Pengiraan jangkaan dibetulkan mengikut perwakilan komponen Float32. Geometri stadium tidak berubah dan 18/18 ujian ruang lulus.

- **ISSUE-008 — RESOLVED**. Baki Y −5.22 × 10⁻¹¹ m dijajarkan ke tanah nominal. Ujian semula mengesahkan Y minimum sifar.
- **ISSUE-009 — RESOLVED**. SB13 mengukur 60.00000820725224° berbanding 60°. Semakan nominal tepat dikekalkan dengan had sudut berasingan 10⁻⁶ rad untuk normal Float32. Geometri nominal kekal, 154/154 lulus.

- **ISSUE-010 — RESOLVED**. Ujian bebas awal 58/66. Lapan semakan kelegaan sisi menjangka 419 mm. Lebar pivot terluar 158 mm memberikan kelegaan 418 mm. Pembetulan pada ujian pengesahan baharu sahaja menghasilkan 66/66 dan 220/220 keseluruhan. Geometri produksi, semakan sejarah dan toleransi angka kekal. Bukti kegagalan asal disimpan.

- **ISSUE-011 — RESOLVED**. Kriteria 32, BP12 gagal pada baris 283. Hanya satu LF tambahan dibuang tanpa mengubah logik, toleransi atau semakan. SHA-256 diluluskan `2683a4629382dba3416df8fa3195e5114cec952702f6ff9705fc6204ba632642`. 288 hash lain kekal. Semakan Git lulus dengan kod 0.

- **ISSUE-012 — RESOLVED**. Dalam TASK-016, matriks induk belum dikemas kini semasa ukuran putaran lutut. Pembetulan fungsi ukuran ujian baharu mengekalkan semakan asal dan geometri produksi. Ujian atlet lulus 47/47.

## Pemantauan teknikal

TASK-017 · WATCH-001 MONITORING. JavaScript 571,287 bait (+8,963), gzip 145.42 kB (+3.44). Amaran asal 500 kB kekal.

**WATCH-002 — MONITORING**. TASK-016, stadium 139 panggilan, 65,718 segi tiga, 14 geometri atlet dikongsi, 20 geometri renderer, tiga tekstur, 59.9757 FPS, P95 17.6 ms. TASK-017, stadium 147 panggilan, 70,198 segi tiga, 28 geometri dan tiga tekstur sebelum pratonton. Formasi 59.9981 FPS, P95 terburuk 17.7 ms. Sudut paparan berbeza.

TASK-016 · WATCH-001 MONITORING. JavaScript 562,324 bait (+4,132), gzip 141.98 kB. Amaran 500 kB kekal.

TASK-014 mengekalkan saiz TASK-013 dan amaran asal 500 kB.

TASK-013 menghasilkan JavaScript 558,192 bait (+4,964), gzip 140.21 kB. Amaran 500 kB kekal aktif.

TASK-012 menghasilkan JavaScript 553,228 bait (+2,436), gzip 138.22 kB. Amaran 500 kB kekal aktif.

TASK-011 menghasilkan JavaScript 550,792 bait (+593), gzip 137.38 kB. Amaran 500 kB kekal aktif.

TASK-010 menghasilkan JavaScript 550,199 bait (+586), gzip 137.15 kB. Amaran 500 kB kekal aktif.

**WATCH-001 — MONITORING**. Binaan SHMO-TASK-006 berjaya dengan JavaScript 546.656 kB (gzip 135.24 kB), melebihi ambang 500 kB. Binaan akhir SHMO-TASK-007 546.658 kB (gzip 135.24 kB). Pratonton localhost mencatat load 45.6 ms dan panggilan lukisan pertama 53.4 ms. Ujian pembangunan 60.00, 60.00, 60.00 FPS. Prestasi internet belum diuji. Ambang kekal.

## Keputusan LOG-007 (sejarah sebelum penerimaan di SHMO-LOG-008)
5/74 tugasan ditanda berdasarkan dokumentasi dan pengesahan pemilik (6.8%); 0 ujian teknikal. CP00: 5/5 checklist, menunggu penerimaan batasan audit (Manual Timekeeping Guidelines tambahan belum diperoleh; tiada semakan portal bebas). CP00 belum ditutup secara formal; CP01 NOT STARTED. Seterusnya pemilik terima baseline skop teras dan batasan, kemudian setup repo dan uji aplikasi asas. Tiada commit atau penerbitan dibuat.

## CP03.04 — Keputusan TASK-019 diterima pemilik di bawah SHMO-LOG-055

- D01 Mulberry32-v1 deterministic generator
- D02 Default unsigned seed zero
- D03 Uniform distribution across the approved range
- D04 Ascending lane generation order
- D05 Binary64 calculations without early-reaction epsilon
- D06 Reaction parameters retained across reset
- D07 Seed configuration restricted to IDLE
- D08 First engine observation includes diagnostic snapshot reads
- D09 Equal-time reaction snapshot caching
- D10 Effective movement time exposed exclusively as a future model input
- D11 Existing formation data and immutable positions reused
- D12 Existing development inspector extended through its current refresh mechanism

## CP03.05 — Keputusan TASK-020 diterima pemilik di bawah SHMO-LOG-057

- D01 Separately derived deterministic motion seed
- D02 `sprint-v1` parameter generation
- D03 Provisional 12.0–13.2-second mathematical displacement targets
- D04 Analytical velocity calibration through linear scaling
- D05 Maximum 32 deterministic parameter attempts
- D06 Six-second acceleration-to-endurance transition
- D07 Stable `expm1` and small-time series calculations
- D08 Analytical endurance inversion and acceleration bisection
- D09 Separate immutable motion snapshot collection
- D10 Preserve historical reaction and stationary reference records
- D11 Visual root boundary X = 112 m
- D12 Separate mathematical and bounded visualization velocities
- D13 Initial 0.125-second equipment clearance transition
- D14 Simplified 0.45-second drive-pose blending
- D15 Provisional 0.235 m equipment-clearance envelope
- D16 Isolated individual follow-camera inspection
- D17 Side-follow and same-seed replay development controls
- D18 Historical illustrative calibration retained as a separate reference scenario

## SHMO Technical Baseline V0.3
Stadium, Track, Athletes and Race Engine

SHMO-LOG-059 mengesahkan penerimaan TASK-021 dan penutupan CP03.06 serta CP03. V0.3 ialah pencapaian pembangunan selepas V0.2. Simulator kekal V0.0 dan belum sedia untuk penerbitan.

Stadium dan trek 100 m disahkan bersama lapan lorong, tanda trek dan lapan set blok. Lapan model bersendi mempunyai identiti, bib, lorong serta formasi statik dengan sentuhan mula yang disahkan. Jam perlumbaan menentukan gerakan bebas kadar bingkai. Benih menentukan reaksi dan parameter pecutan serta daya tahan kelajuan. Skop turut meliputi peralihan pelepasan sementara, kamera pemeriksaan pembangunan, pengesahan integrasi bebas, rekod integriti peribadi dan dokumentasi awam yang ditapis.

ISSUE-001–014 RESOLVED. WATCH-001 dan WATCH-002 MONITORING. Kegagalan DNS sementara direkod di bawah ISSUE-003. Pembetulan alat ujian garisan mula dan semakan serialisasi TASK-021 diterima sebagai insiden ujian.

Kaki masih menggelongsor dan atlet boleh terapung ketika pelepasan. Gaya larian belum lengkap. Biomekanik, taburan parameter atlet sebenar dan latensi visual belum disahkan. Pecutan mempunyai ketakselanjaran. Sampel perlanggaran terhad dan tiada bukti bebas perlanggaran secara berterusan. Isyarat mula rasmi, pengesanan torso rasmi, kamera hakim dan antara muka latihan belum dilaksanakan. Jam randik fizikal belum diuji, ujian peranti mudah alih fizikal belum lengkap dan semakan kebocoran memori jangka panjang terhad. Liputan pindaan peraturan terhad, tanpa pensijilan WA. Manifest SHA-256 tempatan tiada tandatangan luar.

The Project Owner observed that the current athlete models move along the track without natural running-leg movement. Visible foot sliding and unnatural locomotion remain apparent.

Pemilik menerima batas ini untuk tindakan CP07. CP03 menetapkan masa dan gerakan matematik sahaja. Peralihan pelepasan dan posisi memacu sementara. Animasi langkah terperinci belum dibina.

### CP07 — Athlete Realism (NOT STARTED)

Kriteria tambahan untuk tujuh tugas asal. Semua belum dilaksanakan atau dinilai. Jumlah kekal 74 tugas.

| ID | Acceptance requirement |
|---|---|
| AR01 | Feet must not exhibit visually apparent unintended sliding across the track. |
| AR02 | Arm and leg movements must alternate naturally during sprinting. |
| AR03 | Step length and step frequency must correspond plausibly to authoritative athlete velocity. |
| AR04 | Foot-ground contact must be visually convincing. |
| AR05 | Flight phases must resemble actual sprint locomotion. |
| AR06 | Transitions between running phases must be smooth. |
| AR07 | Joint movement must not appear unnaturally robotic. |
| AR08 | Athletes must exhibit plausible individual running-style variation. |
| AR09 | Animated torso geometry must remain synchronized with finish-detection geometry. |
| AR10 | Athletes must decelerate naturally after finishing. |
| AR11 | Animation must not compromise authoritative Race Engine accuracy. |
| AR12 | Project Owner visual acceptance is mandatory before formal CP07 closure. |
