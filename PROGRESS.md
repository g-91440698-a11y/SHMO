# SHMO — Progress tracker
SHMO-LOG-026 | 2027-01-01 | Blueprint V1.19 | Matriks V1.2 | Simulator V0.0 | Sasaran V0.1

CP00 COMPLETED (5/5) · CP01 COMPLETED (6/6) · CP02–CP10 NOT STARTED

11/74 (14.9%) · Ujian simulator 0/15 (NOT RUN)

CP01.04 COMPLETED (8/8). CP01.05 COMPLETED (10/10). CP01.06 COMPLETED (12/12). Prototaip persekitaran V0.1 disahkan dalam Chrome pada macOS. Simulator kekal V0.0. CP02 NOT STARTED.

Semasa penyediaan SHMO-TASK-008, penyegerakan commit ketiga masih menunggu pengesahan. Hanya enam dokumen induk, sepuluh fail aplikasi dan [daftar ujian pelayar](docs/checkpoints/CP01.06/REGISTER.md) diluluskan untuk penerbitan. Semua 34 tangkapan skrin dan 10 fail JSON mentah kekal tempatan. Keputusan penyegerakan direkodkan dalam SHMO-TASK-008-REPORT.

[x] menandakan tugasan selesai. Bukti CP01.01–CP01.03 direkodkan dalam SHMO-LOG-009 hingga SHMO-LOG-011. Penasihat projek dalam ChatGPT telah menyemak tangkapan skrin sejarah. Codex tidak menyemaknya secara bebas.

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
- [ ] Bina persekitaran stadium 3D
- [ ] Bina trek lurus 100 meter
- [ ] Bina lapan lorong mengikut ukuran
- [ ] Bina garisan mula dan penamat
- [ ] Bina blok permulaan
- [ ] Uji ukuran dan koordinat trek

## CP03 — Atlet dan Race Engine
- [ ] Bina lapan model atlet asas
- [ ] Tetapkan identiti dan warna atlet
- [ ] Bina enjin masa perlumbaan
- [ ] Bina masa reaksi peserta
- [ ] Bina profil pecutan dan kelajuan
- [ ] Uji pergerakan 0–100 meter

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
