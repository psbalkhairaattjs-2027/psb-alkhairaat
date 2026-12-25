import React, { useEffect, useRef, useState } from 'react';
import { Image, Platform, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WARNA } from './src/config';
import { Judul, Kartu, Teks, Tombol } from './src/ui';
import Beranda from './src/screens/Beranda';
import Daftar from './src/screens/Daftar';
import Status from './src/screens/Status';
import Admin from './src/screens/Admin';
import Bendahara from './src/screens/Bendahara';
import Info from './src/screens/Info';

export type Layar = 'beranda' | 'info' | 'daftar' | 'status' | 'bendahara' | 'admin' | 'berhasil';

const MENU: [Layar, string][] = [
  ['beranda', 'Beranda'],
  ['info', 'Tentang Kami'],
  ['daftar', 'Daftar'],
  ['status', 'Cek status'],
];

export default function App() {
  const [layar, setLayar] = useState<Layar>('beranda');
  const [noBaru, setNoBaru] = useState('');
  const [hpBaru, setHpBaru] = useState('');
  const [tersalin, setTersalin] = useState(false);
  const gulir = useRef<React.ComponentRef<typeof ScrollView>>(null);

  // Pindah layar selalu mulai dari atas.
  useEffect(() => { gulir.current?.scrollTo({ y: 0, animated: false }); }, [layar]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: WARNA.latar }}>
      <StatusBar style="dark" />
      <View style={{ backgroundColor: WARNA.putih, borderBottomWidth: 1, borderBottomColor: WARNA.garis }}>
        <View style={{ maxWidth: 960, width: '100%', alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 12, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <Pressable accessibilityRole="link" onPress={() => setLayar('beranda')} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Image source={require('./assets/brosur/logo.png')} accessibilityLabel="Logo Alkhairaat" style={{ width: 38, height: 36 }} resizeMode="contain" />
            <View>
              <Text style={{ fontWeight: '700', fontSize: 16, color: WARNA.teks }}>PSB Alkhairaat Tanjung Selor</Text>
              <Text style={{ fontSize: 12, color: WARNA.teksLembut }}>Penerimaan Santri Baru Tahun Ajaran 2027–2028</Text>
            </View>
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

      <ScrollView ref={gulir} contentContainerStyle={{ paddingVertical: 24 }}>
        <View style={{ maxWidth: 960, width: '100%', alignSelf: 'center', paddingHorizontal: 20 }}>
          {layar === 'beranda' && <Beranda buka={setLayar} />}
          {layar === 'info' && <Info buka={setLayar} />}
          {layar === 'daftar' && <Daftar keAtas={() => gulir.current?.scrollTo({ y: 0, animated: false })} selesai={(no, hp) => { setNoBaru(no); setHpBaru(hp); setTersalin(false); setLayar('berhasil'); }} />}
          {layar === 'status' && <Status noAwal={noBaru} hpAwal={hpBaru} />}
          {layar === 'bendahara' && <Bendahara />}
          {layar === 'admin' && <Admin />}
          {layar === 'berhasil' && (
            <Kartu style={{ gap: 12 }}>
              <Judul>Pendaftaran terkirim</Judul>
              <Teks>Nomor pendaftaran ananda:</Teks>
              <Text style={{ fontSize: 30, fontWeight: '700', color: WARNA.hijau }}>{noBaru}</Text>
              <Teks lembut>Simpan nomor ini, misalnya dengan menyalin lalu mengirimkannya ke WhatsApp sendiri. Nomor ini dipakai bersama nomor HP wali untuk cek status dan mengirim bukti bayar. Jika lupa, cukup cari dengan nomor HP wali di menu Cek status.</Teks>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {Platform.OS === 'web' && (
                  <Tombol label={tersalin ? 'Nomor tersalin' : 'Salin nomor'} jenis="garis" onPress={async () => {
                    try { await navigator.clipboard.writeText(noBaru); setTersalin(true); } catch { setTersalin(false); }
                  }} />
                )}
                <Tombol label="Cek status dan kirim bukti bayar" onPress={() => setLayar('status')} />
              </View>
            </Kartu>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
