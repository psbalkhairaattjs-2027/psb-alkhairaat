// Alamat Web App Google Apps Script (diisi setelah backend dipasang).
export const API_URL = 'GANTI_DENGAN_URL_WEB_APP_APPS_SCRIPT';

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
