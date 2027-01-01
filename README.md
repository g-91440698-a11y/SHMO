# SHMO — Simulator Hakim Masa Olahraga
Projek latihan 100m, 8 lorong, jam randik fizikal. Prototaip semasa hanya mengandungi kubus dan grid.

SHMO-100M | 2027-01-01 | SHMO-LOG-026

Blueprint V1.19 | Matriks V1.2 | Simulator V0.0 | Sasaran V0.1

CP00 COMPLETED (5/5) · CP01 COMPLETED (6/6) · CP02–CP10 NOT STARTED

11/74 (14.9%) · Ujian simulator 0/15 (NOT RUN)

CP01.04 COMPLETED (8/8). CP01.05 COMPLETED (10/10). CP01.06 COMPLETED (12/12). Prototaip persekitaran V0.1 disahkan dalam Chrome pada macOS. Simulator kekal V0.0. CP02 NOT STARTED.

Semasa penyediaan SHMO-TASK-008, penyegerakan commit ketiga masih menunggu pengesahan. Hanya enam dokumen induk, sepuluh fail aplikasi dan [daftar ujian pelayar](docs/checkpoints/CP01.06/REGISTER.md) diluluskan untuk penerbitan. Semua 34 tangkapan skrin dan 10 fail JSON mentah kekal tempatan. Keputusan penyegerakan direkodkan dalam SHMO-TASK-008-REPORT.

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
