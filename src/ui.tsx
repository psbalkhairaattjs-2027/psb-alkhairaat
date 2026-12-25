import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import { WARNA } from './config';

export function Kartu({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.kartu, style]}>{children}</View>;
}

export function Judul({ children }: { children: React.ReactNode }) {
  return <Text style={s.judul} accessibilityRole="header">{children}</Text>;
}

export function Teks({ children, lembut, style }: { children: React.ReactNode; lembut?: boolean; style?: any }) {
  return <Text style={[s.teks, lembut && { color: WARNA.teksLembut }, style]}>{children}</Text>;
}

export function Tombol({
  label, onPress, jenis = 'utama', memuat, kecil,
}: { label: string; onPress: () => void; jenis?: 'utama' | 'emas' | 'garis' | 'garisTerang'; memuat?: boolean; kecil?: boolean }) {
  const latar = jenis === 'utama' ? WARNA.hijau : jenis === 'emas' ? WARNA.emas : 'transparent';
  const warnaTeks = jenis === 'utama' || jenis === 'garisTerang' ? WARNA.putih : jenis === 'emas' ? WARNA.emasTeks : WARNA.hijau;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={memuat ? undefined : onPress}
      style={({ pressed }) => [
        s.tombol,
        kecil && s.tombolKecil,
        { backgroundColor: latar, opacity: pressed ? 0.85 : 1 },
        (jenis === 'garis' || jenis === 'garisTerang') && { borderWidth: 1.5, borderColor: '#9FC3AE' },
      ]}
    >
      {memuat ? <ActivityIndicator color={warnaTeks} /> : <Text style={[s.tombolTeks, kecil && { fontSize: 14 }, { color: warnaTeks }]}>{label}</Text>}
    </Pressable>
  );
}

export function Isian({
  label, value, onChangeText, placeholder, wajib, banyakBaris, keyboardType,
}: {
  label: string; value: string; onChangeText: (t: string) => void; placeholder?: string;
  wajib?: boolean; banyakBaris?: boolean; keyboardType?: 'default' | 'phone-pad' | 'numeric';
}) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={s.label}>{label}{wajib ? ' *' : ''}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8A958F"
        multiline={banyakBaris}
        keyboardType={keyboardType}
        style={[s.input, banyakBaris && { height: 84, paddingTop: 10, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

// Angka -> kata, untuk membantu wali memastikan nominal yang diketik benar.
export function terbilang(n: number): string {
  const satuan = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  const t = (x: number): string => {
    if (x < 12) return satuan[x];
    if (x < 20) return t(x - 10) + ' belas';
    if (x < 100) return t(Math.floor(x / 10)) + ' puluh' + (x % 10 ? ' ' + t(x % 10) : '');
    if (x < 200) return 'seratus' + (x - 100 ? ' ' + t(x - 100) : '');
    if (x < 1000) return t(Math.floor(x / 100)) + ' ratus' + (x % 100 ? ' ' + t(x % 100) : '');
    if (x < 2000) return 'seribu' + (x - 1000 ? ' ' + t(x - 1000) : '');
    if (x < 1e6) return t(Math.floor(x / 1000)) + ' ribu' + (x % 1000 ? ' ' + t(x % 1000) : '');
    if (x < 1e9) return t(Math.floor(x / 1e6)) + ' juta' + (x % 1e6 ? ' ' + t(x % 1e6) : '');
    return t(Math.floor(x / 1e9)) + ' miliar' + (x % 1e9 ? ' ' + t(x % 1e9) : '');
  };
  return n > 0 ? t(n) : '';
}

// Isian nominal rupiah: ditampilkan bertitik (3.750.000), disimpan sebagai angka saja ("3750000").
export function IsianRupiah({ label, value, onChangeText }: { label: string; value: string; onChangeText: (angka: string) => void }) {
  const angka = value.replace(/[^0-9]/g, '').replace(/^0+/, '');
  const tampil = angka ? Number(angka).toLocaleString('id-ID') : '';
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={s.label}>{label}</Text>
      <View style={[s.input, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 0 }]}>
        <Text style={{ paddingHorizontal: 12, fontWeight: '700', color: WARNA.teksLembut }}>Rp</Text>
        <TextInput
          accessibilityLabel={label}
          value={tampil}
          onChangeText={(t) => onChangeText(t.replace(/[^0-9]/g, '').slice(0, 11))}
          placeholder="0"
          placeholderTextColor="#8A958F"
          keyboardType="numeric"
          style={{ flex: 1, height: '100%', fontSize: 17, fontWeight: '700', color: WARNA.teks, paddingRight: 12 }}
        />
      </View>
      {!!angka && <Text style={{ marginTop: 6, fontSize: 13, color: WARNA.teksLembut, fontStyle: 'italic' }}>{terbilang(Number(angka))} rupiah</Text>}
    </View>
  );
}

export function Pilihan<T extends string>({
  label, pilihan, nilai, onPilih,
}: { label: string; pilihan: readonly T[]; nilai: T | ''; onPilih: (v: T) => void }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={s.label}>{label} *</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {pilihan.map((p) => {
          const aktif = p === nilai;
          return (
            <Pressable
              key={p}
              accessibilityRole="radio"
              accessibilityState={{ selected: aktif }}
              onPress={() => onPilih(p)}
              style={[s.chip, aktif && { backgroundColor: WARNA.hijau, borderColor: WARNA.hijau }]}
            >
              <Text style={{ color: aktif ? WARNA.putih : WARNA.teks, fontWeight: '600' }}>{p}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function Lencana({ status }: { status: string }) {
  const warna =
    status === 'Sudah dicek' || status === 'Lengkap' || status === 'Lunas' || status === 'Sesuai'
      ? WARNA.sukses
      : status === 'Perlu dicek'
      ? WARNA.peringatan
      : status === 'Kurang' || status === 'Perlu diganti' || status === 'Tidak cocok' || status === 'Belum diunggah'
      ? WARNA.bahaya
      : WARNA.teksLembut;
  return <Text style={{ color: warna, fontWeight: '700' }}>{status || 'Belum'}</Text>;
}

export function Pesan({ teks, jenis = 'bahaya' }: { teks: string; jenis?: 'bahaya' | 'sukses' }) {
  if (!teks) return null;
  return (
    <Text accessibilityLiveRegion="polite" style={{ color: jenis === 'sukses' ? WARNA.sukses : WARNA.bahaya, marginVertical: 8, fontWeight: '600' }}>
      {teks}
    </Text>
  );
}

export const s = StyleSheet.create({
  kartu: { backgroundColor: WARNA.putih, borderWidth: 1, borderColor: WARNA.garis, borderRadius: 16, padding: 20 },
  judul: { fontSize: 24, fontWeight: '700', color: WARNA.teks, marginBottom: 8 },
  teks: { fontSize: 15, lineHeight: 23, color: WARNA.teks },
  label: { fontSize: 13, fontWeight: '600', color: WARNA.teks, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#C9D6CE', borderRadius: 10, height: 46, paddingHorizontal: 12, fontSize: 15, color: WARNA.teks, backgroundColor: WARNA.putih },
  tombol: { minHeight: 48, paddingHorizontal: 22, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  tombolKecil: { minHeight: 40, paddingHorizontal: 14, borderRadius: 10 },
  tombolTeks: { fontSize: 16, fontWeight: '700' },
  chip: { borderWidth: 1, borderColor: '#C9D6CE', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 11, backgroundColor: WARNA.putih },
});
