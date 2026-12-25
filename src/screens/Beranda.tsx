import React from 'react';
import { Text, View } from 'react-native';
import { BIAYA, TAHUN_AJARAN, WA_PANITIA, WARNA } from '../config';
import { Judul, Kartu, Teks, Tombol } from '../ui';
import type { Layar } from '../../App';

const ALUR = [
  ['Daftar online', 'Isi data santri dan wali, prestasi, hobi, minat dan bakat. Unggah KK, akte, KTP orang tua, SKL, dan foto. Bayar DP.'],
  ['Daftar ulang online', 'Dua minggu sebelum masuk: konfirmasi masuk dan unggah bukti cicilan kedua. Tidak perlu datang ke pondok.'],
  ['Surat pernyataan dan tes', 'Sehari sebelum masuk: wali tanda tangan surat pernyataan, santri ikut tes dan mengambil seragam.'],
  ['Hari masuk', 'Pelunasan, terima kasur, ranjang, dan lemari, lalu masuk asrama dan mendapat kamar.'],
];

const JADWAL = [
  ['1 Desember 2026', 'Pendaftaran dibuka'],
  ['17 Juni 2027', 'Daftar ulang online'],
  ['28 Juni 2027', 'Surat pernyataan, tes, seragam'],
  ['29–30 Juni 2027', 'Hari masuk santri'],
];

export default function Beranda({ buka }: { buka: (l: Layar) => void }) {
  return (
    <View>
      <View style={{ backgroundColor: WARNA.hijau, borderRadius: 20, padding: 28, marginBottom: 24 }}>
        <Text accessibilityRole="header" style={{ color: WARNA.putih, fontSize: 32, fontWeight: '700', lineHeight: 40, marginBottom: 22 }}>
          Penerimaan Santri Baru Tahun Ajaran {TAHUN_AJARAN}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <Tombol label="Daftar sekarang" jenis="emas" onPress={() => buka('daftar')} />
          <Tombol label="Cek status" jenis="garisTerang" onPress={() => buka('status')} />
        </View>
      </View>

      <Judul>Alur pendaftaran</Judul>
      <View style={{ gap: 12, marginBottom: 24 }}>
        {ALUR.map(([j, d], i) => (
          <Kartu key={j} style={{ flexDirection: 'row', gap: 14 }}>
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: WARNA.hijauMuda, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: WARNA.hijau, fontWeight: '700' }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 16, color: WARNA.teks, marginBottom: 4 }}>{j}</Text>
              <Teks lembut>{d}</Teks>
            </View>
          </Kartu>
        ))}
      </View>

      <Kartu style={{ marginBottom: 24 }}>
        <Judul>Pembayaran bisa dicicil 3 kali</Judul>
        <Teks lembut style={{ marginBottom: 12 }}>
          Semua pembayaran lewat transfer ke rekening masing-masing jenjang. Panitia tidak menerima uang tunai. Ingin bayar tunai? Petugas membantu mengisi slip setoran Bank BPD.
        </Teks>
        {[
          ['Setelah daftar', 'DP minimal 50% (boleh kurang jika tidak mampu)'],
          ['Daftar ulang', 'Cicilan kedua'],
          ['Hari masuk', 'Lunas'],
        ].map(([a, b], i) => (
          <View key={a} style={{ backgroundColor: WARNA.latar, borderRadius: 12, padding: 14, marginTop: 8, flexDirection: 'row', gap: 12 }}>
            <Text style={{ fontWeight: '700', color: WARNA.hijau }}>{i + 1}</Text>
            <Teks style={{ flex: 1 }}><Text style={{ fontWeight: '700' }}>{a}: </Text>{b}</Teks>
          </View>
        ))}
      </Kartu>

      <Judul>Rincian biaya dan rekening</Judul>
      {BIAYA.length === 0 ? (
        <Kartu style={{ marginBottom: 24 }}>
          <Teks lembut>Rincian biaya masuk dan nomor rekening tiap jenjang segera diumumkan panitia.</Teks>
        </Kartu>
      ) : (
        <View style={{ gap: 12, marginBottom: 24 }}>
          {BIAYA.map((b) => (
            <Kartu key={b.jenjang} style={{ gap: 6 }}>
              <Text style={{ fontWeight: '700', fontSize: 17, color: WARNA.teks }}>{b.jenjang}</Text>
              {b.rincian.map(([n, v]) => (
                <View key={n} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8, paddingVertical: 6, borderTopWidth: 1, borderTopColor: WARNA.garis }}>
                  <Teks style={{ flex: 1 }}>{n}</Teks>
                  <Teks>{v}</Teks>
                </View>
              ))}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderTopWidth: 1, borderTopColor: WARNA.teks }}>
                <Text style={{ fontWeight: '700', color: WARNA.teks }}>Total</Text>
                <Text style={{ fontWeight: '700', color: WARNA.hijau }}>{b.total}</Text>
              </View>
              {b.rekening && (
                <View style={{ backgroundColor: WARNA.latar, borderRadius: 10, padding: 12 }}>
                  <Teks lembut style={{ fontSize: 13 }}>Rekening {b.jenjang}</Teks>
                  <Text style={{ fontWeight: '700', color: WARNA.teks }}>{b.rekening.bank} {b.rekening.nomor}</Text>
                  <Teks>a.n. {b.rekening.atasNama}</Teks>
                </View>
              )}
            </Kartu>
          ))}
        </View>
      )}

      <Judul>Jadwal penting</Judul>
      <Teks lembut style={{ marginBottom: 12 }}>Tanggal perkiraan, menunggu kalender 2027/2028.</Teks>
      <View style={{ gap: 10, marginBottom: 24 }}>
        {JADWAL.map(([t, k]) => (
          <Kartu key={t} style={{ padding: 16 }}>
            <Teks lembut style={{ fontSize: 13 }}>{t}</Teks>
            <Text style={{ fontWeight: '700', color: WARNA.teks, fontSize: 15 }}>{k}</Text>
          </Kartu>
        ))}
      </View>

      <View style={{ backgroundColor: WARNA.hijauTua, borderRadius: 16, padding: 22, gap: 12 }}>
        <Text style={{ color: WARNA.putih, fontWeight: '700', fontSize: 16 }}>Butuh bantuan mengisi?</Text>
        <Text style={{ color: '#D7E6DC', lineHeight: 22 }}>
          Hubungi panitia atau koordinator daerah terdekat. WhatsApp panitia: {WA_PANITIA}
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <Tombol label="Masuk bendahara" jenis="garisTerang" kecil onPress={() => buka('bendahara')} />
        </View>
      </View>
    </View>
  );
}
