import React from 'react';
import { Text, View } from 'react-native';
import { BIAYA, WARNA } from '../config';
import { Kartu, Teks } from '../ui';

// Rincian biaya dan rekening tiap jenjang, dipakai di Beranda dan Info PSB.
export default function BiayaJenjang() {
  if (BIAYA.length === 0) {
    return (
      <Kartu style={{ marginBottom: 24 }}>
        <Teks lembut>Rincian biaya masuk dan nomor rekening tiap jenjang segera diumumkan panitia.</Teks>
      </Kartu>
    );
  }
  return (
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
  );
}
