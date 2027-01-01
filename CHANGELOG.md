# SHMO — Changelog

## 2027-01-01 — Blueprint V1.19 / SHMO-TASK-008
Semasa penyediaan SHMO-TASK-008, penyegerakan commit ketiga masih menunggu pengesahan. Hanya enam dokumen induk, sepuluh fail aplikasi dan [daftar ujian pelayar](docs/checkpoints/CP01.06/REGISTER.md) diluluskan untuk penerbitan. Semua 34 tangkapan skrin dan 10 fail JSON mentah kekal tempatan. Keputusan penyegerakan direkodkan dalam SHMO-TASK-008-REPORT.

### SHMO-LOG-026
Penasihat projek menyemak teks SHMO-TASK-007-REPORT tanpa memeriksa sendiri tangkapan skrin tempatan. Laporan mencatat 26/26 kriteria, 15/15 ujian pelayar dan 12/12 subtugasan CP01.06 lulus. Project Owner menerima laporan, meluluskan SHMO-TASK-007 dan mengesahkan CP01.06 serta CP01 COMPLETED. ISSUE-005 dan ISSUE-006 RESOLVED. WATCH-001 MONITORING. Binaan semula 118 ms, saiz JavaScript kekal 546,658 bait. Tiada ujian pelayar baharu.

### SHMO-LOG-025
Project Owner menerima SHMO-TASK-006-REPORT, meluluskan SHMO-TASK-006 dan CP01.05 COMPLETED, membenarkan Blueprint V1.18, LOG-023–024 dan SHMO-TASK-007 serta meluluskan ISSUE-004 RESOLVED dan WATCH-001 MONITORING.

## 2027-01-01 — Blueprint V1.18 / SHMO-TASK-007
SHMO-TASK-007 · Chrome pada macOS ARM64, WebGL 2 melalui Apple M1. Ujian awal menemukan kotak 2 × 2 × 4 akibat argumen kedalaman yang tertinggal dan permintaan favicon 404. src/main.js kini menggunakan dimensi 2 × 2 × 2, empat segmen dan jejari 0.09. index.html menggunakan ikon data kosong. Binaan dan ujian diulang. Pelayan pembangunan dan pratonton memberi HTTP 200. Binaan produksi keluar dengan kod 0 (116 ms). BT-01 hingga BT-15 lulus. Bukti tempatan di `docs/checkpoints/CP01.06/`. Tiada ujian peranti mudah alih fizikal atau ujian simulator.

CP01.04 COMPLETED (8/8). CP01.05 COMPLETED (10/10). CP01.06 COMPLETED (12/12). Prototaip persekitaran V0.1 disahkan dalam Chrome pada macOS. Simulator kekal V0.0. CP02 NOT STARTED.

Perubahan SHMO-TASK-006 dan SHMO-TASK-007 masih tempatan, belum dikomit atau diselaraskan ke GitHub.

### SHMO-LOG-024
Penasihat projek menyemak SHMO-TASK-006-REPORT (23/23 kriteria dilaporkan lulus, 10/10 subtugasan). Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-006 dan mengesahkan CP01.05 COMPLETED.

### SHMO-LOG-023
Project Owner meluluskan SHMO-TASK-005, mengesahkan CP01.04 dan CP01.04.8 COMPLETED serta membenarkan Blueprint V1.17, LOG-021–022, SHMO-TASK-006 dan CP01.05. ISSUE-001 hingga ISSUE-003 RESOLVED. CP01 4/6, projek 9/74 (12.2%).

## 2027-01-01 — Blueprint V1.17 / SHMO-TASK-006
CP01.04 COMPLETED (8/8). CP01.05 PASSED (10/10), menunggu penerimaan Project Owner. Prototaip persekitaran V0.1 berjaya dibina. CP01.06 NOT STARTED. Paparan pelayar belum diuji dan simulator kekal V0.0.

Perubahan SHMO-TASK-006 masih tempatan, belum dikomit atau diselaraskan ke GitHub.

Node.js 26.14.0 LTS (arm64), npm 11.21.3, Vite 8.4.6 dan Three.js 0.188.0. Kedua-dua pakej langsung berlesen MIT. `npm install` berjaya, `npm audit` melaporkan 0 kerentanan. `npm run build` keluar dengan kod 0. JavaScript 546.65 kB (gzip 135.24 kB) melebihi ambang amaran 500 kB. Nilai masa muat semasa CP01.06. Semakan Node mengesahkan kedudukan kubus selepas pembetulan berdasarkan sempadan geometri, pautan aset relatif dan mesej ralat apabila WebGL disimulasikan gagal. Tiada ujian pelayar.

### SHMO-LOG-022
Penasihat projek menyemak SHMO-TASK-005-REPORT. Semua 18 kriteria lulus. CP01.04.8 PASSED. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-005 dan mengesahkan CP01.04.8 serta CP01.04 COMPLETED (8/8).

### SHMO-LOG-021
Project Owner menerima SHMO-TASK-004-REPORT, meluluskan SHMO-TASK-004 dan CP01.04.7 serta membenarkan Blueprint V1.16, penyelarasan LOG-019 dan LOG-020, commit dan push dokumentasi kedua, SHMO-TASK-005, CP01.04.8 dan penutupan bersyarat CP01.04. ISSUE-001 hingga ISSUE-003 RESOLVED. CP01.04 7/8 (87.5%), projek 8/74 (10.8%).

## 2027-01-01 — Blueprint V1.16 / SHMO-LOG-020
Penasihat projek menyemak SHMO-TASK-004-REPORT. Kesemua 14 kriteria penerimaan lulus. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-004 dan mengesahkan CP01.04.7 COMPLETED. Project Owner membenarkan SHMO-TASK-005 untuk menyelaraskan dokumentasi dan menutup CP01.04 jika semua kriteria dipenuhi.

## 2027-01-01 — SHMO-LOG-019
Project Owner menerima SHMO-TASK-003-REPORT, meluluskan SHMO-TASK-003 dan CP01.04.6, serta membenarkan Blueprint V1.15, penyelarasan SHMO-LOG-017 dan SHMO-LOG-018, SHMO-TASK-004 dan CP01.04.7.

## 2027-01-01 — SHMO-TASK-004-REPORT (CP01.04.7)
ISSUE-002 RESOLVED. Identiti Git tempatan dan privasi enam dokumen disahkan. Commit pertama `e90aac2f717f080624c198f4f73029005bc3f2fa` berjaya dihantar. Hash HEAD dan origin/main sepadan. CP01.04.7 PASSED (7/8, 87.5%), menunggu penerimaan Project Owner. Kemas kini selepas push masih tempatan dan menunggu penyegerakan pada CP01.04.8.

## 2027-01-01 — Blueprint V1.15 / SHMO-LOG-018
Penasihat projek menyemak SHMO-TASK-003-REPORT. Kesemua 11 kriteria penerimaan lulus. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-003 dan mengesahkan CP01.04.6 COMPLETED. ISSUE-003 RESOLVED. Project Owner membenarkan audit privasi, identiti Git tempatan serta commit dan push pertama untuk enam dokumen induk.

## 2027-01-01 — SHMO-LOG-017
Project Owner menerima SHMO-TASK-002-REPORT, meluluskan SHMO-TASK-002 dan CP01.04.5 serta membenarkan penyelarasan SHMO-LOG-015 dan SHMO-LOG-016, Blueprint V1.14, SHMO-TASK-003 dan CP01.04.6. ISSUE-001 RESOLVED, ISSUE-002 OPEN. CP01.04 5/8 (62.5%), projek 8/74 (10.8%).

## 2027-01-01 — SHMO-TASK-003-REPORT (Blueprint V1.14)
CP01.04 IN PROGRESS (6/8, 75%). CP01.04.4 dan CP01.04.5 COMPLETED. CP01.04.6 PASSED, menunggu penerimaan Project Owner. Cabang tempatan `main` masih tanpa commit. URL fetch dan push `origin` disahkan. Semakan baca sahaja `git ls-remote origin` berjaya (kod keluar 0, tiada rujukan dipaparkan). Akses tulis belum diuji.

## 2027-01-01 — SHMO-LOG-016
Penasihat projek menyemak SHMO-TASK-002-REPORT. CP01.04.5 memenuhi kriteria penerimaan. Project Owner kemudian menerima laporan, meluluskan SHMO-TASK-002 dan mengesahkan CP01.04.5 COMPLETED. ISSUE-001 RESOLVED. ISSUE-002 OPEN.

## 2027-01-01 — SHMO-LOG-015
Project Owner meluluskan SHMO-TASK-001 dan CP01.04.4, membenarkan penggantian nama dengan “Project Owner” serta memberi kebenaran untuk SHMO-TASK-002. CP01.04.5 bermula dengan sasaran Blueprint V1.13. Kemajuan keseluruhan kekal 8/74 (10.8%).

## 2027-01-01 — SHMO-TASK-002-REPORT (CP01.04.5)
Nama peribadi dalam Blueprint diganti dengan “Project Owner”. Perintah `git init -b main` berjaya. CP01.04 IN PROGRESS (5/8, 62.5%). CP01.04.4 COMPLETED. CP01.04.5 PASSED dan menunggu penerimaan Project Owner. Git tempatan menggunakan cabang `main`. Tiada remote, fail dalam indeks atau commit. Sambungan GitHub belum diuji.

## 2027-01-01 — Blueprint V1.13 / SHMO-LOG-014
Penasihat projek menyemak SHMO-TASK-001-REPORT sebelum Project Owner menerima laporan dan meluluskan SHMO-TASK-001 serta penutupan CP01.04.4. Project Owner membenarkan penggantian nama peribadi dengan “Project Owner” dan pelaksanaan CP01.04.5. Audit PASSED, penerimaan APPROVED. CP01.04.4 COMPLETED (4/8 subtugasan ketika kelulusan). Projek 8/74 (10.8%), CP01 3/6, simulator V0.0, ujian 0/15 (NOT RUN).

## 2027-01-01 — SHMO-TASK-001-REPORT (CP01.04.4)
Penyelarasan MASTER_BLUEPRINT.md, PROGRESS.md, CHANGELOG.md dan README.md.

Blueprint V1.12 | Matriks V1.2 | Simulator V0.0 | Sasaran V0.1

CP00 COMPLETED (5/5) · CP01 IN PROGRESS (3/6) · CP02–CP10 NOT STARTED

8/74 (10.8%) · Ujian simulator 0/15 (NOT RUN)

CP01.04 IN PROGRESS. CP01.04.4 PASSED dalam audit SHMO-TASK-001-REPORT. Menunggu semakan pemilik sebelum CP01.04.5. Commit Git belum disahkan. Sambungan GitHub belum diuji.

Penasihat projek dalam ChatGPT telah menyemak tangkapan skrin sejarah. Codex tidak menyemaknya secara bebas.

## 2027-01-01 — Blueprint V1.12 / SHMO-LOG-013
CP01.04.3 PASSED — Projek SHMO dibuka dalam Codex. Tangkapan skrin mod “This computer”.

## 2027-01-01 — Blueprint V1.11 / SHMO-LOG-012
CP01.04.1 dan CP01.04.2 PASSED — ZIP diekstrak dan folder SHMO disediakan. Tangkapan skrin Finder menunjukkan folder tempatan dan enam dokumen induk.

## 2027-01-01 — Blueprint V1.10 / SHMO-LOG-011
CP01.03 PASSED — Repositori awam SHMO berjaya dicipta. Rekod pemilik. Sambungan GitHub belum diuji.

## 2027-01-01 — Blueprint V1.9 / SHMO-LOG-010
CP01.02 PASSED — Akses akaun GitHub disahkan. Tangkapan skrin GitHub.

## 2027-01-01 — Blueprint V1.8 / SHMO-LOG-009
CP01.01 PASSED — Akses Codex disahkan. Tangkapan skrin Codex. Pelaksanaan kod belum diuji.

## 2027-01-01 — Blueprint V1.7 / SHMO-LOG-008
Pemilik meluluskan Blueprint V1.6 dan Matriks V1.2 serta menerima batasan audit. CP00 COMPLETED, CP01 IN PROGRESS. Pengesahan pemilik.

## 2027-01-01 — Blueprint V1.6 / LOG-007
- Enam dokumen kawalan diwujudkan; matriks V1.2 baseline skop teras.
- Betulkan CR19 kepada CR21; rujukan straight §2.2.2.1 ms43; jelaskan sisi ukuran mula/penamat.
- Rekod pengesahan pemilik terhadap pindaan Disember 2026, bukan semakan portal bebas.
- Checklist 5/74; tiada ujian simulator; CP00 menunggu penerimaan batasan.
## V1.5 / LOG-006
Pengesahan pemilik pindaan terkini.
## V1.4 / LOG-005
Semak Starting Guidelines 2022 dan pindaan Disember 2026.
## V1.3 / LOG-004
Daftar pautan dan betulkan jumlah tugasan kepada 74.
## V1.2 / LOG-002–003
Kelulusan pemilik V1.1 dan draf matriks dua dokumen.
## V1.1 / LOG-001
Checklist dan pengasingan bukti dokumentasi daripada ujian.
## V1.0
Draf awal blueprint.
