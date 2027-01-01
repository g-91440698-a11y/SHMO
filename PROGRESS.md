# SHMO — Progress tracker
SHMO-LOG-020 | 2027-01-01 | Blueprint V1.16 | Matriks V1.2 | Simulator V0.0 | Sasaran V0.1

CP00 COMPLETED (5/5) · CP01 IN PROGRESS (3/6) · CP02–CP10 NOT STARTED

8/74 (10.8%) · Ujian simulator 0/15 (NOT RUN)

Sebelum pengesahan akhir, CP01.04 IN PROGRESS (7/8, 87.5%). CP01.04.4–CP01.04.7 COMPLETED. Commit dan push pertama disahkan. CP01.04.8 IN PROGRESS untuk mengesahkan penyegerakan empat dokumen yang dikemas kini selepas push pertama.

**Sasaran bersyarat** — Hanya jika semua semakan akhir lulus, CP01.04.8 menjadi PASSED, CP01.04 COMPLETED (8/8, 100%), CP01 4/6 (66.7%) dan projek 9/74 (12.2%). Rujuk SHMO-TASK-005-REPORT untuk keputusan akhir.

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
- [ ] Sediakan struktur folder
- [ ] Sediakan Three.js
- [ ] Uji aplikasi asas pada pelayar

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
| CP01.04.8 | Sahkan penyegerakan | IN PROGRESS | SHMO-TASK-005 |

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
