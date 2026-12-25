import * as DocumentPicker from 'expo-document-picker';
import { API_URL } from './config';

export type Berkas = { nama: string; tipe: string; base64: string };

// Content-Type text/plain supaya Apps Script menerima tanpa preflight CORS.
export async function panggil<T = any>(aksi: string, isi: Record<string, unknown> = {}): Promise<T> {
  if (API_URL.startsWith('GANTI')) {
    throw new Error('Alamat server belum diisi. Hubungi panitia.');
  }
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ aksi, ...isi }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.pesan || 'Terjadi kesalahan.');
  return data as T;
}

const BATAS_MB = 5;

export async function pilihBerkas(): Promise<Berkas | null> {
  const hasil = await DocumentPicker.getDocumentAsync({
    type: ['image/*', 'application/pdf'],
    copyToCacheDirectory: true,
  });
  if (hasil.canceled || !hasil.assets?.length) return null;
  const a = hasil.assets[0];
  if (a.size && a.size > BATAS_MB * 1024 * 1024) {
    throw new Error(`Ukuran berkas maksimal ${BATAS_MB} MB.`);
  }
  const blob = await (await fetch(a.uri)).blob();
  const base64 = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(new Error('Gagal membaca berkas.'));
    r.readAsDataURL(blob);
  });
  return { nama: a.name, tipe: a.mimeType || blob.type || 'application/octet-stream', base64 };
}

export function linkWA(hp: string, pesan: string): string {
  let n = String(hp).replace(/[^0-9]/g, '');
  if (n.startsWith('0')) n = '62' + n.slice(1);
  return `https://wa.me/${n}?text=${encodeURIComponent(pesan)}`;
}
