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
  daftarUlang?: { status: string; alasan: string; ukuranBaju: string; noCelana: string; selesai: boolean };
};

const JENJANG_URUT = ['SMP putra', 'SMP putri', 'MA'];
const KELOMPOK_DU = ['Belum daftar ulang', 'Konfirmasi masuk', 'Mengundurkan diri'] as const;

function kelompokDU(s: Santri): (typeof KELOMPOK_DU)[number] {
  const st = s.daftarUlang?.status;
  return st === 'Masuk' ? 'Konfirmasi masuk' : st === 'Mundur' ? 'Mengundurkan diri' : 'Belum daftar ulang';
}

function pesanDaftarUlang(s: Santri): string {
  return `Assalamu'alaikum ${s.panggilan || 'Bapak/Ibu'} ${s.namaWali || ''}. Kami dari panitia PSB Pondok Pesantren Alkhairaat Tanjung Selor. Daftar ulang online untuk ananda ${s.nama} (${s.noDaftar}) sudah dibuka. Silakan buka menu Cek status di ${ALAMAT_WEB}, isi nomor pendaftaran dan nomor HP wali, lalu lengkapi: konfirmasi masuk, ukuran seragam, dan bukti cicilan 2 (Rp 2.500.000). Terima kasih.`;
}

function hitungUkuran(daftar: Santri[], kunci: 'ukuranBaju' | 'noCelana'): string {
  const n: Record<string, number> = {};
  daftar.forEach((s) => { const v = s.daftarUlang?.[kunci]; if (v) n[v] = (n[v] || 0) + 1; });
  const urut = Object.keys(n).sort((a, b) => (kunci === 'noCelana' ? Number(a) - Number(b) : ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'].indexOf(a) - ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'].indexOf(b)));
  return urut.length ? urut.map((k) => `${k}: ${n[k]}`).join(' · ') : '-';
}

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
  const [peran, setPeran] = useState<{ nama: string; jenjang: string | null } | null>(null);
  const [tampilan, setTampilan] = useState<'berkas' | 'daftarUlang'>('berkas');
  const [duBuka, setDuBuka] = useState(false);
  const [kelompok, setKelompok] = useState<(typeof KELOMPOK_DU)[number]>('Belum daftar ulang');
  const [pesanFix, setPesanFix] = useState('');
  const [prosesKoor, setProsesKoor] = useState('');
  const [daftar, setDaftar] = useState<Santri[]>([]);
  const [filter, setFilter] = useState<(typeof FILTER)[number]>('Perlu dicek');
  const [catat, setCatat] = useState<{ no: string; jenis: JenisBerkas; teks: string } | null>(null);
  const [galat, setGalat] = useState('');
  const [memuat, setMemuat] = useState(false);
  const [menyimpan, setMenyimpan] = useState('');

  async function muat(p = pin) {
    setGalat(''); setMemuat(true);
    try {
      const r = await panggil<{ peran: { nama: string; jenjang: string | null }; santri: Santri[]; daftarUlangBuka: boolean }>('daftarAdmin', { pin: p });
      setPeran(r.peran); setDaftar(r.santri); setDuBuka(!!r.daftarUlangBuka);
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

  async function aturDU(buka: boolean) {
    setGalat(''); setProsesKoor('atur');
    try { await panggil('aturDaftarUlang', { pin, buka }); setDuBuka(buka); }
    catch (e: any) { setGalat(e.message); }
    finally { setProsesKoor(''); }
  }

  async function buatFix() {
    setGalat(''); setPesanFix(''); setProsesKoor('fix');
    try {
      const r = await panggil<{ jumlah: number; url: string }>('buatSantriFix', { pin });
      setPesanFix(`File "Santri Fix" diperbarui: ${r.jumlah} santri. Membuka Google Sheet…`);
      Linking.openURL(r.url);
    } catch (e: any) { setGalat(e.message); }
    finally { setProsesKoor(''); }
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

      <View style={{ flexDirection: 'row', gap: 8 }}>
        {([['berkas', 'Cek berkas'], ['daftarUlang', 'Daftar ulang']] as const).map(([k, l]) => (
          <Pressable key={k} accessibilityRole="tab" accessibilityState={{ selected: tampilan === k }} onPress={() => setTampilan(k)}
            style={{ flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center', backgroundColor: tampilan === k ? WARNA.hijauTua : WARNA.hijauMuda }}>
            <Text style={{ fontWeight: '800', color: tampilan === k ? WARNA.putih : WARNA.teks }}>{l}</Text>
          </Pressable>
        ))}
      </View>

      {tampilan === 'daftarUlang' && (() => {
        const jenjangAda = JENJANG_URUT.filter((j) => daftar.some((s) => s.jenjang === j));
        const daftarKel = daftar.filter((s) => kelompokDU(s) === kelompok);
        const koordinator = peran.jenjang === null;
        return (
          <View style={{ gap: 14 }}>
            <Kartu style={{ gap: 8 }}>
              <Text style={{ fontWeight: '700', color: WARNA.teks }}>Daftar ulang online: <Text style={{ color: duBuka ? WARNA.sukses : WARNA.bahaya }}>{duBuka ? 'DIBUKA' : 'DITUTUP'}</Text></Text>
              <Teks lembut style={{ fontSize: 13 }}>{duBuka ? 'Wali sudah bisa mengisi daftar ulang di menu Cek status.' : 'Kotak daftar ulang belum tampil di menu Cek status wali.'}</Teks>
              {koordinator ? (
                <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                  <Tombol label={duBuka ? 'Tutup daftar ulang' : 'Buka daftar ulang'} jenis={duBuka ? 'garis' : 'utama'} kecil memuat={prosesKoor === 'atur'} onPress={() => aturDU(!duBuka)} />
                  <Tombol label="Buat file Santri Fix (untuk pembagian kamar)" jenis="emas" kecil memuat={prosesKoor === 'fix'} onPress={buatFix} />
                </View>
              ) : (
                <Teks lembut style={{ fontSize: 13 }}>Membuka/menutup daftar ulang dan membuat file Santri Fix dilakukan koordinator.</Teks>
              )}
              <Pesan teks={pesanFix} jenis="sukses" />
            </Kartu>

            <Kartu>
              <Text style={{ fontWeight: '800', fontSize: 16, color: WARNA.teks, marginBottom: 8 }}>Rekap</Text>
              <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: WARNA.garis, paddingBottom: 6 }}>
                {['', 'Masuk', 'Mundur', 'Belum', 'Total'].map((h) => <Text key={h} style={{ flex: h ? 1 : 1.6, fontWeight: '700', color: WARNA.teksLembut, fontSize: 13, textAlign: h ? 'center' : 'left' }}>{h}</Text>)}
              </View>
              {[...jenjangAda, 'Total'].map((j) => {
                const d = j === 'Total' ? daftar : daftar.filter((s) => s.jenjang === j);
                const n = (k: (typeof KELOMPOK_DU)[number]) => d.filter((s) => kelompokDU(s) === k).length;
                return (
                  <View key={j} style={{ flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: WARNA.garis }}>
                    <Text style={{ flex: 1.6, fontWeight: j === 'Total' ? '800' : '600', color: WARNA.teks }}>{j}</Text>
                    <Text style={{ flex: 1, textAlign: 'center', fontWeight: '800', color: WARNA.sukses }}>{n('Konfirmasi masuk')}</Text>
                    <Text style={{ flex: 1, textAlign: 'center', color: WARNA.bahaya }}>{n('Mengundurkan diri')}</Text>
                    <Text style={{ flex: 1, textAlign: 'center', color: WARNA.peringatan }}>{n('Belum daftar ulang')}</Text>
                    <Text style={{ flex: 1, textAlign: 'center', fontWeight: '700', color: WARNA.teks }}>{d.length}</Text>
                  </View>
                );
              })}
              <Text style={{ fontWeight: '800', fontSize: 16, color: WARNA.teks, marginTop: 16, marginBottom: 4 }}>Ukuran seragam (yang konfirmasi masuk)</Text>
              {jenjangAda.map((j) => {
                const m = daftar.filter((s) => s.jenjang === j && kelompokDU(s) === 'Konfirmasi masuk');
                return (
                  <View key={j} style={{ paddingVertical: 8, borderTopWidth: 1, borderTopColor: WARNA.garis }}>
                    <Text style={{ fontWeight: '700', color: WARNA.teks }}>{j}</Text>
                    <Teks lembut style={{ fontSize: 13 }}>Baju: {hitungUkuran(m, 'ukuranBaju')}</Teks>
                    <Teks lembut style={{ fontSize: 13 }}>No. celana: {hitungUkuran(m, 'noCelana')}</Teks>
                  </View>
                );
              })}
            </Kartu>

            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {KELOMPOK_DU.map((k) => (
                <Pressable key={k} accessibilityRole="button" accessibilityState={{ selected: k === kelompok }} onPress={() => setKelompok(k)}
                  style={{ paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: k === kelompok ? WARNA.hijau : '#C9D6CE', backgroundColor: k === kelompok ? WARNA.hijau : WARNA.putih }}>
                  <Text style={{ color: k === kelompok ? WARNA.putih : WARNA.teks, fontWeight: '600' }}>{k} ({daftar.filter((s) => kelompokDU(s) === k).length})</Text>
                </Pressable>
              ))}
            </View>
            {daftarKel.length === 0 && <Teks lembut>Tidak ada santri di daftar ini.</Teks>}
            {daftarKel.map((s) => (
              <Kartu key={s.noDaftar} style={{ gap: 6 }}>
                <Text style={{ fontWeight: '700', fontSize: 16, color: WARNA.teks }}>{s.nama}</Text>
                <Teks lembut style={{ fontSize: 13 }}>{s.noDaftar} · {s.jenjang} · Wali: {s.namaWali || '-'}</Teks>
                {s.daftarUlang?.status === 'Masuk' && (
                  <Teks style={{ fontSize: 13 }}>Baju {s.daftarUlang.ukuranBaju} · celana no. {s.daftarUlang.noCelana} · {s.daftarUlang.selesai ? '✓ daftar ulang selesai' : 'menunggu cicilan 2 / berkas'}</Teks>
                )}
                {s.daftarUlang?.status === 'Mundur' && <Teks style={{ fontSize: 13 }}>Alasan: {s.daftarUlang.alasan || '-'}</Teks>}
                {kelompok === 'Belum daftar ulang' && duBuka && (
                  <View style={{ flexDirection: 'row' }}>
                    <Tombol label="Ingatkan via WA" jenis="emas" kecil onPress={() => Linking.openURL(linkWA(s.hp, pesanDaftarUlang(s)))} />
                  </View>
                )}
              </Kartu>
            ))}
          </View>
        );
      })()}

      {tampilan === 'berkas' && (<>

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
      </>)}
    </View>
  );
}
