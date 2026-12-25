import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Berkas, panggil, pilihBerkas } from '../api';
import { JENJANG, Jenjang, WARNA } from '../config';
import { Isian, Judul, Kartu, Pesan, Pilihan, Teks, Tombol } from '../ui';

type KunciBerkas = 'kk' | 'akte' | 'ktp' | 'skl' | 'foto';
const DAFTAR_BERKAS: [KunciBerkas, string][] = [
  ['kk', 'Kartu Keluarga (KK)'],
  ['akte', 'Akte kelahiran'],
  ['ktp', 'KTP orang tua'],
  ['skl', 'SKL / surat keterangan lulus'],
  ['foto', 'Pas foto'],
];

function PilihFile({ label, berkas, onPilih }: { label: string; berkas?: Berkas | null; onPilih: (b: Berkas | null) => void }) {
  const [galat, setGalat] = useState('');
  return (
    <View style={{ marginBottom: 12 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Pilih berkas ${label}`}
        onPress={async () => {
          setGalat('');
          try { const b = await pilihBerkas(); if (b) onPilih(b); } catch (e: any) { setGalat(e.message); }
        }}
        style={{ borderWidth: 1, borderStyle: 'dashed', borderColor: berkas ? WARNA.sukses : '#9FB3A7', borderRadius: 12, padding: 14, backgroundColor: berkas ? '#EEF7F1' : WARNA.putih }}
      >
        <Text style={{ fontWeight: '600', color: WARNA.teks }}>{label}</Text>
        <Text style={{ color: berkas ? WARNA.sukses : WARNA.teksLembut, marginTop: 4, fontSize: 13 }}>
          {berkas ? `Terpilih: ${berkas.nama}` : 'Ketuk untuk memilih foto atau PDF (maks. 5 MB)'}
        </Text>
      </Pressable>
      <Pesan teks={galat} />
    </View>
  );
}

export default function Daftar({ selesai }: { selesai: (no: string) => void }) {
  const [jenjang, setJenjang] = useState<Jenjang | ''>('');
  const [f, setF] = useState<Record<string, string>>({});
  const [berkas, setBerkas] = useState<Partial<Record<KunciBerkas, Berkas | null>>>({});
  const [buktiDP, setBuktiDP] = useState<Berkas | null>(null);
  const [galat, setGalat] = useState('');
  const [memuat, setMemuat] = useState(false);
  const isi = (k: string) => (t: string) => setF((o) => ({ ...o, [k]: t }));

  async function kirim() {
    setGalat('');
    if (!jenjang) return setGalat('Pilih jenjang terlebih dahulu.');
    if (!f.nama?.trim()) return setGalat('Nama lengkap santri wajib diisi.');
    if (!f.hpWali?.replace(/[^0-9]/g, '') || f.hpWali.replace(/[^0-9]/g, '').length < 9) return setGalat('Nomor HP/WA wali wajib diisi dengan benar.');
    if (!berkas.kk || !berkas.akte || !berkas.foto) return setGalat('KK, akte, dan pas foto wajib diunggah.');
    setMemuat(true);
    try {
      const r = await panggil<{ noDaftar: string }>('daftar', { data: { ...f, jenjang, berkas, buktiDP } });
      selesai(r.noDaftar);
    } catch (e: any) {
      setGalat(e.message);
    } finally {
      setMemuat(false);
    }
  }

  return (
    <View style={{ gap: 18 }}>
      <View>
        <Judul>Formulir pendaftaran</Judul>
        <Teks lembut>Isian bertanda * wajib diisi. Semua pendaftar diterima; tes dipakai untuk pemetaan kelas.</Teks>
      </View>

      <Kartu>
        <Pilihan label="Jenjang" pilihan={JENJANG} nilai={jenjang} onPilih={setJenjang} />
        <Isian label="Nama lengkap santri" wajib value={f.nama || ''} onChangeText={isi('nama')} />
        <Isian label="Tempat lahir" value={f.tempatLahir || ''} onChangeText={isi('tempatLahir')} />
        <Isian label="Tanggal lahir" placeholder="Contoh: 12-05-2014" value={f.tanggalLahir || ''} onChangeText={isi('tanggalLahir')} />
        <Isian label="Asal sekolah" value={f.asalSekolah || ''} onChangeText={isi('asalSekolah')} />
        <Isian label="Alamat lengkap" banyakBaris value={f.alamat || ''} onChangeText={isi('alamat')} />
        <Isian label="Daerah (kecamatan / kabupaten)" value={f.daerah || ''} onChangeText={isi('daerah')} />
      </Kartu>

      <Kartu>
        <Text style={{ fontWeight: '700', fontSize: 17, marginBottom: 12, color: WARNA.teks }}>Data orang tua / wali</Text>
        <Isian label="Nama ayah" value={f.namaAyah || ''} onChangeText={isi('namaAyah')} />
        <Isian label="Nama ibu" value={f.namaIbu || ''} onChangeText={isi('namaIbu')} />
        <Isian label="Nama wali (jika bukan orang tua)" value={f.namaWali || ''} onChangeText={isi('namaWali')} />
        <Isian label="Nomor HP / WhatsApp wali" wajib keyboardType="phone-pad" placeholder="08xx" value={f.hpWali || ''} onChangeText={isi('hpWali')} />
      </Kartu>

      <Kartu>
        <Text style={{ fontWeight: '700', fontSize: 17, marginBottom: 12, color: WARNA.teks }}>Prestasi, hobi, minat dan bakat</Text>
        <Isian label="Prestasi" banyakBaris placeholder="Contoh: Juara 1 MTQ tingkat kecamatan 2026" value={f.prestasi || ''} onChangeText={isi('prestasi')} />
        <Isian label="Hobi" value={f.hobi || ''} onChangeText={isi('hobi')} />
        <Isian label="Minat dan bakat" value={f.minatBakat || ''} onChangeText={isi('minatBakat')} />
      </Kartu>

      <Kartu>
        <Text style={{ fontWeight: '700', fontSize: 17, marginBottom: 4, color: WARNA.teks }}>Unggah berkas</Text>
        <Teks lembut style={{ marginBottom: 12 }}>KK, akte, dan pas foto wajib. SKL boleh menyusul saat daftar ulang.</Teks>
        {DAFTAR_BERKAS.map(([k, l]) => (
          <PilihFile key={k} label={l + (k === 'kk' || k === 'akte' || k === 'foto' ? ' *' : '')} berkas={berkas[k]} onPilih={(b) => setBerkas((o) => ({ ...o, [k]: b }))} />
        ))}
      </Kartu>

      <Kartu>
        <Text style={{ fontWeight: '700', fontSize: 17, marginBottom: 4, color: WARNA.teks }}>Pembayaran DP (cicilan 1)</Text>
        <Teks lembut style={{ marginBottom: 12 }}>
          Transfer DP minimal 50% ke rekening jenjang yang dipilih, lalu unggah buktinya. Jika belum sempat, bukti bisa dikirim ke bendahara jenjang lewat WA.
        </Teks>
        <Isian label="Nominal yang ditransfer (Rp)" keyboardType="numeric" value={f.dpNominal || ''} onChangeText={isi('dpNominal')} />
        <PilihFile label="Bukti transfer DP" berkas={buktiDP} onPilih={setBuktiDP} />
      </Kartu>

      <Pesan teks={galat} />
      <Tombol label="Kirim pendaftaran" onPress={kirim} memuat={memuat} />
    </View>
  );
}
