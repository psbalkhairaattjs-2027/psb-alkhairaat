// Alamat Web App Google Apps Script (diisi setelah backend dipasang).
export const API_URL = 'https://script.google.com/macros/s/AKfycbzrf0UxnJijnHrk6Klde09_5LzRo5cgfYJU4kX5bPSl6Z-sx0aT-sShIR0kPyI9kuuq/exec';

export const NAMA_PONDOK = 'Pondok Pesantren Alkhairaat Tanjung Selor';
export const TAHUN_AJARAN = '2027–2028';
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
  rincian: [string, string][];
  rekening: { bank: string; nomor: string; atasNama: string } | null;
};

export const BIAYA: RincianBiaya[] = [];

// Barang yang didapat santri (diisi dari panitia), misalnya ['Seragam 4 stel', 'Kasur', ...].
// Selama kosong, halaman Info PSB menampilkan "segera diumumkan".
export const YANG_DIDAPAT: string[] = [];

// Tanya-jawab wali santri: [pertanyaan, jawaban]. Hanya diisi dengan jawaban resmi panitia.
// Selama kosong, halaman Info PSB menampilkan "segera diumumkan".
export const TANYA_JAWAB: [string, string][] = [];
