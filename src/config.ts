// Alamat Web App Google Apps Script (diisi setelah backend dipasang).
export const API_URL = 'https://script.google.com/macros/s/AKfycbzrf0UxnJijnHrk6Klde09_5LzRo5cgfYJU4kX5bPSl6Z-sx0aT-sShIR0kPyI9kuuq/exec';

export const NAMA_PONDOK = 'Pondok Pesantren Alkhairaat Tanjung Selor';
export const TAHUN_AJARAN = '2027–2028';
export const WA_PANITIA = '[NOMOR WA PANITIA]';

export const JENJANG = ['SMP putra', 'SMP putri', 'MA'] as const;
export type Jenjang = (typeof JENJANG)[number];

export const WARNA = {
  hijau: '#0F5132',
  hijauTua: '#0A3A24',
  hijauMuda: '#E7EFE9',
  emas: '#E3A93B',
  emasTeks: '#2B1D04',
  latar: '#F7F5EF',
  putih: '#FFFFFF',
  teks: '#1D2A24',
  teksLembut: '#55625B',
  garis: '#E4E0D4',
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
