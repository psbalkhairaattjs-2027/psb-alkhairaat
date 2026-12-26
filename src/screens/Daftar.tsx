import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Berkas, panggil, pilihBerkas } from '../api';
import { BIAYA, JENJANG, Jenjang, WARNA } from '../config';
import { Isian, IsianRupiah, Judul, Kartu, Pesan, Pilihan, Teks, Tombol } from '../ui';
import { teksRekening } from './BiayaJenjang';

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

// Isian formulir. Kunci = nama kolom di Sheet (urutannya mengikuti formulir SSMS).
type Bidang = { k: string; l: string; w?: boolean; ph?: string; kb?: 'numeric' | 'phone-pad'; bb?: boolean; pil?: string[]; rp?: boolean };
type Kelompok = { judul: string; ket?: string; bidang: Bidang[] };

const SANTRI: Kelompok[] = [
  {
    judul: 'Identitas santri',
    bidang: [
      { k: 'AsalSekolah', l: 'Asal sekolah', w: true },
      { k: 'NISN', l: 'NISN', kb: 'numeric' },
      { k: 'Nama', l: 'Nama lengkap', w: true },
      { k: 'NamaDepan', l: 'Nama depan', w: true },
      { k: 'NamaBelakang', l: 'Nama belakang', w: true },
      { k: 'NamaPanggilan', l: 'Nama panggilan', w: true },
      { k: 'TempatLahir', l: 'Tempat lahir', w: true },
      { k: 'TanggalLahir', l: 'Tanggal lahir', w: true, ph: 'Contoh: 12-05-2014' },
    ],
  },
  {
    judul: 'Profil santri',
    bidang: [
      { k: 'TinggiBadan', l: 'Tinggi badan (cm)', w: true, kb: 'numeric' },
      { k: 'BeratBadan', l: 'Berat badan (kg)', w: true, kb: 'numeric' },
      { k: 'GolonganDarah', l: 'Golongan darah', w: true, pil: ['A', 'B', 'AB', 'O', 'Belum tahu'] },
      { k: 'Hobi', l: 'Hobi', w: true },
      { k: 'PenyakitKelainan', l: 'Penyakit / kelainan', w: true, ph: 'Tulis "Tidak ada" jika tidak ada' },
      { k: 'Agama', l: 'Agama', w: true },
      { k: 'WargaNegara', l: 'Warga negara', w: true },
      { k: 'AnakKe', l: 'Anak ke', w: true, kb: 'numeric' },
      { k: 'SaudaraKandung', l: 'Jumlah saudara kandung', w: true, kb: 'numeric', ph: 'Isi 0 jika tidak ada' },
      { k: 'SaudaraTiri', l: 'Jumlah saudara tiri', w: true, kb: 'numeric', ph: 'Isi 0 jika tidak ada' },
      { k: 'SaudaraAngkat', l: 'Jumlah saudara angkat', w: true, kb: 'numeric', ph: 'Isi 0 jika tidak ada' },
      { k: 'YatimPiatu', l: 'Anak yatim / piatu', w: true, pil: ['Tidak', 'Yatim', 'Piatu', 'Yatim piatu'] },
      { k: 'Bahasa', l: 'Bahasa sehari-hari', w: true },
    ],
  },
  {
    judul: 'Kontak dan alamat santri',
    bidang: [
      { k: 'Email', l: 'Email' },
      { k: 'NoTelpon', l: 'Nomor telepon rumah', kb: 'phone-pad' },
      { k: 'NoHp', l: 'Nomor HP', w: true, kb: 'phone-pad', ph: 'Jika santri tidak punya HP, isi nomor orang tua' },
      { k: 'Alamat', l: 'Alamat', w: true, bb: true },
      { k: 'Provinsi', l: 'Provinsi' },
      { k: 'Kota', l: 'Kabupaten / kota' },
      { k: 'Kecamatan', l: 'Kecamatan' },
      { k: 'Kelurahan', l: 'Kelurahan / desa' },
      { k: 'Tinggal', l: 'Tinggal bersama', ph: 'Contoh: orang tua' },
    ],
  },
  {
    judul: 'Prestasi, minat dan bakat',
    bidang: [
      { k: 'Prestasi', l: 'Prestasi', bb: true, ph: 'Contoh: Juara 1 MTQ tingkat kecamatan 2026' },
      { k: 'MinatBakat', l: 'Minat dan bakat' },
    ],
  },
];

const ALAMAT_WALI: Bidang[] = [
  { k: 'AlamatWali', l: 'Alamat wali', w: true, bb: true },
  { k: 'ProvinsiWali', l: 'Provinsi' },
  { k: 'KotaWali', l: 'Kabupaten / kota' },
  { k: 'KecamatanWali', l: 'Kecamatan' },
  { k: 'KelurahanWali', l: 'Kelurahan / desa' },
];

const WALI: Kelompok[] = [
  {
    judul: 'Orang tua',
    bidang: [
      { k: 'NamaAyah', l: 'Nama ayah' },
      { k: 'NamaIbu', l: 'Nama ibu' },
    ],
  },
  {
    judul: 'Data wali',
    ket: 'Wali adalah orang tua atau orang yang bertanggung jawab atas santri.',
    bidang: [
      { k: 'NamaWali', l: 'Nama wali', w: true },
      { k: 'PanggilanWali', l: 'Wali dipanggil (untuk pesan WhatsApp dari panitia)', w: true, pil: ['Bapak', 'Ibu'] },
      { k: 'TempatLahirWali', l: 'Tempat lahir wali', w: true },
      { k: 'TanggalLahirWali', l: 'Tanggal lahir wali', w: true, ph: 'Contoh: 20-08-1985' },
      { k: 'AgamaWali', l: 'Agama' },
      { k: 'WargaNegaraWali', l: 'Warga negara wali', w: true },
      { k: 'PendidikanWali', l: 'Pendidikan terakhir wali', w: true, pil: ['Tidak sekolah', 'SD', 'SMP', 'SMA / sederajat', 'D1–D3', 'S1', 'S2', 'S3'] },
      { k: 'PekerjaanWali', l: 'Pekerjaan wali', w: true },
      { k: 'PenghasilanWali', l: 'Penghasilan wali per bulan', w: true, rp: true },
      { k: 'EmailWali', l: 'Email wali' },
      { k: 'NoTelpWali', l: 'Nomor telepon rumah wali', kb: 'phone-pad' },
    ],
  },
];

const PINDAH_ALAMAT: [string, string][] = [
  ['Alamat', 'AlamatWali'], ['Provinsi', 'ProvinsiWali'], ['Kota', 'KotaWali'],
  ['Kecamatan', 'KecamatanWali'], ['Kelurahan', 'KelurahanWali'],
];

const LANGKAH = ['Data santri', 'Data wali', 'Berkas', 'Pembayaran'];

const AWAL: Record<string, string> = { Agama: 'Islam', WargaNegara: 'Indonesia', Bahasa: 'Indonesia', AgamaWali: 'Islam', WargaNegaraWali: 'Indonesia' };

function kosong(v?: string) { return !v || !v.trim(); }
function hpSah(v?: string) { return (v || '').replace(/[^0-9]/g, '').length >= 9; }

export default function Daftar({ selesai, keAtas }: { selesai: (no: string, hp: string) => void; keAtas?: () => void }) {
  const [langkah, setLangkah] = useState(0);
  const [jenjang, setJenjang] = useState<Jenjang | ''>('');
  const [f, setF] = useState<Record<string, string>>(AWAL);
  const [samaAlamat, setSamaAlamat] = useState(false);
  const [berkas, setBerkas] = useState<Partial<Record<KunciBerkas, Berkas | null>>>({});
  const [buktiDP, setBuktiDP] = useState<Berkas | null>(null);
  const [galat, setGalat] = useState('');
  const [memuat, setMemuat] = useState(false);
  const isi = (k: string) => (t: string) => setF((o) => ({ ...o, [k]: t }));

  function isianAkhir() {
    const hasil = { ...f };
    if (samaAlamat) PINDAH_ALAMAT.forEach(([a, b]) => { hasil[b] = f[a] || ''; });
    return hasil;
  }

  function cekLangkah(n: number): string {
    const d = isianAkhir();
    const kurang = (daftar: Bidang[]) => daftar.filter((b) => b.w && kosong(d[b.k])).map((b) => b.l);
    if (n === 0) {
      if (!jenjang) return 'Pilih jenjang terlebih dahulu.';
      const k = kurang(SANTRI.flatMap((g) => g.bidang));
      if (k.length) return 'Belum diisi: ' + k.join(', ') + '.';
      if (!hpSah(d.NoHp)) return 'Nomor HP santri belum benar.';
    }
    if (n === 1) {
      const k = kurang([...WALI.flatMap((g) => g.bidang), ...ALAMAT_WALI]);
      if (kosong(d.hpWali)) k.push('Nomor HP / WhatsApp wali');
      if (k.length) return 'Belum diisi: ' + k.join(', ') + '.';
      if (!hpSah(d.hpWali)) return 'Nomor HP/WA wali belum benar.';
    }
    if (n === 2 && DAFTAR_BERKAS.some(([k]) => !berkas[k])) return 'Semua berkas wajib diunggah: KK, akte, KTP orang tua, SKL, dan pas foto.';
    return '';
  }

  function pindah(n: number) {
    setGalat('');
    if (n > langkah) {
      const g = cekLangkah(langkah);
      if (g) return setGalat(g);
    }
    setLangkah(n);
    keAtas?.();
  }

  async function kirim() {
    setGalat('');
    for (let n = 0; n < 3; n++) {
      const g = cekLangkah(n);
      if (g) { setLangkah(n); return setGalat(g); }
    }
    setMemuat(true);
    try {
      const { hpWali, dpNominal, ...isian } = isianAkhir();
      const r = await panggil<{ noDaftar: string }>('daftar', { data: { jenjang, hpWali, dpNominal, isian, berkas, buktiDP } });
      selesai(r.noDaftar, hpWali);
    } catch (e: any) {
      setGalat(e.message);
    } finally {
      setMemuat(false);
    }
  }

  const tampil = (b: Bidang) =>
    b.rp ? (
      <IsianRupiah key={b.k} label={b.l + (b.w ? ' *' : '')} value={f[b.k] || ''} onChangeText={isi(b.k)} />
    ) : b.pil ? (
      <Pilihan key={b.k} label={b.l} pilihan={b.pil} nilai={f[b.k] || ''} onPilih={(v) => setF((o) => ({ ...o, [b.k]: v }))} />
    ) : (
      <Isian key={b.k} label={b.l} wajib={b.w} placeholder={b.ph} keyboardType={b.kb} banyakBaris={b.bb} value={f[b.k] || ''} onChangeText={isi(b.k)} />
    );

  const kartu = (g: Kelompok, isiTambahan?: React.ReactNode) => (
    <Kartu key={g.judul}>
      <Text style={{ fontWeight: '700', fontSize: 17, marginBottom: g.ket ? 4 : 12, color: WARNA.teks }}>{g.judul}</Text>
      {g.ket && <Teks lembut style={{ marginBottom: 12 }}>{g.ket}</Teks>}
      {g.bidang.map(tampil)}
      {isiTambahan}
    </Kartu>
  );

  return (
    <View style={{ gap: 18 }}>
      <View>
        <Judul>Formulir pendaftaran</Judul>
        <Teks lembut>Isian bertanda * wajib diisi; yang lain boleh dikosongkan bila tidak ada. Semua pendaftar diterima; tes dipakai untuk pemetaan kelas.</Teks>
      </View>

      <View style={{ flexDirection: 'row', gap: 6 }}>
        {LANGKAH.map((l, i) => (
          <Pressable key={l} onPress={() => i < langkah && pindah(i)} style={{ flex: 1, gap: 6 }} accessibilityRole="button" accessibilityLabel={`Langkah ${i + 1}: ${l}`}>
            <View style={{ height: 6, borderRadius: 3, backgroundColor: i <= langkah ? WARNA.hijau : WARNA.garis }} />
            <Text style={{ fontSize: 12, fontWeight: i === langkah ? '700' : '500', color: i <= langkah ? WARNA.teks : WARNA.teksLembut }}>{i + 1}. {l}</Text>
          </Pressable>
        ))}
      </View>

      {langkah === 0 && (
        <>
          <Kartu>
            <Pilihan label="Jenjang" pilihan={JENJANG} nilai={jenjang} onPilih={setJenjang} />
            <Teks lembut style={{ fontSize: 13 }}>Jenis kelamin mengikuti jenjang: SMP putri perempuan, SMP putra dan MA laki-laki.</Teks>
          </Kartu>
          {SANTRI.map((g) => kartu(g))}
        </>
      )}

      {langkah === 1 && (
        <>
          {WALI.map((g, i) =>
            kartu(
              g,
              i === 1 && (
                <>
                  <Isian label="Nomor HP / WhatsApp wali" wajib keyboardType="phone-pad" placeholder="08xx" value={f.hpWali || ''} onChangeText={isi('hpWali')} />
                  <Pressable
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: samaAlamat }}
                    onPress={() => setSamaAlamat((v) => !v)}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}
                  >
                    <View style={{ width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: WARNA.hijau, backgroundColor: samaAlamat ? WARNA.hijau : WARNA.putih, alignItems: 'center', justifyContent: 'center' }}>
                      {samaAlamat && <Text style={{ color: WARNA.putih, fontWeight: '800' }}>✓</Text>}
                    </View>
                    <Teks>Alamat wali sama dengan alamat santri</Teks>
                  </Pressable>
                  {!samaAlamat && ALAMAT_WALI.map(tampil)}
                </>
              ),
            ),
          )}
        </>
      )}

      {langkah === 2 && (
        <Kartu>
          <Text style={{ fontWeight: '700', fontSize: 17, marginBottom: 4, color: WARNA.teks }}>Unggah berkas</Text>
          <Teks lembut style={{ marginBottom: 12 }}>Semua berkas wajib diunggah.</Teks>
          {DAFTAR_BERKAS.map(([k, l]) => (
            <PilihFile key={k} label={l + ' *'} berkas={berkas[k]} onPilih={(b) => setBerkas((o) => ({ ...o, [k]: b }))} />
          ))}
        </Kartu>
      )}

      {langkah === 3 && (
        <Kartu>
          <Text style={{ fontWeight: '700', fontSize: 17, marginBottom: 4, color: WARNA.teks }}>Pembayaran cicilan 1</Text>
          <Teks lembut style={{ marginBottom: 12 }}>
            Transfer cicilan pertama sebesar Rp 2.500.000 ke rekening jenjang yang dipilih, lalu unggah bukti transfernya. Jika ada kendala biaya, silakan hubungi admin jenjang. Belum sempat transfer? Pendaftaran tetap dapat dikirim, dan bukti transfer bisa diunggah nanti melalui menu Cek status.
          </Teks>
          {(() => {
            const b = BIAYA.find((x) => x.jenjang === jenjang);
            if (!jenjang) return <Teks lembut style={{ marginBottom: 12 }}>Pilih jenjang di atas untuk melihat biaya dan rekening tujuan.</Teks>;
            if (!b) return <Teks lembut style={{ marginBottom: 12 }}>Rincian biaya dan rekening segera diumumkan panitia.</Teks>;
            return (
              <View style={{ backgroundColor: WARNA.latar, borderRadius: 12, padding: 14, marginBottom: 12, gap: 2 }}>
                <Teks lembut style={{ fontSize: 13 }}>Total biaya masuk {b.jenjang}</Teks>
                <Text style={{ fontWeight: '700', fontSize: 18, color: WARNA.teks }}>{b.total}</Text>
                {b.rekening && <Teks>Transfer ke {teksRekening(b.rekening)} a.n. {b.rekening.atasNama}</Teks>}
              </View>
            );
          })()}
          <IsianRupiah label="Nominal yang ditransfer" value={f.dpNominal || ''} onChangeText={isi('dpNominal')} />
          <PilihFile label="Bukti transfer DP" berkas={buktiDP} onPilih={setBuktiDP} />
        </Kartu>
      )}

      <Pesan teks={galat} />
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {langkah > 0 && (
          <View style={{ flex: 1 }}>
            <Tombol label="Kembali" jenis="garis" onPress={() => pindah(langkah - 1)} />
          </View>
        )}
        <View style={{ flex: 2 }}>
          {langkah < 3 ? <Tombol label="Lanjut" onPress={() => pindah(langkah + 1)} /> : <Tombol label="Kirim pendaftaran" onPress={kirim} memuat={memuat} />}
        </View>
      </View>
    </View>
  );
}
