# SHMO — Simulator Hakim Masa Olahraga
Projek latihan 100m, 8 lorong, jam randik fizikal. Prototaip tempatan menunjukkan stadium dengan trek lurus tanpa perlumbaan.

SHMO-100M | 2027-01-02 | SHMO-LOG-058

Blueprint V1.33 | Matriks V1.2 | Simulator V0.0 | Garis dasar teknikal V0.3

CP00 COMPLETED (5/5) · CP01 COMPLETED (6/6) · CP02 COMPLETED (6/6) · CP03 COMPLETED (6/6) · CP04–CP10 NOT STARTED

Teknikal 23/74 (31.1%) · Diluluskan 23/74 (31.1%) · Ujian simulator 0/15 (NOT RUN)

CP01.04 COMPLETED (8/8). CP01.05 COMPLETED (10/10). CP01.06 COMPLETED (12/12). Prototaip persekitaran V0.1 disahkan dalam Chrome pada macOS. Simulator kekal V0.0.

CP02.01–CP02.06 COMPLETED. Pemilik menerima TASK-015 dan TASK-015-RESUME. V0.2 disimpan di GitHub dengan Blueprint V1.26. CP03.01 COMPLETED. Pemilik menerima TASK-016, semua 18 keputusan sementara dan batas audit. CP03.02 COMPLETED. Pemilik menerima TASK-017, sepuluh keputusan sementara dan batas audit. CP03.03 COMPLETED. Pemilik menerima sepuluh keputusan sementara TASK-018 dan batas audit. CP03.04 COMPLETED di bawah kelulusan SHMO-LOG-055. Pemilik menerima 12 keputusan TASK-019, dapatan, pembetulan atribusi dan batas audit. CP03.05 COMPLETED atas kelulusan SHMO-LOG-057. Pemilik menerima 18 keputusan TASK-020, termasuk batas D13–D16 dan pembetulan kamera individu. ISSUE-001–014 RESOLVED. WATCH-001 dan WATCH-002 MONITORING. [CP03.06](docs/checkpoints/CP03.06/REGISTER.md) COMPLETED (SHMO-LOG-059). [Laporan integrasi V1.0](docs/SHMO_INTEGRATED_RACE_ENGINE_VERIFICATION_REPORT.md). Manifest SHA-256 asal wajib disimpan dan disahkan sebelum pembangunan, diikuti perbandingan akhir.

## CP03.02 — Ke garisan

Pilih **Ke garisan** untuk melihat A01–A08 di lorong masing-masing. **Mula** memberi pandangan tinggi. **Atlet** menukar formasi kepada pratonton neutral P1–P8 di luar trek. Tiada jam, peralihan Set atau pergerakan perlumbaan.

Dalam pembangunan, buka `/?inspect` dan pilih ID serta lorong di panel **Ke garisan**. Periksa tangan, lutut kanan, plat depan dan belakang atau tandakan **Sendi & paksi**. Pilih **Neutral** untuk membaca bib di hadapan atau belakang dengan kasut di belakang rel. Pilih **Ke garisan** dalam panel untuk memulihkan posisi. Bacaan dalam mm hanya untuk pemeriksaan geometri statik.

## CP03.01 — Pratonton atlet

Pilih **Atlet** untuk melihat lapan model berdiri di luar trek. P1–P8 ialah pilihan paparan sementara tanpa identiti atau lorong. Untuk pemeriksaan tempatan, buka `/?inspect` pada pelayan pembangunan. Pilih model, pandangan, bahagian dan sendi. Warna kuning menunjukkan permukaan pilihan. Tandakan **Paksi & rangka** untuk melihat pivot serta paksi setempat. **Putar 35°** menguji sendi sekitar Z setempat. **Neutral** memulihkan pose. Pilih **Tutup** atau kamera biasa untuk keluar.

Spesifikasi, API dan had penggunaan disenaraikan dalam [daftar model](docs/checkpoints/CP03.01/REGISTER.md).

TASK-014 · [Laporan dimensi V1.0](docs/SHMO_DIMENSIONAL_VERIFICATION_REPORT.md) · [Daftar CP02.06](docs/checkpoints/CP02.06/REGISTER.md). Lapan ukuran 100 m tepat, 16 sentuhan pad, 220/220 ujian, 24/24 semakan pelayar, 22/22 subtugasan dan 96/96 kriteria lulus. WATCH-001 MONITORING.

SHMO-TASK-013 · Lapan set blok dan 16 titik sentuhan geometri siap. Lulus 154/154 ujian automatik, 22/22 ujian pelayar, 20/20 subtugasan dan 84/84 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.05](docs/checkpoints/CP02.05/REGISTER.md).

SHMO-TASK-012 · Garisan putih, lapan nombor dan metadata ukuran siap. Lulus 108/108 ujian automatik, 20/20 ujian pelayar, 19/19 subtugasan dan 72/72 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.04](docs/checkpoints/CP02.04/REGISTER.md).

SHMO-TASK-011 · Lapan lorong nominal 1.22 m ditakrifkan dalam ruang tanpa garisan rasmi. Lulus 70/70 ujian automatik, 16/16 ujian pelayar, 17/17 subtugasan dan 61/61 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.03](docs/checkpoints/CP02.03/REGISTER.md).

SHMO-TASK-010 · Trek terakota 120 × 9.76 m merangkumi 3 m sebelum mula, 100 m larian dan 17 m selepas penamat. Lulus 38/38 ujian automatik, 14/14 ujian pelayar, 15/15 subtugasan dan 48/48 kriteria teknikal. WATCH-001 MONITORING. Lihat [daftar CP02.02](docs/checkpoints/CP02.02/REGISTER.md).

SHMO-TASK-009 · 18/18 ujian automatik (SP01–15, G01–03) dan 14/14 ujian pelayar stadium lulus. Binaan 129 ms, JavaScript 549,613 bait (+2,955), gzip 136.90 kB. WATCH-001 MONITORING, satu amaran melebihi 500 kB. Lihat [daftar CP02.01](docs/checkpoints/CP02.01/REGISTER.md). Bukti mentah kekal tempatan.

## Dokumen
- [Master Blueprint](MASTER_BLUEPRINT.md): sumber kebenaran projek.
- [WA Compliance Matrix](WA_COMPLIANCE_MATRIX.md): peraturan dan ujian.
- [AGENTS](AGENTS.md): arahan Codex.
- [Progress](PROGRESS.md): checklist dan bukti.
- [Changelog](CHANGELOG.md): sejarah versi.

## Aliran kerja tempatan
Codex → Local SHMO directory → Git → GitHub → GitHub Pages

Enam dokumen induk tersedia di folder SHMO. Repositori awam yang ditetapkan ialah `https://github.com/g-91440698-a11y/SHMO.git`. GitHub Pages belum diaktifkan.

## Binaan tempatan
Gunakan Node.js 26 LTS dan npm. Jalankan `npm ci` untuk memasang versi dalam package-lock.json, kemudian `npm run build` untuk menghasilkan dist/. Vite menggunakan `base: "./"` supaya aset boleh dimuatkan dari subdirektori SHMO pada hos statik. Pelayan `npm run dev` dan `npm run preview` terikat pada localhost. CP01.06 meliputi Chrome tempatan pada macOS dengan emulasi saiz paparan.

## Penggunaan sasaran
Pilih lorong, sediakan jam randik fizikal, mula simulasi, START pada kilatan/asap, STOP apabila torso atlet pilihan mencapai satah penamat. Masukkan catatan selepas larian untuk analisis. Simulator latihan, bukan alat rasmi pertandingan.

## Pemeriksaan stadium tempatan
Jalankan `node --test tests/*.test.js`, kemudian `npm run dev`. Pilih Stadium untuk keseluruhan tapak, Tribun untuk tempat duduk atau Trek untuk permukaan terakota. Lapan lorong ditakrifkan secara spatial. Garisan dan nombor dipaparkan. Blok permulaan tersedia. Kamera hakim masa belum dibina. Paparan biasa dilukis apabila saiz atau pandangan berubah. Tambah `?inspect` pada URL pembangunan untuk pengukuran berterusan melalui `window.stadiumInfo()`. Mod ini berhenti apabila tab tersembunyi, konteks hilang atau gerakan terhad diaktifkan.

## Pemeriksa lorong CP02.03
Buka http://localhost:5173/?inspect semasa pembangunan dan pilih Trek. Pilih nombor dalam menu Diagnostik untuk melihat sorotan sian sementara dan koordinat dalam meter. Pilih Tutup untuk mengeluarkan sorotan dan membebaskan sumber GPU. Muat semula tanpa parameter untuk keluar daripada pemeriksaan. Binaan produksi tidak menyediakan pemeriksa.

Modul src/environment/lanes.js mengeksport lanes dan createLaneDefinitions() untuk rekod beku. getLaneById(id) menerima integer 1 hingga 8. getLaneCenterPosition(id, x) mengembalikan titik (x, y, z) untuk X −3 hingga 117 termasuk kedua-dua hujung. getLaneAtZ(z) menggunakan [minZ, maxZ) kecuali lorong terakhir termasuk 9.76. Input tidak sah, bukan nombor terhingga atau di luar julat menghasilkan null. Sempadan dikira pada ketepatan milimeter daripada WORLD_CONFIG. Input carian tidak dibundarkan. Konvensyen ini tidak menentukan kesalahan lorong. Pusat lorong hanya rujukan penempatan. Metadata garisan kanan berada dalam lebar lorong. Sempadan dalam berada di luar lorong pertama.

## Pemeriksaan garisan CP02.04
Pilih Atas untuk pelan, Mula untuk sisi mula dan Tamat untuk melihat nombor 1–8 dari arah pelari. Dalam pembangunan dengan ?inspect, buka Ukuran cat untuk membandingkan definisi dengan bucu Float32. Tutup panel dan pilih Tutup dalam menu lorong untuk membuang sorotan.

src/environment/markings.js menyediakan markings dan createMarkingDefinitions() untuk data beku. getStartLineDefinition(), getFinishLineDefinition() dan getLaneMarkingDefinitions() memberi rujukan mula, tamat dan lapan jalur kanan. markings.inner ialah jalur dalam. createTrackMarkings() menghasilkan satu mesh dan disposeTrackMarkings(mesh) mengeluarkannya serta membebaskan geometri dan bahan. Sisi ukuran X=0 dan X=100 berbeza daripada pusat cat. Tiada algoritma penamat atau pemasaan.

## Blok permulaan CP02.05
Pilih Mula untuk melihat lapan set atau Blok untuk pandangan dekat lorong 4. Semasa pembangunan dengan ?inspect, pilih lorong pada panel Blok dan kemudian sudut. P ialah pusat sentuhan dalam meter dan n ialah normal unit dalam susunan XYZ. Tutup mengosongkan bacaan dan menetapkan semula paparan blok. Pilihan ini tidak mengubah kedudukan plat.

Modul src/environment/starting-blocks.js menyediakan createStartingBlockSpecifications(), createStartingBlockDefinitions(), specs dan blocks yang dibekukan. getStartingBlockDefinition(id) dan getFootplateContactMetadata(id) menerima integer 1–8 dan memulangkan null bagi ID tidak sah. Asal ialah (X mula, aras trek, Z pusat lorong). Matriks Three.js tersusun mengikut lajur, +X setempat plat menuruni cerun, +Y normal dan +Z melintang. Koordinat sentuhan ialah ruang dunia. Gunakan createStartingBlocks(), validateStartingBlockPlacement(mesh) untuk ukuran bucu dan disposeStartingBlocks(mesh) untuk pelepasan. Reka bentuk sementara ini tidak mensimulasikan SIS atau atlet.

## CP03.03 — Jam perlumbaan

Jalankan `npm run dev` dan buka `/?inspect`. Gunakan Prepare → Start → Complete → Reset. Paparan milisaat hanya untuk diagnosis. Jam menggunakan beza cap masa monotonik, pada kelajuan 1×. Sesi yang terlindung semasa berjalan ditanda tidak sah sehingga Reset. Semua atlet kekal pegun. Tiada isyarat mula, penentuan penamat atau keputusan peserta.

## CP03.04 — Reaksi statik

Dalam mod pembangunan `/?inspect`, buka Reaksi. Semasa IDLE, masukkan seed integer 0–4294967295 dan pilih Gunakan. Prepare dan Start mengunci parameter. Reset mengekalkan seed untuk ulangan. Ambang ialah masa acara dalam saat, Sampel ialah bacaan pertama, Efektif ialah input masa untuk pembangunan akan datang. WAITING dan REACTED tidak menggerakkan atlet. Julat sementara 0.120–0.250 s bukan syarat WA.

## CP03.05 — Gerakan ujian

Jalankan `npm run dev` dengan `/?inspect`. Pilih A01–A08, Sisi atau Ikut atlet. Ulang menggunakan seed semasa. Δ100 ialah anggaran masa untuk sesaran 100 m dari akar X = −0.555 m. Had paparan X = 112 m membekukan paparan sahaja. Pose selepas pelepasan kekal tanpa kitaran langkah. Tiada pengesanan penamat atau keputusan rasmi.

## SHMO Technical Baseline V0.3
Stadium, Track, Athletes and Race Engine

SHMO-LOG-059 mengesahkan penerimaan TASK-021 dan penutupan CP03.06 serta CP03. V0.3 ialah pencapaian pembangunan selepas V0.2. Simulator kekal V0.0 dan belum sedia untuk penerbitan.

Stadium dan trek 100 m disahkan bersama lapan lorong, tanda trek dan lapan set blok. Lapan model bersendi mempunyai identiti, bib, lorong serta formasi statik dengan sentuhan mula yang disahkan. Jam perlumbaan menentukan gerakan bebas kadar bingkai. Benih menentukan reaksi dan parameter pecutan serta daya tahan kelajuan. Skop turut meliputi peralihan pelepasan sementara, kamera pemeriksaan pembangunan, pengesahan integrasi bebas, rekod integriti peribadi dan dokumentasi awam yang ditapis.

ISSUE-001–014 RESOLVED. WATCH-001 dan WATCH-002 MONITORING. Kegagalan DNS sementara direkod di bawah ISSUE-003. Pembetulan alat ujian garisan mula dan semakan serialisasi TASK-021 diterima sebagai insiden ujian.

Kaki masih menggelongsor dan atlet boleh terapung ketika pelepasan. Gaya larian belum lengkap. Biomekanik, taburan parameter atlet sebenar dan latensi visual belum disahkan. Pecutan mempunyai ketakselanjaran. Sampel perlanggaran terhad dan tiada bukti bebas perlanggaran secara berterusan. Isyarat mula rasmi, pengesanan torso rasmi, kamera hakim dan antara muka latihan belum dilaksanakan. Jam randik fizikal belum diuji, ujian peranti mudah alih fizikal belum lengkap dan semakan kebocoran memori jangka panjang terhad. Liputan pindaan peraturan terhad, tanpa pensijilan WA. Manifest SHA-256 tempatan tiada tandatangan luar.
