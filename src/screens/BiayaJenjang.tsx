import React from 'react';
import { Text, View } from 'react-native';
import { BIAYA, WARNA } from '../config';
import { Kartu, Teks } from '../ui';

// Teks rekening: "Bank X 123 a.n. Y" (nama bank hanya bila sudah diisi).
export function teksRekening(r: { bank: string; nomor: string }) {
  return (r.bank ? r.bank + ' ' : 'No. rekening ') + r.nomor;
}

// Rincian biaya masuk dan rekening, dipakai di Beranda dan Tentang Kami.
// Biaya SMP dan MA sama, jadi ditampilkan dalam satu kartu dengan rekening per jenjang.
export default function BiayaJenjang() {
  if (BIAYA.length === 0) {
    return (
      <Kartu style={{ marginBottom: 24 }}>
        <Teks lembut>Rincian biaya masuk dan nomor rekening tiap jenjang segera diumumkan panitia.</Teks>
      </Kartu>
    );
  }
  const b = BIAYA[0];
  const semuaSama = BIAYA.every((x) => x.total === b.total);
  const rekening = BIAYA.filter((x, i) => x.rekening && BIAYA.findIndex((y) => y.rekening?.nomor === x.rekening?.nomor) === i);
  if (!semuaSama) {
    return <View style={{ gap: 12, marginBottom: 24 }}>{BIAYA.map((x) => <Teks key={x.jenjang}>{x.jenjang}: {x.total}</Teks>)}</View>;
  }
  return (
    <Kartu style={{ gap: 6, marginBottom: 24 }}>
      <Teks lembut style={{ fontSize: 13 }}>Biaya masuk SMP putra, SMP putri, dan MA</Teks>
      <Text style={{ fontWeight: '800', fontSize: 28, color: WARNA.hijau }}>{b.total}</Text>
      <Teks lembut style={{ marginBottom: 4 }}>Sudah termasuk:</Teks>
      {b.rincian.map(([n, v]) => (
        <View key={n} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8, paddingVertical: 8, borderTopWidth: 1, borderTopColor: WARNA.garis }}>
          <Teks style={{ flex: 1 }}>• {n}</Teks>
          {!!v && <Teks>{v}</Teks>}
        </View>
      ))}
      <Teks lembut style={{ marginTop: 6, fontSize: 13 }}>Boleh dicicil 3 kali: DP setelah daftar, cicilan kedua saat daftar ulang, lunas pada hari masuk.</Teks>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
        {rekening.map((x) => (
          <View key={x.rekening!.nomor} style={{ flexGrow: 1, flexBasis: 220, backgroundColor: WARNA.latar, borderRadius: 12, padding: 14 }}>
            <Teks lembut style={{ fontSize: 13 }}>Rekening {x.jenjang === 'MA' ? 'MA' : 'SMP (putra dan putri)'}</Teks>
            <Text style={{ fontWeight: '800', fontSize: 18, color: WARNA.teks }}>{teksRekening(x.rekening!)}</Text>
            <Teks>a.n. {x.rekening!.atasNama}</Teks>
          </View>
        ))}
      </View>
    </Kartu>
  );
}
