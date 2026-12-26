import React, { useMemo, useState } from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { linkWA, panggil } from '../api';
import { WARNA } from '../config';
import { Isian, Judul, Kartu, Lencana, Pesan, Teks, Tombol } from '../ui';

type Tahap = { nominal: string; bukti: string; status: string };
type Santri = {
  noDaftar: string; nama: string; jenjang: string; hp: string; namaWali: string; panggilan?: string;
  dp: Tahap; cicilan2: Tahap; lunas: Tahap;
};

const FILTER = ['Semua', 'Perlu dicek', 'Belum lunas'] as const;

function pesanPengingat(s: Santri): string {
  const tahap = s.dp.status !== 'Sudah dicek' ? 'cicilan 1 (Rp 2.500.000)' : s.cicilan2.status !== 'Sudah dicek' ? 'cicilan 2 saat daftar ulang (Rp 2.500.000)' : 'cicilan 3 pada hari masuk (Rp 2.500.000)';
  return `Assalamu'alaikum ${s.panggilan || 'Bapak/Ibu'} ${s.namaWali || ''}. Kami dari panitia PSB Pondok Pesantren Alkhairaat Tanjung Selor mengingatkan pembayaran ${tahap} untuk ananda ${s.nama} (${s.noDaftar}). Pembayaran lewat transfer ke rekening jenjang ${s.jenjang}, lalu kirim buktinya lewat menu Cek status di web PSB. Terima kasih.`;
}

export default function Bendahara() {
  const [pin, setPin] = useState('');
  const [peran, setPeran] = useState<{ nama: string } | null>(null);
  const [daftar, setDaftar] = useState<Santri[]>([]);
  const [filter, setFilter] = useState<(typeof FILTER)[number]>('Perlu dicek');
  const [galat, setGalat] = useState('');
  const [memuat, setMemuat] = useState(false);

  async function muat(p = pin) {
    setGalat(''); setMemuat(true);
    try {
      const r = await panggil<{ peran: { nama: string }; santri: Santri[] }>('daftarBendahara', { pin: p });
      setPeran(r.peran); setDaftar(r.santri);
    } catch (e: any) { setGalat(e.message); }
    finally { setMemuat(false); }
  }

  async function tandai(s: Santri, tahap: 'dp' | 'cicilan2' | 'lunas', nilai = 'Sudah dicek') {
    setGalat('');
    try { await panggil('tandai', { pin, noDaftar: s.noDaftar, tahap, nilai }); await muat(); }
    catch (e: any) { setGalat(e.message); }
  }

  const tampil = useMemo(() => daftar.filter((s) => {
    if (filter === 'Perlu dicek') return [s.dp, s.cicilan2, s.lunas].some((t) => t.status === 'Perlu dicek');
    if (filter === 'Belum lunas') return s.lunas.status !== 'Lunas';
    return true;
  }), [daftar, filter]);

  const jumlah = {
    total: daftar.length,
    dp: daftar.filter((s) => s.dp.status === 'Sudah dicek').length,
    cek: daftar.filter((s) => [s.dp, s.cicilan2, s.lunas].some((t) => t.status === 'Perlu dicek')).length,
    lunas: daftar.filter((s) => s.lunas.status === 'Lunas').length,
  };

  if (!peran) {
    return (
      <View style={{ gap: 18 }}>
        <View>
          <Judul>Masuk bendahara</Judul>
          <Teks lembut>Masukkan PIN bendahara jenjang dari Koordinator Bendahara.</Teks>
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
        {[['Pendaftar', jumlah.total], ['Cicilan 1 masuk', jumlah.dp], ['Perlu dicek', jumlah.cek], ['Lunas', jumlah.lunas]].map(([l, n]) => (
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
          <View>
            <Text style={{ fontWeight: '700', fontSize: 16, color: WARNA.teks }}>{s.nama}</Text>
            <Teks lembut style={{ fontSize: 13 }}>{s.noDaftar} · {s.jenjang} · Wali: {s.namaWali || '-'}</Teks>
          </View>
          {([['Cicilan 1', 'dp', s.dp], ['Cicilan 2', 'cicilan2', s.cicilan2], ['Cicilan 3 (lunas)', 'lunas', s.lunas]] as const).map(([label, kunci, t]) => (
            <View key={kunci} style={{ borderTopWidth: 1, borderTopColor: WARNA.garis, paddingTop: 10, gap: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Teks>{label}{t.nominal ? ` · Rp${Number(t.nominal).toLocaleString('id-ID')}` : ''}</Teks>
                <Lencana status={t.status} />
              </View>
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                {!!t.bukti && <Tombol label="Lihat bukti" jenis="garis" kecil onPress={() => Linking.openURL(t.bukti)} />}
                {t.status === 'Perlu dicek' && s.lunas.status !== 'Lunas' && <Tombol label={kunci === 'lunas' ? 'Cocok (lunas)' : 'Cocok'} kecil onPress={() => tandai(s, kunci)} />}
                {t.status === 'Perlu dicek' && <Tombol label="Tidak cocok" jenis="garis" kecil onPress={() => tandai(s, kunci, 'Tidak cocok')} />}
              </View>
            </View>
          ))}
          {s.lunas.status !== 'Lunas' && (
            <View style={{ borderTopWidth: 1, borderTopColor: WARNA.garis, paddingTop: 10, flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              <Tombol label="Tandai lunas" jenis="garis" kecil onPress={() => tandai(s, 'lunas', 'Lunas')} />
              <Tombol label="Ingatkan via WA" jenis="emas" kecil onPress={() => Linking.openURL(linkWA(s.hp, pesanPengingat(s)))} />
            </View>
          )}
        </Kartu>
      ))}
    </View>
  );
}
