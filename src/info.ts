// Isi halaman Info PSB, diambil dari brosur PSB Tahun Ajaran 2027–2028.

export const PROFIL =
  'Pondok pesantren terpadu putra dan putri di Jl. Jelarai RT 01, Tanjung Selor, Bulungan, Kalimantan Utara. Menerima santri baru jenjang SMP (putra dan putri) dan MA (putra). Semua santri tinggal di asrama.';

export const VISI =
  'Mewujudkan Pondok Pesantren Putra/Putri Terpadu yang unggul dalam keilmuan Islam dan umum, berakhlak mulia, mandiri, serta mampu melahirkan generasi pemimpin yang berdaya saing dan berkhidmah kepada umat dan bangsa.';

export const MISI = [
  'Menanamkan akhlakul karimah melalui pembiasaan ibadah, adab keseharian, dan keteladanan guru serta pengasuh.',
  'Mengintegrasikan ilmu agama dan ilmu umum, sehingga santri memiliki wawasan keislaman yang kokoh dan kecakapan akademik yang memadai.',
  'Membentuk karakter kepemimpinan dan kemandirian santri melalui disiplin pesantren, organisasi santri, dan pelatihan keterampilan hidup.',
  'Mengembangkan potensi santri dalam bidang intelektual, spiritual, sosial, dan keterampilan vokasional.',
  'Menyiapkan santri yang berdaya saing dan siap menghadapi perkembangan zaman, teknologi, dan tantangan global tanpa kehilangan jati diri keislaman.',
  'Menumbuhkan semangat pengabdian dan dakwah, agar santri siap berkontribusi positif di tengah masyarakat.',
];

export const KEUNGGULAN = [
  'Pendidikan terpadu agama dan umum',
  'Pembiasaan ibadah dan akhlak mulia',
  'Kajian kitab kuning dan ilmu keislaman',
  'Pengembangan bahasa dan keterampilan berkomunikasi',
  'Pembentukan kemandirian dan jiwa kepemimpinan',
  'Pengembangan bakat, minat, dan prestasi',
];

export const JENJANG_INFO: [string, string][] = [
  ['SMP putra', 'Sekolah Menengah Pertama, asrama putra'],
  ['SMP putri', 'Sekolah Menengah Pertama, asrama putri'],
  ['MA', 'Madrasah Aliyah, asrama putra'],
];

export const PROGRAM_UNGGULAN = [
  'Tahfidz dan pembinaan karakter',
  'Program kemasyarakatan',
  'Tafaqquh fiddin',
  "Qira'atul kutub (membaca kitab)",
  'Bahasa Arab',
];

export const EKSTRAKURIKULER = [
  'Bahasa Arab dan Bahasa Inggris',
  'Muhadharah (latihan pidato)',
  'Teater',
  'Pencak silat',
  'Taekwondo',
  'Sepak bola',
  'Kaligrafi',
  'Pramuka',
  'Panahan',
];

export const FASILITAS = [
  'Masjid',
  'Asrama putra dan putri',
  'Gedung sekolah SMP dan MA',
  'Ruang makan',
  'Gedung aula',
  'Laboratorium IPA',
  'Perpustakaan',
  'Lapangan sepak bola',
  'Lapangan bulu tangkis',
  'Kantin',
  'Koperasi',
  'Laundry',
];

export const PRESTASI = [
  'Juara 1 Olimpiade Sains Nasional (OSN) IPA tingkat Provinsi Kalimantan Utara 2026',
  'Juara 3 OSN Matematika tingkat Provinsi Kalimantan Utara',
  'Harapan 2 OSN Matematika tingkat Provinsi Kalimantan Utara',
  'Juara 1 dan 2 Olimpiade Bahasa Arab (OBA) tingkat Provinsi Kalimantan Utara 2026',
  'Juara 1 dan 2 Olimpiade Bahasa Arab tingkat kabupaten',
  'Juara 1, 2, dan 3 kegiatan sekolah oleh Organisasi Wanita Islam Alkhairaat',
  'Juara 3 lomba Taekwondo tingkat SLTP 2026',
  'Peserta kejuaraan Panahan PORPROV 2026',
  'Peserta Liga Santri Nasional Provinsi Kalimantan Utara',
  "Peserta Musabaqah Tilawatil Qur'an (MTQ)",
];

// Berkas yang diunggah saat daftar online. true = wajib.
export const SYARAT: [string, boolean][] = [
  ['Kartu Keluarga (KK)', true],
  ['Akte kelahiran', true],
  ['Pas foto', true],
  ['KTP orang tua (ayah dan ibu)', true],
  ['Surat keterangan lulus (SKL)', true],
];

// Media sosial resmi pondok. ikon = nama ikon FontAwesome6 (merek).
export const MEDSOS: { nama: string; ikon: 'instagram' | 'facebook' | 'tiktok'; akun: string; url: string }[] = [
  { nama: 'Instagram', ikon: 'instagram', akun: '@pp.alkhairaat.tjs', url: 'https://www.instagram.com/pp.alkhairaat.tjs/' },
  { nama: 'Facebook', ikon: 'facebook', akun: 'Alkhairaat Tanjung Selor', url: 'https://www.facebook.com/alkhairaat.tanjungselor.7/' },
  { nama: 'TikTok', ikon: 'tiktok', akun: '@pp.alkhairaat.tjs', url: 'https://www.tiktok.com/@pp.alkhairaat.tjs' },
];

export const ALAMAT = 'Jl. Jelarai RT 01, Tanjung Selor, Bulungan, Kalimantan Utara';
