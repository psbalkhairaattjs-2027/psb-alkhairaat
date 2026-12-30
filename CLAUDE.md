# Catatan proyek: Web PSB Pondok Pesantren Alkhairaat Tanjung Selor

File ini dibaca otomatis oleh Claude Code. Isinya ringkasan keputusan dan status proyek, dipindahkan dari percakapan di Claude (chat) supaya pekerjaan berlanjut di satu tempat.

Repository ini **Public** (syarat GitHub Pages gratis). Jangan menulis PIN, kata sandi, token, nama panitia, atau data santri di file mana pun di repository ini.

## Cara kerja dengan pemilik proyek

- Pemilik: Ustadz Ahmad Jufri (Sekretaris panitia PSB). Panggil "Ustadz".
- Selalu jawab dalam Bahasa Indonesia, singkat dan jelas, tanpa istilah Inggris.
- Kerjakan satu langkah sampai selesai sebelum pindah ke langkah berikutnya.
- Kalau Ustadz sudah memutuskan, langsung kerjakan tanpa bertanya ulang. Kalau Ustadz bertanya atau bilang "diskusi dulu", bahas dulu sebelum mengubah apa pun.
- Ustadz bekerja dari PC di rumah dan laptop di luar; tetap jangan meminta Ustadz menjalankan perintah terminal (kerjakan sendiri).
- Tanyakan seperlunya saja untuk pekerjaan berikutnya; fokus pada PSB sekarang, bukan data tahun lalu.

## Kerja di dua perangkat (PC rumah dan laptop)

- Sumber kebenaran: GitHub. Percakapan Claude tidak ikut pindah antar perangkat; yang pindah hanya isi repository, jadi keputusan dan pekerjaan yang belum selesai ditulis di "Catatan serah terima" (paling bawah file ini). Awal sesi: `git pull`, lalu baca Catatan serah terima (di perangkat yang belum punya folder proyek: clone repository ini). Selesai bekerja: perbarui Catatan serah terima, commit, lalu push. Jangan meninggalkan perubahan yang belum di-push, supaya perangkat lain bisa melanjutkan walau perangkat ini mati.
- Masuk GitHub di perangkat baru (sekali): jalankan `git credential-manager github login --device --no-ui --username psbalkhairaattjs-2027` di tab terminal (kode 8 huruf muncul di sana), masukkan kode di github.com/login/device lewat Claude in Chrome, klik Authorize; kode konfirmasi dari email GitHub diketik Ustadz sendiri. Push sesudahnya dengan `GCM_INTERACTIVE=never`.
- Backend Apps Script dan Google Sheet ada di akun Google PSB: buka lewat Claude in Chrome dengan `?authuser=psbalkhairaattjs@gmail.com` (Chrome perangkat itu harus sudah masuk akun PSB). Pasang backend: ganti isi editor (`monaco.editor.getModels()[0]`), Ctrl+S, jalankan `setup` bila kolom berubah, lalu Terapkan → Kelola deployment → Edit → Versi baru → Terapkan. Cocokkan panjang isi editor dengan berkas lokal sebelum menyimpan.
- Berkas di luar repository ada di Google Drive akun ahmadabangjufrie (pakai konektor Drive akun itu, bukan akun SMP): folder "PSB 2027-2028" → 01 Kepanitiaan (PDF struktur panitia, catatan lengkap PSB), 02 Promosi (brosur PDF, versi dikompres). Dokumen struktur panitia yang bisa diedit: Claude Doc https://claude.ai/artifact/2nMAe4EVcjHKRRv3eZoV3w (ekspor PDF dari sana bila diminta).
- Pratinjau lokal memakai `.claude/launch.json` di folder induk (`npm --prefix psb-alkhairaat run web -- --port 8081`), alamat http://localhost:8081/psb-alkhairaat.

## Fakta PSB (dari wawancara)

- Target santri baru: SMP 100, MA 50. Daya tampung asrama: SMP putra 350, MA 300, SMP putri 50 (putri hanya jenjang SMP). Semua santri wajib mukim.
- Pendaftaran dibuka 1 Desember 2026, tanpa tanggal tutup. Tes (tulis, baca Qur'an, praktik shalat) hanya untuk pemetaan; semua pendaftar diterima.

## Alamat penting

- Web (GitHub Pages): https://psbalkhairaattjs-2027.github.io/psb-alkhairaat/
- Repository: https://github.com/psbalkhairaattjs-2027/psb-alkhairaat
- Backend: Google Apps Script "Backend PSB Alkhairaat" di akun Google PSB, dipasang sebagai aplikasi web (akses: Siapa saja). URL-nya ada di `src/config.ts` (`API_URL`).
- Data: Google Sheet "Data PSB 2027-2028" (tab "Pendaftar") dan folder Drive "Berkas PSB 2027-2028", satu folder per santri. ID Sheet ada di `apps-script/Code.gs`.
- Proyek Expo: tim `psb-alkhairaat-tjs`, proyek `psb-alkhairaat` (belum dipakai untuk hosting; hosting lewat GitHub Pages).

## Susunan teknis

- Expo (React Native Web), navigasi sederhana berbasis state di `App.tsx` (bukan Expo Router).
- Layar: `src/screens/Beranda.tsx`, `Info.tsx`, `Daftar.tsx`, `Status.tsx`, `Bendahara.tsx`, `Admin.tsx` (cek berkas). Rincian biaya tampil lewat `BiayaJenjang.tsx` (dipakai Beranda dan Info). Isi brosur ada di `src/info.ts`; foto dan logo dari brosur di `assets/brosur/`. Warna di `WARNA` (`src/config.ts`) mengikuti brosur: hijau tua kebiruan, mint, kuning logo. Komponen di `src/ui.tsx`, panggilan server di `src/api.ts`, pengaturan di `src/config.ts`.
- Backend: `apps-script/Code.gs`. Aksi: `daftar`, `status` (dengan nomor pendaftaran, atau hanya nomor HP untuk mencari; ikut rincian cek berkas), `unggahBukti` (tahap `dp`, `cicilan2`, `lunas`), `masuk`, `daftarBendahara`, `tandai` (Sudah dicek / Tidak cocok / Lunas), `unggahUlang`, `masukAdmin`, `daftarAdmin`, `cekBerkas`. Berkas di Drive: `Berkas PSB 2027-2028/<jenjang>/<NoDaftar - Nama>`; folder di Sampah dilewati.
- PIN disimpan di Properti Skrip Apps Script (bukan di kode). Bendahara: koordinator, SMP putra, SMP putri, MA. Admin berkas: SMP putra, SMP putri, MA; PIN koordinator juga bisa masuk halaman admin.
- Terbit otomatis: setiap push ke `main` menjalankan `.github/workflows/pages.yml` (expo export → GitHub Pages). Setelah export, `scripts/tambah-meta.js` menambah tag pratinjau tautan (logo Alkhairaat `public/logo-wa.png` untuk WhatsApp/Facebook). `app.json` memakai `experiments.baseUrl` = `/psb-alkhairaat`.
- `setup` memindahkan otomatis baris dari tab "Pendaftar lama …" ke tab Pendaftar menurut nama kolom bila kolom berubah (fungsi `pindahkanDataLama`).
- Mengubah backend: tempel isi `apps-script/Code.gs` ke editor Apps Script akun PSB, simpan, jalankan `setup` bila kolom berubah, lalu Terapkan → Kelola deployment → edit → Versi baru (URL tetap sama). Perbarui backend dulu sebelum push frontend yang bergantung padanya.

## Keputusan alur PSB

- Jenjang di web: SMP putra, SMP putri, MA. SD tidak mendaftar lewat web ini (diurus sekolah SD), kecuali pembayaran satu pintu.
- Semua pendaftar diterima; tes dipakai untuk pemetaan kelas dan pembinaan.
- Pendaftaran online: formulir 4 langkah (Data santri → Data wali → Berkas → Pembayaran). Isian mengikuti formulir SSMS; urutan kolom Sheet sama dengan SSMS (Unit … Tinggal, lalu NamaWali … KelurahanWali) supaya tinggal disalin ke SSMS. Unit dan jenis kelamin otomatis dari jenjang. Nama depan dan belakang diisi wali sendiri (keputusan Ustadz). Ditambah nama ayah, nama ibu, prestasi, minat dan bakat; unggah KK, akte, KTP orang tua, SKL, foto (semua wajib, termasuk SKL, saat daftar online — keputusan Ustadz). Berkas dicek petugas di Drive; tidak ada cek berkas asli.
- Nomor pendaftaran otomatis: SMPA-001 (SMP putra), SMPI-001 (SMP putri), MA-001. Muncul di layar setelah daftar, ada tombol salin. Lupa nomor: cari dengan nomor HP wali.
- Daftar ulang online 2 minggu sebelum masuk (perkiraan 17 Juni 2027), lewat menu Cek status: konfirmasi masuk/mundur, ukuran baju (S–XXXL) dan nomor celana, bukti cicilan 2, berkas yang kurang. Wali tidak perlu datang. Dibuka/ditutup koordinator di halaman Admin (Properti Skrip `DAFTAR_ULANG`). Selesai = konfirmasi masuk + cicilan 2 dicek + berkas lengkap.
- Halaman Admin, tab Daftar ulang: rekap masuk/mundur/belum per jenjang, rekap ukuran seragam, WA pengingat. Koordinator bisa membuat tab "Santri Fix" di Sheet (urut jenjang lalu nama, kolom Kamar untuk pembagian kamar; isi Kamar dipertahankan saat dibuat ulang).
- Sehari sebelum masuk (perkiraan 28 Juni 2027): surat pernyataan bermaterai, tes (tulis, baca Qur'an, praktik shalat), ambil seragam; bordir oleh wali sendiri.
- Hari masuk (perkiraan 29–30 Juni 2027): pelunasan, terima kasur, ranjang, lemari, masuk asrama.
- Pendaftaran dibuka 1 Desember 2026. Tanggal lain masih perkiraan, menunggu kalender 2027/2028.
- Biaya masuk Rp 7.500.000, dicicil 3 kali masing-masing Rp 2.500.000 (`CICILAN` di `src/config.ts`): (1) setelah daftar online; (2) daftar ulang; (3) hari masuk = lunas. Ada kendala biaya: hubungi admin jenjang. Di Beranda, rincian biaya tampil di atas, cicilan di bawahnya.
- Wajib transfer ke rekening masing-masing jenjang; panitia tidak menerima tunai. Yang ingin tunai dibantu mengisi slip setoran Bank BPD, lalu kirim bukti.
- Berkas dicek 3 admin WA per jenjang (halaman Admin): tiap berkas Sesuai / Perlu diganti + catatan; status berkas Lengkap / Kurang / Perlu dicek otomatis. Wali melihat hasilnya dan unggah ulang berkas yang ditolak di menu Cek status (file lama tetap di Drive).
- Pembayaran cukup klik per tahap (Cocok / Tidak cocok); Cocok pada tahap pelunasan = Lunas. Tidak ada input nominal oleh bendahara.
- Bukti bayar semua tahap dikirim lewat menu Cek status. Bendahara jenjang mengecek, menandai cocok/lunas, dan bisa mengingatkan wali lewat tombol WhatsApp.
- Bendahara per jenjang melapor ke Koordinator Bendahara (Ketua panitia).
- Usulan akses panitia (belum dibuat): Ketua/PJ lihat semua; Sekretaris semua data dan unduh; bendahara jenjang hanya jenjangnya; Pendaftaran cek berkas; Tes isi nilai (hanya nama dan jenjang); Perlengkapan dan Seragam lihat daftar santri fix; Humas lihat jumlah per daerah.

## Status

Selesai:
- Beranda, formulir daftar, cek status + unggah bukti 3 tahap, halaman bendahara (PIN, filter, cocok/lunas, WA).
- Backend aktif dan teruji; web terbit di GitHub Pages.
- "TA" ditulis lengkap "Tahun Ajaran"; teks pembuka hero dihapus. Hero Beranda memakai foto santri dan logo.
- Halaman **Tentang Kami** (layar `info`; tombol pertama di hero dan menu), memakai foto, logo, dan warna brosur: profil, visi misi, keunggulan, foto kegiatan, jenjang, program, ekstrakurikuler, foto fasilitas, prestasi, biaya, yang didapat, syarat, cara bayar, tanya-jawab, kontak, tombol Daftar sekarang. Bagian yang datanya belum ada menampilkan "segera diumumkan".
- Tombol WhatsApp admin per jenjang (`WA_ADMIN` di `src/config.ts`, komponen `TombolWA.tsx`) di Beranda dan Tentang Kami; tombol Instagram, Facebook, TikTok (`MEDSOS` di `src/info.ts`).

Menunggu dari Ustadz:

- Angka rincian per item biaya masuk: total Rp 7.500.000 benar, tetapi rincian dari panitia berjumlah Rp 7.450.000 (salah ketik dari data tahun lalu), jadi angka per item belum ditampilkan.
- Jawaban resmi tanya-jawab bagian B (menjenguk, HP, jadwal pulang, dan lainnya) → `TANYA_JAWAB` di `src/config.ts`. Jangan mengarang jawaban.

Berikutnya (sudah disetujui arahnya):
- Uji coba daftar dengan data contoh, lalu hapus data uji sebelum link dibagikan.
- Halaman panitia lain sesuai usulan akses.

Ditunda (dikerjakan bila Ustadz minta):
- Akses berkas Drive untuk admin dan bendahara. Berkas santri dan bukti transfer milik akun PSB, jadi panitia yang membuka "Buka berkas" / "Lihat bukti" dengan Gmail lain akan diminta akses. Keputusan Ustadz: dibagikan per Gmail (bukan dibuka dengan link). Rencana: folder jenjang (`Berkas PSB 2027-2028/<jenjang>`) dibagikan ke Gmail admin + bendahara jenjang itu (Pelihat); Pak Ketua: semua folder + Sheet data PSB. Sheet data PSB sudah dibagikan ke akun Ustadz ahmadabangjufrie (Editor). Perlu dari Ustadz: Gmail 3 admin, 3 bendahara, Pak Ketua, dan pengurus pembagian kamar bila ada. Gmail tidak ditulis di repository ini.
- Sambungan ke CRM (crm.professionals.ai) setelah langganan dan nomor WhatsApp pondok aktif: backend melapor kejadian (daftar baru, cek berkas, cek bayar, daftar ulang) ke Inbound Webhook CRM; alamat webhook disimpan di Properti Skrip, bukan di kode.

Dokumen struktur panitia (nama-nama dan uraian tugas) tidak disimpan di sini karena repository Public.

## Catatan serah terima

Perbarui bagian ini setiap selesai bekerja, sebelum push terakhir: apa yang dikerjakan, keputusan Ustadz, dan yang belum selesai. Ganti isi yang sudah tidak berlaku; tetap singkat.

Terakhir diperbarui: 30 Desember 2026, dari laptop.

Selesai (26–30 Desember 2026):
- Daftar ulang online sudah terbit dan sudah diuji Ustadz (koordinator buka/tutup, wali konfirmasi masuk dan mundur): aman. Saat ini daftar ulang DITUTUP.
- Sheet "Data PSB 2027-2028" dibagikan ke akun Ustadz ahmadabangjufrie (Editor), supaya tab Santri Fix bisa dibuka.
- Kotak rincian biaya: kalimat "Dapat dicicil 3 kali…" dihapus. Kotak paling bawah Beranda: ajakan "Siap mendaftarkan ananda?" + tombol Daftar sekarang dan Cek status & daftar ulang; tombol admin/bendahara di bawah "Khusus panitia".
- Laptop sudah siap: proyek diambil dari GitHub, Git masuk akun GitHub PSB, Sheet dan Apps Script bisa dibuka lewat Claude in Chrome.
- Tanya-jawab bagian A (5 jawaban: semua diterima, wajib asrama, cicilan, tidak tunai, lupa nomor) sudah dipasang di `TANYA_JAWAB` dan tampil di Tentang Kami.
- Video cara mendaftar versi animasi (tegak, 4 menit 38 detik, teks, suara animasi dan musik lembut, data contoh, semua kolom terisi, pembayaran langsung lunas) selesai dibuat; menunggu penilaian Ustadz. Keputusan Ustadz: tanpa suara orang/AI, tetapi pakai suara animasi; durasi 4–5 menit. Hanya ada di laptop, folder `video/` (tidak masuk repository). Buat ulang: jalankan web di port 8081, ubah adegan di `animasi.js` atau suara di `bunyi.js`, lalu `node animasi.js uji` → `node bunyi.js` → `node animasi.js penuh` (`FFMPEG` = alamat ffmpeg.exe).
- Video cara daftar ulang (2 menit 40 detik, gaya dan suara animasi sama) selesai dibuat sebagai berkas terpisah (keputusan Ustadz: tidak digabung dengan video pendaftaran); menunggu penilaian Ustadz. Di laptop, folder `video/`. Buat ulang: `node daftar-ulang.js uji` → `node bunyi.js psb-daftarulang` → `node daftar-ulang.js penuh`.

Belum selesai:
- Tanya-jawab bagian B (menjenguk, HP, jadwal pulang, SPP bulanan, uang saku, sakit, laundry, barang bawaan, mundur setelah membayar) menunggu jawaban Ustadz; SPP bulanan dan pengembalian uang ditanyakan ke Pak Ketua/bendahara dulu. Jangan mengarang jawaban.
- Cek status: pesan berhasil (konfirmasi daftar ulang, bukti terkirim, unggah ulang) langsung terhapus karena `cek()` mengosongkan `sukses` (`src/screens/Status.tsx`). Data tetap tersimpan; belum diperbaiki, menunggu persetujuan Ustadz.

Keputusan Ustadz (jangan diusulkan ulang):
- Teks "Bayar DP" di Alur pendaftaran (Beranda, langkah 1) dibiarkan apa adanya.
- Akses berkas Drive untuk admin/bendahara: per Gmail, ditunda sampai Ustadz minta.
- Nama depan dan nama belakang diisi wali sendiri (tidak otomatis).

Data yang jangan dihapus tanpa izin:
- SMPA-001 di tab Pendaftar: data uji Ustadz untuk presentasi ke Pak Ketua.
- Tab "Pendaftar lama …" di Sheet: cadangan otomatis saat kolom berubah; boleh dibersihkan nanti atas izin Ustadz.
