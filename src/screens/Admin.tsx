import React, { useMemo, useState } from 'react';
import { Linking, Pressable, Text, TextInput, View } from 'react-native';
import { linkWA, panggil } from '../api';
import { ALAMAT_WEB, WARNA } from '../config';
import { Isian, Judul, Kartu, Lencana, Pesan, Teks, Tombol } from '../ui';

// Halaman admin pendaftaran: cek kelengkapan berkas per santri (PIN per jenjang).
type Cek = { status: string; catatan: string; tautan: string };
type JenisBerkas = 'kk' | 'akte' | 'ktp' | 'skl' | 'foto';
type Santri = {
  noDaftar: string; nama: string; jenjang: string; hp: string; namaWali: string; panggilan?: string;
  statusBerkas: string; berkas: Record<JenisBerkas, Cek>;
};

export const NAMA_BERKAS: [JenisBerkas, string][] = [
  ['kk', 'Kartu Keluarga (KK)'],
  ['akte', 'Akte kelahiran'],
  ['ktp', 'KTP orang tua'],
  ['skl', 'SKL'],
  ['foto', 'Pas foto'],
];

const FILTER = ['Perlu dicek', 'Kurang', 'Lengkap', 'Semua'] as const;

function pesanWali(s: Santri): string {
  const kurang = NAMA_BERKAS.filter(([k]) => s.berkas[k].status === 'Perlu diganti')
    .map(([k, l]) => `- ${l}${s.berkas[k].catatan ? ` (${s.berkas[k].catatan})` : ''}`);
  const salam = `Assalamu'alaikum ${s.panggilan || 'Bapak/Ibu'} ${s.namaWali || ''}. Kami dari panitia PSB Pondok Pesantren Alkhairaat Tanjung Selor.`;
  if (kurang.length) {
    return `${salam}\n\nBerkas pendaftaran ananda ${s.nama} (${s.noDaftar}) yang perlu diganti:\n${kurang.join('\n')}\n\nSilakan unggah ulang lewat menu Cek status di ${ALAMAT_WEB} (isi nomor pendaftaran dan nomor HP wali). Terima kasih.`;
  }
  if (s.statusBerkas === 'Lengkap') {
    return `${salam}\n\nBerkas pendaftaran ananda ${s.nama} (${s.noDaftar}) sudah lengkap dan sesuai. Terima kasih.`;
  }
  return `${salam}\n\nBerkas pendaftaran ananda ${s.nama} (${s.noDaftar}) sedang kami periksa. Terima kasih.`;
}

export default function Admin() {
  const [pin, setPin] = useState('');
  const [peran, setPeran] = useState<{ nama: string } | null>(null);
  const [daftar, setDaftar] = useState<Santri[]>([]);
  const [filter, setFilter] = useState<(typeof FILTER)[number]>('Perlu dicek');
  const [catat, setCatat] = useState<{ no: string; jenis: JenisBerkas; teks: string } | null>(null);
  const [galat, setGalat] = useState('');
  const [memuat, setMemuat] = useState(false);
  const [menyimpan, setMenyimpan] = useState('');

  async function muat(p = pin) {
    setGalat(''); setMemuat(true);
    try {
      const r = await panggil<{ peran: { nama: string }; santri: Santri[] }>('daftarAdmin', { pin: p });
      setPeran(r.peran); setDaftar(r.santri);
    } catch (e: any) { setGalat(e.message); }
    finally { setMemuat(false); }
  }

  async function cek(s: Santri, jenis: JenisBerkas, nilai: 'Sesuai' | 'Perlu diganti', catatan = '') {
    if (nilai === 'Perlu diganti' && !catatan.trim()) return setGalat('Tulis alasan singkat, misalnya "foto buram".');
    setGalat(''); setMenyimpan(s.noDaftar + jenis);
    try {
      await panggil('cekBerkas', { pin, noDaftar: s.noDaftar, jenis, nilai, catatan });
      setCatat(null);
      await muat();
    } catch (e: any) { setGalat(e.message); }
    finally { setMenyimpan(''); }
  }

  const tampil = useMemo(() => daftar.filter((s) => filter === 'Semua' || s.statusBerkas === filter), [daftar, filter]);
  const hitung = (st: string) => daftar.filter((s) => s.statusBerkas === st).length;

  if (!peran) {
    return (
      <View style={{ gap: 18 }}>
        <View>
          <Judul>Masuk admin pendaftaran</Judul>
          <Teks lembut>Untuk admin jenjang yang memeriksa kelengkapan berkas santri. Masukkan PIN admin dari Sekretaris panitia.</Teks>
        </View>
        <Kartu>
          <Isian label="PIN" keyboardType="numeric" value={pin} onChangeText={setPin} />
          <Tombol label="Masuk" onPress={() => muat()} memuat={memuat} />
        </Kartu>
        <Pesan teks={galat} />
      </View>
    );
  }

  return (
    <View style={{ gap: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <Judul>{peran.nama}</Judul>
        <Tombol label="Muat ulang" jenis="garis" kecil onPress={() => muat()} memuat={memuat} />
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {[['Pendaftar', daftar.length], ['Perlu dicek', hitung('Perlu dicek')], ['Kurang', hitung('Kurang')], ['Lengkap', hitung('Lengkap')]].map(([l, n]) => (
          <View key={String(l)} style={{ flexGrow: 1, flexBasis: 140, backgroundColor: WARNA.hijauMuda, borderRadius: 12, padding: 14 }}>
            <Text style={{ color: WARNA.teksLembut, fontSize: 13 }}>{l}</Text>
            <Text style={{ color: WARNA.teks, fontSize: 24, fontWeight: '700' }}>{n}</Text>
          </View>
        ))}
      </View>

      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        {FILTER.map((fl) => (
          <Pressable key={fl} accessibilityRole="button" accessibilityState={{ selected: fl === filter }} onPress={() => setFilter(fl)}
            style={{ paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: fl === filter ? WARNA.hijau : '#C9D6CE', backgroundColor: fl === filter ? WARNA.hijau : WARNA.putih }}>
            <Text style={{ color: fl === filter ? WARNA.putih : WARNA.teks, fontWeight: '600' }}>{fl}</Text>
          </Pressable>
        ))}
      </View>

      <Pesan teks={galat} />
      {tampil.length === 0 && <Teks lembut>Tidak ada santri di daftar ini.</Teks>}

      {tampil.map((s) => (
        <Kartu key={s.noDaftar} style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <View style={{ flex: 1, minWidth: 200 }}>
              <Text style={{ fontWeight: '700', fontSize: 16, color: WARNA.teks }}>{s.nama}</Text>
              <Teks lembut style={{ fontSize: 13 }}>{s.noDaftar} · {s.jenjang} · Wali: {s.namaWali || '-'}</Teks>
            </View>
            <Lencana status={s.statusBerkas} />
          </View>
          {NAMA_BERKAS.map(([k, label]) => {
            const b = s.berkas[k];
            const sedangCatat = catat && catat.no === s.noDaftar && catat.jenis === k;
            const kunci = s.noDaftar + k;
            return (
              <View key={k} style={{ borderTopWidth: 1, borderTopColor: WARNA.garis, paddingTop: 10, gap: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <Teks style={{ flex: 1 }}>{label}</Teks>
                  <Lencana status={b.status} />
                </View>
                {!!b.catatan && <Teks lembut style={{ fontSize: 13 }}>Catatan: {b.catatan}</Teks>}
                <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                  {!!b.tautan && <Tombol label="Buka berkas" jenis="garis" kecil onPress={() => Linking.openURL(b.tautan)} />}
                  {b.status !== 'Sesuai' && !!b.tautan && <Tombol label="Sesuai" kecil memuat={menyimpan === kunci} onPress={() => cek(s, k, 'Sesuai')} />}
                  {b.status !== 'Perlu diganti' && !sedangCatat && <Tombol label="Perlu diganti" jenis="garis" kecil onPress={() => setCatat({ no: s.noDaftar, jenis: k, teks: '' })} />}
                </View>
                {sedangCatat && (
                  <View style={{ gap: 8 }}>
                    <TextInput
                      accessibilityLabel={`Alasan ${label} perlu diganti`}
                      value={catat!.teks}
                      onChangeText={(t) => setCatat({ ...catat!, teks: t })}
                      placeholder="Alasan singkat, misalnya: foto buram"
                      placeholderTextColor="#8A958F"
                      style={{ borderWidth: 1, borderColor: '#C9D6CE', borderRadius: 10, height: 44, paddingHorizontal: 12, fontSize: 15, color: WARNA.teks }}
                    />
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      <Tombol label="Simpan" kecil memuat={menyimpan === kunci} onPress={() => cek(s, k, 'Perlu diganti', catat!.teks)} />
                      <Tombol label="Batal" jenis="garis" kecil onPress={() => setCatat(null)} />
                    </View>
                  </View>
                )}
              </View>
            );
          })}
          <View style={{ borderTopWidth: 1, borderTopColor: WARNA.garis, paddingTop: 10, flexDirection: 'row' }}>
            <Tombol label="Kabari wali via WA" jenis="emas" kecil onPress={() => Linking.openURL(linkWA(s.hp, pesanWali(s)))} />
          </View>
        </Kartu>
      ))}
    </View>
  );
}
