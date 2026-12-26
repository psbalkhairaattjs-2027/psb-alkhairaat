// Alamat Web App Google Apps Script (diisi setelah backend dipasang).
export const API_URL = 'https://script.google.com/macros/s/AKfycbzrf0UxnJijnHrk6Klde09_5LzRo5cgfYJU4kX5bPSl6Z-sx0aT-sShIR0kPyI9kuuq/exec';

export const NAMA_PONDOK = 'Pondok Pesantren Alkhairaat Tanjung Selor';
export const TAHUN_AJARAN = '2027–2028';
export const ALAMAT_WEB = 'https://psbalkhairaattjs-2027.github.io/psb-alkhairaat/';
// WhatsApp admin pendaftaran per jenjang (tanpa nama, karena repository Public).
export const WA_ADMIN: { jenjang: string; nomor: string }[] = [
  { jenjang: 'SMP putra', nomor: '085174278414' },
  { jenjang: 'SMP putri', nomor: '08115944321' },
  { jenjang: 'MA', nomor: '081350540396' },
];

export const JENJANG = ['SMP putra', 'SMP putri', 'MA'] as const;
export type Jenjang = (typeof JENJANG)[number];

// Warna mengikuti brosur: hijau tua kebiruan, hijau mint, dan kuning logo.
export const WARNA = {
  hijau: '#1B4A44',
  hijauTua: '#10302C',
  hijauMuda: '#DDF1E6',
  mint: '#8FD1AE',
  emas: '#8FD1AE',
  emasTeks: '#0F2E2A',
  kuning: '#F2D21B',
  latar: '#F3F7F4',
  putih: '#FFFFFF',
  teks: '#18302C',
  teksLembut: '#546660',
  garis: '#DCE7E0',
  sukses: '#1E7A45',
  peringatan: '#9A5B00',
  bahaya: '#B42318',
};

// Rincian biaya dan rekening per jenjang (diisi dari brosur).
// Selama daftar ini kosong, web menampilkan "Rincian biaya segera diumumkan".
export type RincianBiaya = {
  jenjang: Jenjang;
  total: string;
  // [nama, nominal]. Nominal per item dikosongkan sampai angka yang benar dikonfirmasi panitia.
  rincian: [string, string][];
  rekening: { bank: string; nomor: string; atasNama: string } | null;
};

const RINCIAN_MASUK: [string, string][] = [
  ['Biaya pembangunan', ''],
  ['Seragam sekolah dan kelengkapan asrama (ranjang, kasur busa, bantal, lemari pakaian)', ''],
  ['SPP bulan pertama (SPP, makan 3 kali sehari, ekstrakurikuler)', ''],
];
const REK_SMP = { bank: 'Bank BPD Kaltimtara', nomor: '0072206053', atasNama: 'SMP AL-KHAIRAAT' };
const REK_MA = { bank: 'Bank BPD Kaltimtara', nomor: '0072206045', atasNama: 'MA AL-KHAIRAAT' };

// Tiga cicilan biaya masuk (jumlahnya Rp 7.500.000): [cicilan, kapan, nominal].
export const CICILAN: [string, string, string][] = [
  ['Cicilan 1', 'Setelah mendaftar online', 'Rp 2.500.000'],
  ['Cicilan 2', 'Saat daftar ulang, sekitar dua minggu sebelum masuk', 'Rp 2.500.000'],
  ['Cicilan 3', 'Pada hari masuk pondok', 'Rp 2.500.000'],
];

export const BIAYA: RincianBiaya[] = [
  { jenjang: 'SMP putra', total: 'Rp 7.500.000', rincian: RINCIAN_MASUK, rekening: REK_SMP },
  { jenjang: 'SMP putri', total: 'Rp 7.500.000', rincian: RINCIAN_MASUK, rekening: REK_SMP },
  { jenjang: 'MA', total: 'Rp 7.500.000', rincian: RINCIAN_MASUK, rekening: REK_MA },
];

// Barang yang didapat santri (diisi dari panitia), misalnya ['Seragam 4 stel', 'Kasur', ...].
// Selama kosong, halaman Info PSB menampilkan "segera diumumkan".
export const YANG_DIDAPAT: string[] = [
  'Seragam sekolah', 'Ranjang', 'Kasur busa', 'Bantal', 'Lemari pakaian',
  'Makan 3 kali sehari', 'Kegiatan ekstrakurikuler',
];

// Tanya-jawab wali santri: [pertanyaan, jawaban]. Hanya diisi dengan jawaban resmi panitia.
// Selama kosong, halaman Info PSB menampilkan "segera diumumkan".
export const TANYA_JAWAB: [string, string][] = [
  [
    'Apakah semua pendaftar diterima?',
    "Ya, semua pendaftar diterima. Tes tulis, baca Al-Qur'an, dan praktik shalat hanya untuk pemetaan kelas dan pembinaan.",
  ],
  [
    'Apakah santri wajib tinggal di asrama?',
    'Ya, semua santri wajib tinggal di asrama.',
  ],
  [
    'Apakah biaya masuk bisa dicicil?',
    'Bisa, 3 kali masing-masing Rp 2.500.000: setelah mendaftar online, saat daftar ulang, dan pada hari masuk pondok. Bila ada kendala biaya, silakan hubungi admin jenjang.',
  ],
  [
    'Apakah bisa membayar tunai?',
    'Panitia tidak menerima uang tunai. Pembayaran dikirim ke rekening jenjang masing-masing. Bila Bapak/Ibu ingin membayar dengan uang tunai, panitia membantu mengisi slip setoran Bank BPD Kaltimtara, lalu bukti setorannya dikirim lewat menu Cek status.',
  ],
  [
    'Bagaimana kalau lupa nomor pendaftaran?',
    'Buka menu Cek status, kosongkan nomor pendaftaran, lalu isi nomor HP wali yang dipakai saat mendaftar.',
  ],
];
