import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Berkas, panggil, pilihBerkas } from '../api';
import { BIAYA, WARNA } from '../config';
import { Isian, Judul, Kartu, Lencana, Pesan, Teks, Tombol } from '../ui';
import { NAMA_BERKAS } from './Admin';
import { teksRekening } from './BiayaJenjang';

type Status = { berkas: string; dp: string; cicilan2: string; lunas: string };
type CekBerkas = { status: string; catatan: string };
type Hasil = { santri: { noDaftar: string; nama: string; jenjang: string }; status: Status; berkas?: Record<string, CekBerkas> };
type Ringkas = { noDaftar: string; nama: string; jenjang: string };
type Tahap = 'dp' | 'cicilan2' | 'lunas';

const NAMA_TAHAP: Record<Tahap, string> = {
  dp: 'DP (cicilan 1)',
  cicilan2: 'Cicilan kedua (daftar ulang)',
  lunas: 'Pelunasan (hari masuk)',
};

function selesai(st: string) {
  return st === 'Sudah dicek' || st === 'Lunas';
}

export default function StatusLayar({ noAwal = '', hpAwal = '' }: { noAwal?: string; hpAwal?: string }) {
  const [no, setNo] = useState(noAwal);
  const [hp, setHp] = useState(hpAwal);
  const [hasil, setHasil] = useState<Hasil | null>(null);
  const [pilihan, setPilihan] = useState<Ringkas[]>([]);
  const [galat, setGalat] = useState('');
  const [sukses, setSukses] = useState('');
  const [memuat, setMemuat] = useState(false);
  const [mengirim, setMengirim] = useState(false);
  const [tahap, setTahap] = useState<Tahap>('dp');
  const [bukti, setBukti] = useState<Berkas | null>(null);
  const [nominal, setNominal] = useState('');
  const [mengulang, setMengulang] = useState('');

  async function unggahUlang(jenis: string, label: string) {
    setGalat(''); setSukses('');
    try {
      const b = await pilihBerkas();
      if (!b) return;
      setMengulang(jenis);
      await panggil('unggahUlang', { noDaftar: no.trim(), hp, jenis, berkas: b });
      setSukses(`${label} yang baru terkirim. Admin akan memeriksanya kembali.`);
      await cek();
    } catch (e: any) { setGalat(e.message); }
    finally { setMengulang(''); }
  }

  async function cek(nomor = no) {
    setGalat(''); setSukses(''); setPilihan([]);
    if (!hp.trim()) return setGalat('Isi nomor HP wali.');
    setMemuat(true);
    try {
      const r = await panggil<any>('status', { noDaftar: nomor.trim(), hp });
      if (r.daftar) {
        setHasil(null);
        if (r.daftar.length === 1) { setNo(r.daftar[0].noDaftar); return cek(r.daftar[0].noDaftar); }
        setPilihan(r.daftar);
      } else {
        setHasil(r);
        const st: Status = r.status;
        setTahap(!selesai(st.dp) ? 'dp' : !selesai(st.cicilan2) ? 'cicilan2' : 'lunas');
      }
    } catch (e: any) { setHasil(null); setGalat(e.message); }
    finally { setMemuat(false); }
  }

  async function kirimBukti() {
    setGalat(''); setSukses('');
    if (!bukti) return setGalat('Pilih foto bukti transfer terlebih dahulu.');
    setMengirim(true);
    try {
      await panggil('unggahBukti', { noDaftar: no.trim(), hp, tahap, bukti, nominal });
      setSukses(`Bukti ${NAMA_TAHAP[tahap].toLowerCase()} terkirim. Bendahara akan mengeceknya.`);
      setBukti(null); setNominal('');
      await cek();
    } catch (e: any) { setGalat(e.message); }
    finally { setMengirim(false); }
  }

  const belum = hasil && hasil.status.lunas !== 'Lunas' ? (['dp', 'cicilan2', 'lunas'] as Tahap[]).filter((t) => !selesai(hasil.status[t])) : [];
  const rek = hasil ? BIAYA.find((b) => b.jenjang === hasil.santri.jenjang)?.rekening : null;

  return (
    <View style={{ gap: 18 }}>
      <View>
        <Judul>Cek status dan kirim bukti bayar</Judul>
        <Teks lembut>Nomor pendaftaran muncul di layar setelah selesai mendaftar. Lupa nomornya? Kosongkan saja, cukup isi nomor HP wali.</Teks>
      </View>
      <Kartu>
        <Isian label="Nomor pendaftaran (boleh dikosongkan)" placeholder="Contoh: SMPA-027" value={no} onChangeText={setNo} />
        <Isian label="Nomor HP wali" wajib keyboardType="phone-pad" placeholder="08xx" value={hp} onChangeText={setHp} />
        <Tombol label="Lihat status" onPress={() => cek()} memuat={memuat} />
      </Kartu>
      <Pesan teks={galat} />
      <Pesan teks={sukses} jenis="sukses" />

      {pilihan.length > 0 && (
        <Kartu style={{ gap: 8 }}>
          <Teks>Ada beberapa santri dengan nomor HP ini. Pilih salah satu:</Teks>
          {pilihan.map((p) => (
            <Pressable key={p.noDaftar} accessibilityRole="button" onPress={() => { setNo(p.noDaftar); cek(p.noDaftar); }}
              style={{ padding: 14, borderRadius: 10, borderWidth: 1, borderColor: WARNA.garis }}>
              <Text style={{ fontWeight: '700', color: WARNA.teks }}>{p.nama}</Text>
              <Teks lembut style={{ fontSize: 13 }}>{p.noDaftar} · {p.jenjang}</Teks>
            </Pressable>
          ))}
        </Kartu>
      )}

      {hasil && (
        <Kartu>
          <Text style={{ fontWeight: '700', fontSize: 17, color: WARNA.teks }}>{hasil.santri.nama}</Text>
          <Teks lembut style={{ marginBottom: 12 }}>{hasil.santri.jenjang} · Nomor pendaftaran {hasil.santri.noDaftar}</Teks>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8, paddingVertical: 10, borderTopWidth: 1, borderTopColor: WARNA.garis }}>
            <Text style={{ flex: 1, fontWeight: '700', color: WARNA.teks }}>Kelengkapan berkas</Text>
            <Lencana status={hasil.status.berkas} />
          </View>
          {hasil.berkas && NAMA_BERKAS.map(([k, label]) => {
            const b = hasil.berkas![k];
            if (!b) return null;
            const ganti = b.status === 'Perlu diganti' || b.status === 'Belum diunggah';
            return (
              <View key={k} style={{ paddingVertical: 8, paddingLeft: 12, gap: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <Teks style={{ flex: 1 }}>{label}</Teks>
                  <Lencana status={b.status} />
                </View>
                {!!b.catatan && <Teks lembut style={{ fontSize: 13 }}>Catatan admin: {b.catatan}</Teks>}
                {ganti && (
                  <View style={{ flexDirection: 'row' }}>
                    <Tombol label={`Unggah ulang ${label}`} jenis="emas" kecil memuat={mengulang === k} onPress={() => unggahUlang(k, label)} />
                  </View>
                )}
              </View>
            );
          })}

          <Text style={{ fontWeight: '700', color: WARNA.teks, paddingTop: 14, paddingBottom: 8, borderTopWidth: 1, borderTopColor: WARNA.garis, marginTop: 6 }}>
            Pembayaran {hasil.status.lunas === 'Lunas' ? '· LUNAS' : ''}
          </Text>
          <View style={{ flexDirection: 'row', gap: 6, marginBottom: 6 }}>
            {(['dp', 'cicilan2', 'lunas'] as Tahap[]).map((t, i) => {
              const st = hasil.status[t];
              const ok = selesai(st) || hasil.status.lunas === 'Lunas';
              const salah = st === 'Tidak cocok';
              return (
                <View key={t} style={{ flex: 1, gap: 6 }}>
                  <View style={{ height: 8, borderRadius: 4, backgroundColor: ok ? WARNA.sukses : salah ? WARNA.bahaya : st === 'Perlu dicek' ? WARNA.peringatan : WARNA.garis }} />
                  <Text style={{ fontSize: 12, fontWeight: '700', color: WARNA.teks }}>{ok ? '✓ ' : ''}{i + 1}. {NAMA_TAHAP[t]}</Text>
                  <Lencana status={ok ? 'Sudah dicek' : st} />
                </View>
              );
            })}
          </View>
          {(['dp', 'cicilan2', 'lunas'] as Tahap[]).some((t) => hasil.status[t] === 'Tidak cocok') && hasil.status.lunas !== 'Lunas' && (
            <Teks style={{ color: WARNA.bahaya, fontSize: 13 }}>Ada bukti transfer yang tidak cocok. Silakan kirim ulang bukti yang benar di bawah, atau hubungi admin jenjang.</Teks>
          )}
        </Kartu>
      )}

      {hasil && belum.length > 0 && (
        <Kartu>
          <Text style={{ fontWeight: '700', fontSize: 17, color: WARNA.teks, marginBottom: 10 }}>Kirim bukti transfer</Text>
          <Text style={{ fontSize: 13, fontWeight: '600', color: WARNA.teks, marginBottom: 6 }}>Pembayaran untuk</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {belum.map((t) => (
              <Pressable key={t} accessibilityRole="radio" accessibilityState={{ selected: t === tahap }} onPress={() => setTahap(t)}
                style={{ paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: t === tahap ? WARNA.hijau : '#C9D6CE', backgroundColor: t === tahap ? WARNA.hijau : WARNA.putih }}>
                <Text style={{ color: t === tahap ? WARNA.putih : WARNA.teks, fontWeight: '600' }}>{NAMA_TAHAP[t]}</Text>
              </Pressable>
            ))}
          </View>
          {rek ? (
            <View style={{ backgroundColor: WARNA.latar, borderRadius: 12, padding: 14, marginBottom: 14 }}>
              <Teks lembut style={{ fontSize: 13 }}>Transfer ke rekening {hasil.santri.jenjang}</Teks>
              <Text style={{ fontWeight: '700', fontSize: 17, color: WARNA.teks }}>{teksRekening(rek)}</Text>
              <Teks>a.n. {rek.atasNama}</Teks>
            </View>
          ) : (
            <Teks lembut style={{ marginBottom: 14 }}>Transfer ke rekening jenjang {hasil.santri.jenjang}. Tanyakan nomor rekening ke panitia jika belum tahu.</Teks>
          )}
          <Isian label="Nominal yang ditransfer (Rp)" keyboardType="numeric" value={nominal} onChangeText={setNominal} />
          <View style={{ marginBottom: 12 }}>
            <Tombol
              label={bukti ? `Terpilih: ${bukti.nama}` : 'Pilih foto bukti transfer'}
              jenis="garis"
              onPress={async () => { try { const b = await pilihBerkas(); if (b) setBukti(b); } catch (e: any) { setGalat(e.message); } }}
            />
          </View>
          <Tombol label="Kirim bukti" onPress={kirimBukti} memuat={mengirim} />
        </Kartu>
      )}
    </View>
  );
}
