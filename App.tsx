import React, { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WARNA } from './src/config';
import { Judul, Kartu, Teks, Tombol } from './src/ui';
import Beranda from './src/screens/Beranda';
import Daftar from './src/screens/Daftar';
import Status from './src/screens/Status';
import Bendahara from './src/screens/Bendahara';

export type Layar = 'beranda' | 'daftar' | 'status' | 'bendahara' | 'berhasil';

const MENU: [Layar, string][] = [
  ['beranda', 'Beranda'],
  ['daftar', 'Daftar'],
  ['status', 'Cek status'],
];

export default function App() {
  const [layar, setLayar] = useState<Layar>('beranda');
  const [noBaru, setNoBaru] = useState('');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: WARNA.latar }}>
      <StatusBar style="dark" />
      <View style={{ backgroundColor: WARNA.putih, borderBottomWidth: 1, borderBottomColor: WARNA.garis }}>
        <View style={{ maxWidth: 960, width: '100%', alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 12, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <Pressable accessibilityRole="link" onPress={() => setLayar('beranda')}>
            <Text style={{ fontWeight: '700', fontSize: 16, color: WARNA.teks }}>PSB Alkhairaat Tanjung Selor</Text>
            <Text style={{ fontSize: 12, color: WARNA.teksLembut }}>Penerimaan Santri Baru TA 2027–2028</Text>
          </Pressable>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {MENU.map(([k, l]) => (
              <Pressable key={k} accessibilityRole="link" onPress={() => setLayar(k)} style={{ paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, backgroundColor: layar === k ? WARNA.hijauMuda : 'transparent' }}>
                <Text style={{ color: WARNA.hijau, fontWeight: '600' }}>{l}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingVertical: 24 }}>
        <View style={{ maxWidth: 960, width: '100%', alignSelf: 'center', paddingHorizontal: 20 }}>
          {layar === 'beranda' && <Beranda buka={setLayar} />}
          {layar === 'daftar' && <Daftar selesai={(no) => { setNoBaru(no); setLayar('berhasil'); }} />}
          {layar === 'status' && <Status noAwal={noBaru} />}
          {layar === 'bendahara' && <Bendahara />}
          {layar === 'berhasil' && (
            <Kartu style={{ gap: 12 }}>
              <Judul>Pendaftaran terkirim</Judul>
              <Teks>Nomor pendaftaran ananda:</Teks>
              <Text style={{ fontSize: 30, fontWeight: '700', color: WARNA.hijau }}>{noBaru}</Text>
              <Teks lembut>Simpan nomor ini. Pakai nomor ini dan nomor HP wali untuk cek status dan daftar ulang.</Teks>
              <View style={{ flexDirection: 'row' }}>
                <Tombol label="Cek status" onPress={() => setLayar('status')} />
              </View>
            </Kartu>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
