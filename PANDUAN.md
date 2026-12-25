# Web PSB Alkhairaat Tanjung Selor

Web pendaftaran santri baru TA 2027–2028, dibuat dengan Expo. Data disimpan di Google Sheet dan berkas di Google Drive milik akun Google PSB.

## Isi web

- **Beranda**: alur pendaftaran, aturan pembayaran, jadwal penting.
- **Daftar**: formulir data santri dan wali, prestasi, hobi, minat dan bakat, unggah berkas (KK, akte, KTP orang tua, SKL, foto) dan bukti DP.
- **Cek status**: wali melihat status berkas dan pembayaran dengan nomor pendaftaran dan nomor HP, lalu mengunggah bukti cicilan kedua saat daftar ulang.
- **Bendahara**: masuk dengan PIN jenjang. Melihat siapa yang perlu dicek dan belum lunas, membuka foto bukti, menandai cocok atau lunas, dan tombol mengingatkan wali lewat WhatsApp.

## Bagian 1: Menyiapkan penyimpanan di Google (sekali saja)

Dikerjakan dari akun Google PSB.

1. Buka sheets.google.com, buat spreadsheet baru, beri nama **Data PSB 2027-2028**.
2. Klik menu **Ekstensi → Apps Script**.
3. Hapus semua isi kode yang ada, lalu tempel seluruh isi file `apps-script/Code.gs`. Klik ikon simpan.
4. Di daftar fungsi di atas, pilih **setup**, lalu klik **Jalankan**. Izinkan akses ke Sheet dan Drive saat diminta.
5. Klik **Lihat → Log** untuk melihat empat PIN yang dibuat (PIN_SMP_PUTRA, PIN_SMP_PUTRI, PIN_MA, PIN_KOORDINATOR). Bagikan PIN ke bendahara jenjang dan Koordinator Bendahara masing-masing. PIN bisa diganti di **Setelan proyek → Properti skrip**.
6. Klik **Terapkan → Deployment baru → Aplikasi web**. Isi:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
7. Klik **Terapkan**, lalu salin **URL aplikasi web**. URL ini dimasukkan ke `src/config.ts` pada baris `API_URL`.

## Bagian 2: Menerbitkan web

1. Di expo.dev (akun PSB), buka **Account settings → Access tokens**, buat token baru, lalu salin.
2. Di GitHub, buka repository ini → **Settings → Secrets and variables → Actions → New repository secret**. Nama: `EXPO_TOKEN`, isi: token tadi.
3. Setiap ada perubahan di cabang `main`, web otomatis diterbitkan. Alamat web muncul di expo.dev pada proyek **psb-alkhairaat**, bagian Hosting.

## Yang masih perlu diisi di `src/config.ts`

- `API_URL`: URL aplikasi web dari Bagian 1.
- `WA_PANITIA`: nomor WhatsApp panitia.

## Catatan

- Nomor pendaftaran dibuat otomatis: SMPA-001 (SMP putra), SMPI-001 (SMP putri), MA-001.
- Berkas tiap santri disimpan di folder Drive **Berkas PSB 2027-2028**, satu folder per santri.
- Ukuran berkas maksimal 5 MB per file.
