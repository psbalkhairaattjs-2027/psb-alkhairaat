import React from 'react';
import { Image, ImageBackground, Text, View } from 'react-native';
import { TAHUN_AJARAN, WARNA } from '../config';
import TombolWA from './TombolWA';
import { Judul, Kartu, Teks, Tombol } from '../ui';
import type { Layar } from '../../App';
import BiayaJenjang, { CATATAN_BAYAR, DaftarCicilan } from './BiayaJenjang';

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
      <View style={{ borderRadius: 24, overflow: 'hidden', marginBottom: 28 }}>
        <ImageBackground source={require('../../assets/brosur/santri-depan-sekolah.jpg')} resizeMode="cover" style={{ width: '100%' }}>
          <View style={{ backgroundColor: 'rgba(16,48,44,0.78)', padding: 28, gap: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Image source={require('../../assets/brosur/logo.png')} accessibilityLabel="Logo Alkhairaat" style={{ width: 56, height: 53 }} resizeMode="contain" />
              <View style={{ flex: 1 }}>
                <Text style={{ color: WARNA.mint, fontSize: 18, fontWeight: '700', textAlign: 'left' }}>معهد الخيرات الإسلامي</Text>
                <Text style={{ color: '#CFE7DA', fontSize: 13 }}>Pondok Pesantren Alkhairaat Tanjung Selor</Text>
              </View>
            </View>
            <Text accessibilityRole="header" style={{ color: WARNA.putih, fontSize: 32, fontWeight: '800', lineHeight: 40 }}>
              Penerimaan Santri Baru Tahun Ajaran {TAHUN_AJARAN}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              <Tombol label="Tentang Kami" jenis="emas" onPress={() => buka('info')} />
              <Tombol label="Daftar sekarang" jenis="garisTerang" onPress={() => buka('daftar')} />
              <Tombol label="Cek status" jenis="garisTerang" onPress={() => buka('status')} />
            </View>
          </View>
        </ImageBackground>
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

      <Judul>Rincian biaya dan rekening</Judul>
      <BiayaJenjang />

      <Kartu style={{ marginBottom: 24 }}>
        <Judul>Pembayaran dapat dicicil 3 kali</Judul>
        <Teks lembut style={{ marginBottom: 12 }}>
          Biaya masuk Rp 7.500.000 dapat dibayar dalam tiga kali cicilan, masing-masing Rp 2.500.000, melalui transfer ke rekening jenjang ananda.
        </Teks>
        <DaftarCicilan />
        <Teks lembut style={{ marginTop: 12, fontSize: 13 }}>{CATATAN_BAYAR}</Teks>
      </Kartu>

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
        <Text style={{ color: WARNA.putih, fontWeight: '800', fontSize: 22, lineHeight: 28 }}>Siap mendaftarkan ananda?</Text>
        <Text style={{ color: '#CFE7DA', lineHeight: 22 }}>
          Pendaftaran online dari HP, cukup beberapa menit. Sudah mendaftar? Cek status, kirim bukti bayar, dan daftar ulang lewat menu Cek status.
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <Tombol label="Daftar sekarang" jenis="emas" onPress={() => buka('daftar')} />
          <Tombol label="Cek status & daftar ulang" jenis="garisTerang" onPress={() => buka('status')} />
        </View>

        <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 6 }} />
        <Text style={{ color: WARNA.putih, fontWeight: '700', fontSize: 16 }}>Butuh bantuan mengisi?</Text>
        <Text style={{ color: '#CFE7DA', lineHeight: 22 }}>
          Hubungi admin pendaftaran sesuai jenjang lewat WhatsApp:
        </Text>
        <TombolWA />

        <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 6 }} />
        <Text style={{ color: '#9FBFB1', fontSize: 13 }}>Khusus panitia:</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Tombol label="Masuk admin" jenis="garisTerang" kecil onPress={() => buka('admin')} />
          <Tombol label="Masuk bendahara" jenis="garisTerang" kecil onPress={() => buka('bendahara')} />
        </View>
      </View>
    </View>
  );
}
