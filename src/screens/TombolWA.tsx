import { FontAwesome6 } from '@expo/vector-icons';
import React from 'react';
import { Linking, Pressable, Text, View } from 'react-native';
import { WA_ADMIN, WARNA } from '../config';

// Tombol WhatsApp admin tiap jenjang. Klik langsung membuka obrolan WhatsApp dengan pesan pembuka.
export function tautanWA(nomor: string, jenjang: string) {
  const no = nomor.replace(/[^0-9]/g, '').replace(/^0/, '62');
  const pesan = `Assalamu'alaikum, saya ingin bertanya tentang pendaftaran santri baru ${jenjang}.`;
  return `https://wa.me/${no}?text=${encodeURIComponent(pesan)}`;
}

export default function TombolWA({ tengah }: { tengah?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: tengah ? 'center' : 'flex-start' }}>
      {WA_ADMIN.map((a) => (
        <Pressable
          key={a.jenjang}
          accessibilityRole="link"
          accessibilityLabel={`WhatsApp admin ${a.jenjang} ${a.nomor}`}
          onPress={() => Linking.openURL(tautanWA(a.nomor, a.jenjang))}
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14,
            borderRadius: 12, backgroundColor: pressed ? '#1DA851' : '#25D366',
          })}
        >
          <FontAwesome6 name="whatsapp" size={24} color={WARNA.putih} />
          <View>
            <Text style={{ color: WARNA.putih, fontWeight: '800', fontSize: 14 }}>Admin {a.jenjang}</Text>
            <Text style={{ color: WARNA.putih, fontSize: 12 }}>{a.nomor}</Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
