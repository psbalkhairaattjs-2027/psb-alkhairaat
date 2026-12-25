import React from 'react';
import { FontAwesome6 } from '@expo/vector-icons';
import { Image, ImageBackground, ImageSourcePropType, Linking, Pressable, Text, useWindowDimensions, View } from 'react-native';
import { TAHUN_AJARAN, TANYA_JAWAB, WARNA, YANG_DIDAPAT } from '../config';
import TombolWA from './TombolWA';
import {
  ALAMAT, EKSTRAKURIKULER, FASILITAS, JENJANG_INFO, KEUNGGULAN, MEDSOS, MISI, PRESTASI, PROFIL, PROGRAM_UNGGULAN, SYARAT, VISI,
} from '../info';
import { Kartu, Teks, Tombol } from '../ui';
import type { Layar } from '../../App';
import BiayaJenjang from './BiayaJenjang';

const FOTO = {
  sampul: require('../../assets/brosur/santri-depan-sekolah.jpg'),
  logo: require('../../assets/brosur/logo.png'),
  santriPrestasi: require('../../assets/brosur/santri-prestasi.png'),
  ustadz1: require('../../assets/brosur/ustadz-1.png'),
  ustadz2: require('../../assets/brosur/ustadz-2.png'),
};

// Foto kegiatan dari brosur, dengan keterangan yang terlihat jelas di fotonya.
const KEGIATAN: [ImageSourcePropType, string][] = [
  [require('../../assets/brosur/pengajian-masjid.jpg'), 'Pengajian di masjid'],
  [require('../../assets/brosur/belajar-kelas.jpg'), 'Belajar di kelas'],
  [require('../../assets/brosur/mengaji.jpg'), 'Mengaji bersama'],
  [require('../../assets/brosur/upacara.jpg'), 'Upacara bendera'],
  [require('../../assets/brosur/panahan.jpg'), 'Latihan panahan'],
  [require('../../assets/brosur/tasyakuran-kelulusan.jpg'), 'Tasyakuran kelulusan'],
];

// Foto fasilitas dari brosur (tanpa keterangan, sesuai permintaan Ustadz).
const FOTO_FASILITAS: [ImageSourcePropType, string][] = [
  [require('../../assets/brosur/masjid.jpg'), ''],
  [require('../../assets/brosur/gedung-1.jpg'), ''],
  [require('../../assets/brosur/gedung-3.jpg'), ''],
  [require('../../assets/brosur/kamar-asrama.jpg'), ''],
  [require('../../assets/brosur/gedung-2.jpg'), ''],
  [require('../../assets/brosur/gedung-5.jpg'), ''],
  [require('../../assets/brosur/gedung-4.jpg'), ''],
  [require('../../assets/brosur/gedung-6.jpg'), ''],
];

// Nomor WA dianggap siap jika berisi angka (bukan teks pengganti).

function useKolom(lebarMin: number) {
  const { width } = useWindowDimensions();
  const isi = Math.min(width, 960) - 40;
  return Math.max(1, Math.floor((isi + 12) / (lebarMin + 12)));
}

function Kepala({ kecil, judul, lead }: { kecil: string; judul: string; lead?: string }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ color: WARNA.hijau, fontWeight: '700', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>{kecil}</Text>
      <Text accessibilityRole="header" style={{ fontSize: 26, fontWeight: '800', color: WARNA.teks, lineHeight: 32 }}>{judul}</Text>
      {lead ? <Teks lembut style={{ marginTop: 6 }}>{lead}</Teks> : null}
    </View>
  );
}

function Bagian({ children, latar, tanpaBawah }: { children: React.ReactNode; latar?: string; tanpaBawah?: boolean }) {
  return (
    <View style={{ marginBottom: 40, ...(latar ? { backgroundColor: latar, borderRadius: 24, padding: 22, overflow: 'hidden' } : null), ...(tanpaBawah ? { paddingBottom: 0 } : null) }}>
      {children}
    </View>
  );
}

function Grid({ kolom, children }: { kolom: number; children: React.ReactNode[] }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 }}>
      {children.map((c, i) => (
        <View key={i} style={{ width: `${100 / kolom}%`, padding: 6 }}>{c}</View>
      ))}
    </View>
  );
}

function Foto({ src, ket, rasio = 4 / 3 }: { src: ImageSourcePropType; ket?: string; rasio?: number }) {
  return (
    <View style={{ borderRadius: 16, overflow: 'hidden', backgroundColor: WARNA.hijauMuda, width: '100%', aspectRatio: rasio }}>
      <Image source={src} accessibilityLabel={ket || 'Foto lingkungan pondok'} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} resizeMode="cover" />
      {ket ? (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: 'rgba(16,48,44,0.72)' }}>
          <Text style={{ color: WARNA.putih, fontWeight: '700', fontSize: 13 }}>{ket}</Text>
        </View>
      ) : null}
    </View>
  );
}

// Potongan foto orang dari brosur (latar transparan), berdiri di tepi bawah kotak.
const RASIO_USTADZ1 = 232 / 434;
const RASIO_USTADZ2 = 191 / 420;
const RASIO_SANTRI = 586 / 476;

function Sosok({ src, rasio, label, style }: { src: ImageSourcePropType; rasio: number; label: string; style?: object }) {
  return (
    <View style={[{ width: '100%', aspectRatio: rasio }, style]}>
      <Image source={src} accessibilityLabel={label} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} resizeMode="contain" />
    </View>
  );
}

// Lengkung hijau samar di belakang foto, seperti di brosur. Tidak keluar dari kotak.
function Kubah() {
  return (
    <>
      <View style={{ position: 'absolute', bottom: 0, alignSelf: 'center', width: '96%', height: '62%', borderTopLeftRadius: 999, borderTopRightRadius: 999, backgroundColor: 'rgba(143,209,174,0.13)' }} />
      <View style={{ position: 'absolute', bottom: 0, alignSelf: 'center', width: '70%', height: '44%', borderTopLeftRadius: 999, borderTopRightRadius: 999, backgroundColor: 'rgba(143,209,174,0.13)' }} />
    </>
  );
}

function Label({ teks, terang }: { teks: string; terang?: boolean }) {
  return (
    <View style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, backgroundColor: terang ? 'rgba(255,255,255,0.14)' : WARNA.hijauMuda, borderWidth: terang ? 1 : 0, borderColor: 'rgba(255,255,255,0.35)' }}>
      <Text style={{ color: terang ? WARNA.putih : WARNA.hijau, fontWeight: '700', fontSize: 13 }}>{teks}</Text>
    </View>
  );
}

function Segera({ teks }: { teks: string }) {
  return (
    <Kartu style={{ borderStyle: 'dashed' }}>
      <Teks lembut>{teks}</Teks>
    </Kartu>
  );
}

export default function Info({ buka }: { buka: (l: Layar) => void }) {
  const lebar = useWindowDimensions().width;
  const lebarLayar = lebar >= 720;
  const lebarBesar = lebar >= 1000;
  const kolomFoto = useKolom(260);
  const kolomKartu = useKolom(280);

  return (
    <View>
      {/* Sampul */}
      <View style={{ borderRadius: 24, overflow: 'hidden', marginBottom: 40 }}>
        <ImageBackground source={FOTO.sampul} resizeMode="cover" style={{ width: '100%' }}>
          <View style={{ backgroundColor: 'rgba(16,48,44,0.78)', padding: lebarLayar ? 40 : 24, gap: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Image source={FOTO.logo} accessibilityLabel="Logo Alkhairaat" style={{ width: 64, height: 61 }} resizeMode="contain" />
              <View style={{ flex: 1 }}>
                <Text style={{ color: WARNA.mint, fontSize: 20, fontWeight: '700', textAlign: 'left' }}>معهد الخيرات الإسلامي</Text>
                <Text style={{ color: '#CFE7DA', fontSize: 13 }}>Penerimaan Santri Baru Tahun Ajaran {TAHUN_AJARAN}</Text>
              </View>
            </View>
            <Text accessibilityRole="header" style={{ color: WARNA.putih, fontSize: lebarLayar ? 38 : 28, fontWeight: '800', lineHeight: lebarLayar ? 46 : 35 }}>
              Pondok Pesantren Alkhairaat Tanjung Selor
            </Text>
            <Text style={{ color: '#E4F1EA', fontSize: 16, lineHeight: 25, maxWidth: 620 }}>{PROFIL}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              <Label teks="SMP putra dan putri" terang />
              <Label teks="MA putra" terang />
              <Label teks="Wajib mukim di asrama" terang />
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 6 }}>
              <Tombol label="Daftar sekarang" jenis="emas" onPress={() => buka('daftar')} />
              <Tombol label="Cek status" jenis="garisTerang" onPress={() => buka('status')} />
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* Visi dan misi */}
      <Bagian>
        <Kepala kecil="Visi dan misi" judul="Mencetak generasi pemimpin yang berakhlak mulia" />
        <View style={{ backgroundColor: WARNA.hijau, borderRadius: 20, padding: 22, marginBottom: 14 }}>
          <Text style={{ color: WARNA.mint, fontWeight: '700', marginBottom: 6 }}>Visi</Text>
          <Text style={{ color: WARNA.putih, fontSize: 17, lineHeight: 27, fontWeight: '600' }}>{VISI}</Text>
        </View>
        <Grid kolom={Math.min(kolomKartu, 2)}>
          {MISI.map((m, i) => (
            <Kartu key={m} style={{ flexDirection: 'row', gap: 12, height: '100%' }}>
              <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: WARNA.hijauMuda, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: WARNA.hijau, fontWeight: '800' }}>{i + 1}</Text>
              </View>
              <Teks style={{ flex: 1 }}>{m}</Teks>
            </Kartu>
          ))}
        </Grid>
      </Bagian>

      {/* Keunggulan */}
      <Bagian latar={WARNA.hijauMuda}>
        <Kepala kecil="Keunggulan" judul="Kenapa memilih Alkhairaat?" />
        <Grid kolom={Math.min(kolomKartu, 3)}>
          {KEUNGGULAN.map((k) => (
            <View key={k} style={{ backgroundColor: WARNA.putih, borderRadius: 16, padding: 16, height: '100%', borderTopWidth: 4, borderTopColor: WARNA.mint }}>
              <Text style={{ fontWeight: '700', fontSize: 15, color: WARNA.teks, lineHeight: 22 }}>{k}</Text>
            </View>
          ))}
        </Grid>
      </Bagian>

      {/* Kegiatan */}
      <Bagian>
        <Kepala kecil="Kehidupan santri" judul="Kegiatan sehari-hari" lead="Ibadah, belajar, dan pengembangan bakat dalam satu lingkungan pesantren." />
        <Grid kolom={kolomFoto}>
          {KEGIATAN.map(([src, ket]) => <Foto key={ket} src={src} ket={ket} />)}
        </Grid>
      </Bagian>

      {/* Jenjang dan program */}
      <Bagian>
        <Kepala kecil="Jenjang dan program" judul="Pilihan jenjang" />
        <Grid kolom={Math.min(kolomKartu, 3)}>
          {JENJANG_INFO.map(([j, k]) => (
            <View key={j} style={{ backgroundColor: WARNA.hijau, borderRadius: 18, padding: 20, height: '100%' }}>
              <Text style={{ fontWeight: '800', fontSize: 22, color: WARNA.putih }}>{j}</Text>
              <Text style={{ color: '#CFE7DA', marginTop: 4, lineHeight: 21 }}>{k}</Text>
            </View>
          ))}
        </Grid>
        <View style={{ flexDirection: lebarLayar ? 'row' : 'column', gap: 12, marginTop: 12 }}>
          <Kartu style={{ flex: 1 }}>
            <Text style={{ fontWeight: '800', fontSize: 17, color: WARNA.teks, marginBottom: 10 }}>Program unggulan</Text>
            {PROGRAM_UNGGULAN.map((p) => (
              <View key={p} style={{ flexDirection: 'row', gap: 10, paddingVertical: 6 }}>
                <Text style={{ color: WARNA.hijau, fontWeight: '800' }}>✓</Text>
                <Teks style={{ flex: 1 }}>{p}</Teks>
              </View>
            ))}
          </Kartu>
          <Kartu style={{ flex: 1 }}>
            <Text style={{ fontWeight: '800', fontSize: 17, color: WARNA.teks, marginBottom: 10 }}>Ekstrakurikuler</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {EKSTRAKURIKULER.map((e) => <Label key={e} teks={e} />)}
            </View>
          </Kartu>
        </View>
      </Bagian>

      {/* Fasilitas */}
      <Bagian>
        <Kepala kecil="Fasilitas" judul="Lingkungan pondok" />
        <Grid kolom={Math.max(2, kolomFoto)}>
          {FOTO_FASILITAS.map(([src, ket], i) => <Foto key={i} src={src} ket={ket} />)}
        </Grid>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          {FASILITAS.map((f) => <Label key={f} teks={f} />)}
        </View>
      </Bagian>

      {/* Prestasi */}
      <Bagian latar={WARNA.hijau} tanpaBawah>
        <View style={{ flexDirection: lebarLayar ? 'row' : 'column', gap: lebarLayar ? 24 : 8 }}>
          <View style={{ flex: 1, paddingBottom: 22 }}>
            <Text style={{ color: WARNA.mint, fontWeight: '700', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>Prestasi</Text>
            <Text accessibilityRole="header" style={{ fontSize: 26, fontWeight: '800', color: WARNA.putih, lineHeight: 32, marginBottom: 14 }}>Santri berprestasi</Text>
            {PRESTASI.map((p) => (
              <View key={p} style={{ flexDirection: 'row', gap: 10, paddingVertical: 6, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.12)' }}>
                <Text style={{ color: WARNA.kuning, fontWeight: '800' }}>★</Text>
                <Text style={{ flex: 1, color: '#E4F1EA', lineHeight: 22 }}>{p}</Text>
              </View>
            ))}
          </View>
          <View style={{ width: lebarLayar ? 430 : '100%', justifyContent: 'flex-end', paddingTop: lebarLayar ? 40 : 0 }}>
            <Kubah />
            <Sosok src={FOTO.santriPrestasi} rasio={RASIO_SANTRI} label="Santri berprestasi memegang piagam penghargaan" />
          </View>
        </View>
      </Bagian>

      {/* Biaya */}
      <Bagian>
        <Kepala kecil="Biaya" judul="Rincian biaya per jenjang" />
        <BiayaJenjang />
        <Text style={{ fontWeight: '800', fontSize: 18, color: WARNA.teks, marginBottom: 10 }}>Yang didapat santri</Text>
        {YANG_DIDAPAT.length === 0
          ? <Segera teks="Daftar perlengkapan yang didapat santri segera diumumkan panitia." />
          : (
            <Kartu>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {YANG_DIDAPAT.map((y) => <Label key={y} teks={y} />)}
              </View>
            </Kartu>
          )}
      </Bagian>

      {/* Syarat dan cara bayar */}
      <Bagian>
        <Kepala kecil="Pendaftaran" judul="Syarat dan cara bayar" />
        <View style={{ flexDirection: lebarLayar ? 'row' : 'column', gap: 12 }}>
          <Kartu style={{ flex: 1 }}>
            <Text style={{ fontWeight: '800', fontSize: 17, color: WARNA.teks, marginBottom: 4 }}>Berkas yang diunggah</Text>
            <Teks lembut style={{ marginBottom: 8 }}>Difoto atau dipindai, lalu diunggah saat daftar online. Tidak perlu fotokopi.</Teks>
            {SYARAT.map(([b, wajib]) => (
              <View key={b} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8, paddingVertical: 9, borderTopWidth: 1, borderTopColor: WARNA.garis }}>
                <Teks style={{ flex: 1 }}>{b}</Teks>
                <Text style={{ fontWeight: '700', fontSize: 13, color: wajib ? WARNA.bahaya : WARNA.teksLembut }}>{wajib ? 'Wajib' : 'Jika ada'}</Text>
              </View>
            ))}
            <Teks lembut style={{ marginTop: 8 }}>Materai 10.000 dibawa saat menandatangani surat pernyataan, sehari sebelum hari masuk.</Teks>
          </Kartu>
          <Kartu style={{ flex: 1 }}>
            <Text style={{ fontWeight: '800', fontSize: 17, color: WARNA.teks, marginBottom: 4 }}>Bayar bisa dicicil 3 kali</Text>
            <Teks lembut style={{ marginBottom: 4 }}>Wajib transfer ke rekening jenjang masing-masing. Panitia tidak menerima uang tunai.</Teks>
            {[
              ['Setelah daftar', 'DP minimal 50%. Jika tidak mampu, boleh kurang.'],
              ['Daftar ulang', 'Cicilan kedua, dua minggu sebelum masuk.'],
              ['Hari masuk', 'Wajib lunas.'],
            ].map(([a, b], i) => (
              <View key={a} style={{ backgroundColor: WARNA.latar, borderRadius: 12, padding: 12, marginTop: 8, flexDirection: 'row', gap: 12 }}>
                <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: WARNA.hijau, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: WARNA.putih, fontWeight: '800', fontSize: 13 }}>{i + 1}</Text>
                </View>
                <Teks style={{ flex: 1 }}><Text style={{ fontWeight: '700' }}>{a}: </Text>{b}</Teks>
              </View>
            ))}
            <Teks lembut style={{ marginTop: 10 }}>
              Ingin bayar tunai? Petugas membantu mengisi slip setoran Bank BPD. Bukti transfer atau setoran dikirim lewat menu Cek status.
            </Teks>
          </Kartu>
        </View>
      </Bagian>

      {/* Tanya-jawab */}
      <Bagian>
        <Kepala kecil="Tanya-jawab" judul="Pertanyaan yang sering ditanyakan" />
        {TANYA_JAWAB.length === 0
          ? <Segera teks="Jawaban seputar jadwal menjenguk, membawa HP, dan jadwal pulang santri segera diumumkan panitia." />
          : (
            <View style={{ gap: 10 }}>
              {TANYA_JAWAB.map(([q, a]) => (
                <Kartu key={q} style={{ padding: 16 }}>
                  <Text style={{ fontWeight: '700', color: WARNA.teks, fontSize: 15, marginBottom: 4 }}>{q}</Text>
                  <Teks lembut>{a}</Teks>
                </Kartu>
              ))}
            </View>
          )}
      </Bagian>

      {/* Ajakan daftar dan kontak: isi di tengah, dua ustadz di kiri dan kanan (di HP: di bawah) */}
      <View style={{ backgroundColor: WARNA.hijauTua, borderRadius: 24, overflow: 'hidden', flexDirection: lebarBesar ? 'row' : 'column' }}>
        {lebarBesar && (
          <View style={{ width: 210, justifyContent: 'flex-end', paddingTop: 40 }}>
            <Kubah />
            <Sosok src={FOTO.ustadz1} rasio={RASIO_USTADZ1} label="Panitia PSB" />
          </View>
        )}
        <View style={{ flex: 1, paddingHorizontal: lebarLayar ? 28 : 20, paddingVertical: lebarLayar ? 36 : 28, gap: 14, alignItems: 'center' }}>
          <Image source={FOTO.logo} accessibilityLabel="Logo Alkhairaat" style={{ width: 56, height: 54 }} resizeMode="contain" />
          <Text style={{ color: WARNA.putih, fontWeight: '800', fontSize: 26, lineHeight: 33, textAlign: 'center' }}>Sudah mantap? Daftarkan ananda sekarang.</Text>
          <Text style={{ color: '#CFE7DA', lineHeight: 23, textAlign: 'center' }}>Pendaftaran online dari HP. Siapkan foto KK, akte kelahiran, dan pas foto.</Text>
          <Tombol label="Daftar sekarang" jenis="emas" onPress={() => buka('daftar')} />
          <View style={{ height: 1, alignSelf: 'stretch', backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 4 }} />
          <Text style={{ color: '#CFE7DA', textAlign: 'center' }}>Ada pertanyaan? Hubungi admin pendaftaran sesuai jenjang:</Text>
          <TombolWA tengah />
          <View style={{ height: 1, alignSelf: 'stretch', backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 4 }} />
          <Text style={{ color: '#CFE7DA', textAlign: 'center' }}>Ikuti kegiatan santri di media sosial kami:</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              {MEDSOS.map((m) => (
                <Pressable
                  key={m.nama}
                  accessibilityRole="link"
                  accessibilityLabel={`Buka ${m.nama} ${m.akun}`}
                  onPress={() => Linking.openURL(m.url)}
                  style={({ pressed }) => ({
                    flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14,
                    borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
                    backgroundColor: pressed ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)',
                  })}
                >
                  <FontAwesome6 name={m.ikon} size={22} color={WARNA.putih} />
                  <View>
                    <Text style={{ color: WARNA.putih, fontWeight: '700', fontSize: 14 }}>{m.nama}</Text>
                    <Text style={{ color: '#CFE7DA', fontSize: 12 }}>{m.akun}</Text>
                  </View>
                </Pressable>
              ))}
          </View>
          <Text style={{ color: WARNA.putih, fontWeight: '700', textAlign: 'center', marginTop: 4 }}>{ALAMAT}</Text>
        </View>
        {lebarBesar ? (
          <View style={{ width: 179, justifyContent: 'flex-end', paddingTop: 40 }}>
            <Kubah />
            <Sosok src={FOTO.ustadz2} rasio={RASIO_USTADZ2} label="Panitia PSB" />
          </View>
        ) : (
          <View style={{ alignItems: 'center', paddingTop: 8 }}>
            <Kubah />
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', width: '78%', maxWidth: 320 }}>
              <View style={{ flex: RASIO_USTADZ1 }}><Sosok src={FOTO.ustadz1} rasio={RASIO_USTADZ1} label="Panitia PSB" /></View>
              <View style={{ flex: RASIO_USTADZ2 }}><Sosok src={FOTO.ustadz2} rasio={RASIO_USTADZ2} label="Panitia PSB" /></View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}
