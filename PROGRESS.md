# SHMO — Progress tracker
SHMO-LOG-058 | 2027-01-02 | Blueprint V1.33 | Matriks V1.2 | Simulator V0.0 | Garis dasar teknikal V0.3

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

[x] menandakan kemajuan teknikal. Penerimaan rasmi direkodkan berasingan. Bukti CP01.01–CP01.03 direkodkan dalam SHMO-LOG-009 hingga SHMO-LOG-011. Penasihat projek dalam ChatGPT telah menyemak tangkapan skrin sejarah. Codex tidak menyemaknya secara bebas.

## CP00 — Perancangan
- [x] Tetapkan objektif projek
- [x] Tetapkan ekosistem platform percuma
- [x] Draf Master Blueprint
- [x] Sahkan Master Blueprint oleh pemilik projek
- [x] Sahkan dokumen peraturan World Athletics terkini

## CP01 — Setup persekitaran
- [x] Sediakan akses Codex
- [x] Sediakan akaun GitHub
- [x] Cipta repository SHMO
- [x] Sediakan struktur folder
- [x] Sediakan Three.js
- [x] Uji aplikasi asas pada pelayar

## Perincian CP01.04 — Sediakan struktur folder
Subtugasan ini tidak menambah jumlah 74 tugasan.

| ID | Subtugasan | Status | Rekod |
|---|---|---|---|
| CP01.04.1 | Ekstrak ZIP dokumen induk | PASSED | SHMO-LOG-012 |
| CP01.04.2 | Sediakan folder SHMO tempatan | PASSED | SHMO-LOG-012 |
| CP01.04.3 | Buka SHMO dalam Codex | PASSED | SHMO-LOG-013 |
| CP01.04.4 | Audit dan selaraskan dokumentasi | COMPLETED | SHMO-LOG-014 · SHMO-TASK-001-REPORT |
| CP01.04.5 | Mulakan Git tempatan | COMPLETED | SHMO-LOG-016 · SHMO-TASK-002-REPORT |
| CP01.04.6 | Sambungkan remote GitHub | COMPLETED | SHMO-LOG-018 · SHMO-TASK-003-REPORT |
| CP01.04.7 | Commit dan push pertama | COMPLETED | SHMO-LOG-020 · SHMO-TASK-004-REPORT |
| CP01.04.8 | Sahkan penyegerakan | COMPLETED | SHMO-LOG-022 · SHMO-TASK-005-REPORT |

## Perincian CP01.05 — Three.js dan Vite
Sepuluh subtugasan ini dikira sebagai satu tugasan dalam baseline 74.

| ID | Subtugasan | Status | Bukti SHMO-TASK-006 |
|---|---|---|---|
| CP01.05.1 | Blueprint V1.17 dan LOG-021–022 | PASSED | CP01.04 ditutup berdasarkan SHMO-TASK-005-REPORT |
| CP01.05.2 | Node.js dan npm | PASSED | 26.14.0 LTS dan 11.21.3, arm64 |
| CP01.05.3 | Keserasian pakej | PASSED | Metadata npm stabil, lesen MIT dan syarat Node dipenuhi |
| CP01.05.4 | package.json | PASSED | ES modules, versi tepat dan tiga skrip npm |
| CP01.05.5 | .gitignore | PASSED | git check-ignore mengesahkan output dan fail persekitaran diabaikan |
| CP01.05.6 | Vite | PASSED | npm exec -- vite --version → 8.4.6 |
| CP01.05.7 | Three.js | PASSED | npm ls --depth=0 → three@0.188.0 |
| CP01.05.8 | Struktur folder | PASSED | src dan public/assets dengan tiga folder aset |
| CP01.05.9 | Paparan 3D minimum | PASSED | Kod dan kompilasi disemak, paparan pelayar NOT RUN |
| CP01.05.10 | Binaan produksi | PASSED | npm run build → 0, HTML, CSS dan JS disahkan |

## CP01.06 — Ujian pelayar
Lihat docs/checkpoints/CP01.06/REGISTER.md. Subtugasan ini tidak menambah baseline 74.

| ID | Skop dan bukti | Status |
|---|---|---|
| CP01.06.1 | Blueprint V1.18 · LOG-023–024 | PASSED |
| CP01.06.2 | Pelayan pembangunan · BT-01 | PASSED |
| CP01.06.3 | Localhost · BT-02 | PASSED |
| CP01.06.4 | WebGL · BT-03 | PASSED |
| CP01.06.5 | Paparan 3D · BT-04–06 | PASSED |
| CP01.06.6 | Animasi dan gerakan terhad · BT-07–08 | PASSED |
| CP01.06.7 | Saiz paparan · BT-09 | PASSED |
| CP01.06.8 | Konsol dan pemulihan · BT-10–11 | PASSED |
| CP01.06.9 | Prestasi · BT-12 | PASSED |
| CP01.06.10 | Pratonton produksi · BT-13 | PASSED |
| CP01.06.11 | Bukti tangkapan skrin · BT-14 | PASSED |
| CP01.06.12 | Audit penutupan · BT-15 dan 26/26 kriteria | PASSED |

## CP02 — Stadium dan trek
LOG-037 dan LOG-038 merekodkan kelulusan TASK-012 serta hasil TASK-013. Pemilik menerima TASK-013, menutup CP02.05 dan membenarkan audit CP02.06. LOG-039 dan LOG-040 merekodkan penerimaan TASK-013 dan keputusan TASK-014. Pemilik menerima CP02.06 dan menutup CP02. ISSUE-001 hingga ISSUE-010 RESOLVED. WATCH-001 MONITORING.

- [x] Bina persekitaran stadium 3D
- [x] Bina trek lurus 100 meter
- [x] Bina lapan lorong mengikut ukuran
- [x] Bina garisan mula dan penamat
- [x] Bina blok permulaan
- [x] Uji ukuran dan koordinat trek

## CP03 — Atlet dan Race Engine

TASK-016 hingga TASK-021 mengikut pelan Blueprint. CP03.02 diterima. CP03.03 diterima. CP03.04 diterima. CP03.05 diterima. CP03.06 diterima. 24 subtugasan TASK-017 tidak menambah jumlah 74 tugas.

- [x] Bina lapan model atlet asas (CP03.01 COMPLETED)
- [x] Tetapkan identiti dan warna atlet
- [x] Bina enjin masa perlumbaan
- [x] Bina masa reaksi peserta
- [x] Bina profil pecutan dan kelajuan
- [x] Uji pergerakan 0–100 meter (CP03.06 COMPLETED)

## CP04 — Starting Signal
- [ ] Bina model pelepas
- [ ] Masukkan audio On your marks
- [ ] Masukkan audio Set
- [ ] Bina kilatan pistol
- [ ] Bina kesan asap
- [ ] Masukkan bunyi tembakan
- [ ] Program kelewatan perjalanan bunyi
- [ ] Uji penyelarasan visual dan audio

## CP05 — Finish Detection
- [ ] Bina satah penamat tepat
- [ ] Kenal pasti geometri torso
- [ ] Bina algoritma pengesanan torso
- [ ] Bina interpolasi masa lintasan
- [ ] Uji normal finish
- [ ] Uji chest dip
- [ ] Uji shoulder finish
- [ ] Sahkan masa sebenar setiap lorong

## CP06 — Kamera
- [ ] Bina kamera perspektif hakim masa
- [ ] Pastikan isyarat pelepas kelihatan
- [ ] Bina kamera sejajar satah penamat
- [ ] Bina peralihan pandangan tanpa kehilangan masa
- [ ] Uji keterlihatan semua lorong

## CP07 — Realisme atlet
- [ ] Sediakan Blender jika diperlukan
- [ ] Dapatkan model atlet berlesen sesuai
- [ ] Dapatkan animasi Mixamo jika sesuai
- [ ] Bina animasi kedudukan sedia
- [ ] Bina animasi pelepasan dan pecutan
- [ ] Bina animasi penamat
- [ ] Uji keselarasan animasi dengan masa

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

## CP08 — Antara muka
- [ ] Bina menu utama
- [ ] Bina pemilihan lorong
- [ ] Bina arahan latihan
- [ ] Bina fungsi mula dan ulang simulasi
- [ ] Sembunyikan masa ketika perlumbaan
- [ ] Bina borang catatan hakim
- [ ] Bina paparan keputusan
- [ ] Bina analisis ralat dan pembundaran masa

## CP09 — Quality Assurance
- [ ] Uji ketepatan jarak trek
- [ ] Uji penyelarasan isyarat pelepasan
- [ ] Uji kelewatan audio
- [ ] Uji ketepatan torso
- [ ] Uji penamat rapat
- [ ] Uji kadar bingkai dan frame drop
- [ ] Uji komputer dan telefon
- [ ] Jalankan latihan hakim masa sebenar
- [ ] Baiki semua isu kritikal

## CP10 — Penerbitan
- [ ] Sediakan GitHub Pages
- [ ] Terbitkan simulator
- [ ] Uji pautan awam
- [ ] Sediakan manual pengguna
- [ ] Sediakan laporan pengujian
- [ ] Sahkan versi stabil pertama

## Bukti CP00
Objektif, ekosistem dan draf: LOG-001; kelulusan pemilik: LOG-002; dokumen terkini menurut pemilik: LOG-006; semakan silang: LOG-007 dan matriks. Pemilik menerima batasan dan menutup CP00 dalam SHMO-LOG-008. Audit skop teras selesai; pengesahan portal bebas dan Guidelines for Manual Timekeeping belum tersedia.

## Templat rekod checkpoint
- ID, tarikh, versi blueprint/simulator, objektif, status
- Tugasan ditanda dan bukti berasingan
- Ujian ID, expected, actual, PASS/FAIL/NOT RUN, peranti, fail bukti
- Isu, pembaikan, keputusan pemilik, commit hash (jika ada), langkah seterusnya
