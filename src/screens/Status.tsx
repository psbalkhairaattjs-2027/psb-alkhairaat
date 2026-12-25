import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Berkas, panggil, pilihBerkas } from '../api';
import { WARNA } from '../config';
import { Isian, Judul, Kartu, Lencana, Pesan, Teks, Tombol } from '../ui';

type Hasil = {
  santri: { noDaftar: string; nama: string; jenjang: string };
  status: { berkas: string; dp: string; cicilan2: string; lunas: string };
};

export default function Status({ noAwal = '' }: { noAwal?: string }) {
  const [no, setNo] = useState(noAwal);
  const [hp, setHp] = useState('');
  const [hasil, setHasil] = useState<Hasil | null>(null);
  const [galat, setGalat] = useState('');
  const [sukses, setSukses] = useState('');
  const [memuat, setMemuat] = useState(false);
  const [bukti, setBukti] = useState<Berkas | null>(null);
  const [nominal, setNominal] = useState('');

  async function cek() {
    setGalat(''); setSukses('');
    if (!no.trim() || !hp.trim()) return setGalat('Isi nomor pendaftaran dan nomor HP wali.');
    setMemuat(true);
    try { setHasil(await panggil<Hasil>('status', { noDaftar: no.trim(), hp })); }
    catch (e: any) { setHasil(null); setGalat(e.message); }
    finally { setMemuat(false); }
  }

  async function kirimCicilan2() {
    setGalat(''); setSukses('');
    if (!bukti) return setGalat('Pilih foto bukti transfer terlebih dahulu.');
    setMemuat(true);
    try {
      await panggil('unggahCicilan2', { noDaftar: no.trim(), hp, bukti, nominal });
      setSukses('Bukti cicilan kedua terkirim. Bendahara akan mengeceknya.');
      setBukti(null);
      await cek();
    } catch (e: any) { setGalat(e.message); }
    finally { setMemuat(false); }
  }

  const baris: [string, string][] = hasil
    ? [
        ['Formulir dan berkas', hasil.status.berkas],
        ['DP (cicilan 1)', hasil.status.dp],
        ['Daftar ulang (cicilan 2)', hasil.status.cicilan2],
        ['Pelunasan hari masuk', hasil.status.lunas],
      ]
    : [];

  return (
    <View style={{ gap: 18 }}>
      <View>
        <Judul>Cek status pendaftaran</Judul>
        <Teks lembut>Masukkan nomor pendaftaran dan nomor HP wali yang dipakai saat mendaftar.</Teks>
      </View>
      <Kartu>
        <Isian label="Nomor pendaftaran" placeholder="Contoh: SMPA-027" value={no} onChangeText={setNo} />
        <Isian label="Nomor HP wali" keyboardType="phone-pad" placeholder="08xx" value={hp} onChangeText={setHp} />
        <Tombol label="Lihat status" onPress={cek} memuat={memuat && !hasil} />
      </Kartu>
      <Pesan teks={galat} />
      <Pesan teks={sukses} jenis="sukses" />

      {hasil && (
        <Kartu>
          <Text style={{ fontWeight: '700', fontSize: 17, color: WARNA.teks }}>{hasil.santri.nama}</Text>
          <Teks lembut style={{ marginBottom: 12 }}>{hasil.santri.jenjang} · {hasil.santri.noDaftar}</Teks>
          {baris.map(([l, st]) => (
            <View key={l} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderTopWidth: 1, borderTopColor: WARNA.garis }}>
              <Teks>{l}</Teks>
              <Lencana status={st} />
            </View>
          ))}
        </Kartu>
      )}

      {hasil && hasil.status.cicilan2 !== 'Sudah dicek' && (
        <Kartu>
          <Text style={{ fontWeight: '700', fontSize: 17, color: WARNA.teks, marginBottom: 4 }}>Daftar ulang: unggah bukti cicilan kedua</Text>
          <Teks lembut style={{ marginBottom: 12 }}>Dilakukan dua minggu sebelum hari masuk.</Teks>
          <Isian label="Nominal yang ditransfer (Rp)" keyboardType="numeric" value={nominal} onChangeText={setNominal} />
          <View style={{ marginBottom: 12 }}>
            <Tombol
              label={bukti ? `Terpilih: ${bukti.nama}` : 'Pilih foto bukti transfer'}
              jenis="garis"
              onPress={async () => { try { const b = await pilihBerkas(); if (b) setBukti(b); } catch (e: any) { setGalat(e.message); } }}
            />
          </View>
          <Tombol label="Kirim bukti" onPress={kirimCicilan2} memuat={memuat && !!hasil} />
        </Kartu>
      )}
    </View>
  );
}
