# SHMO — Simulator Hakim Masa Olahraga
Projek latihan 100m, 8 lorong, jam randik fizikal. Prototaip tempatan menunjukkan stadium dengan trek lurus tanpa perlumbaan.

SHMO-100M | 2027-01-02 | SHMO-LOG-040

Blueprint V1.26 | Matriks V1.2 | Simulator V0.0 | Garis dasar persekitaran V0.2

CP00 COMPLETED (5/5) · CP01 COMPLETED (6/6) · CP02 COMPLETED (6/6) · CP03–CP10 NOT STARTED

Teknikal 17/74 (23.0%) · Diluluskan 17/74 (23.0%) · Ujian simulator 0/15 (NOT RUN)

CP01.04 COMPLETED (8/8). CP01.05 COMPLETED (10/10). CP01.06 COMPLETED (12/12). Prototaip persekitaran V0.1 disahkan dalam Chrome pada macOS. Simulator kekal V0.0.

CP02.01–CP02.06 COMPLETED. Project Owner menerima TASK-014 dan menutup CP02. Environment Prototype V0.2 — Approved Technical Baseline. TASK-015 ialah tugas tambahan untuk menyimpan garis dasar tanpa mengubah jumlah 74 tugas. CP03 NOT STARTED.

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
