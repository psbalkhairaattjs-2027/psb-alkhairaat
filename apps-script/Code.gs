/**
 * Backend PSB Alkhairaat Tanjung Selor
 * Menyimpan data pendaftar ke Google Sheet dan berkas ke Google Drive
 * milik akun Google PSB. Dipasang sebagai Web App (Deploy > New deployment).
 */

var SPREADSHEET_ID = '1pHnk7S1dhUlPDbR1VPeiFbymk-4qvtmlqBFwyGUyp2o'; // Data PSB 2027-2028
var SHEET_NAME = 'Pendaftar';
var FOLDER_NAME = 'Berkas PSB 2027-2028';

// Urutan kolom Data santri dan Data wali sama dengan formulir SSMS,
// supaya baris bisa disalin langsung ke SSMS.
var KOLOM_SANTRI = [
  'Unit', 'AsalSekolah', 'NISN', 'Nama', 'NamaDepan', 'NamaBelakang', 'NamaPanggilan',
  'JenisKelamin', 'Foto', 'TempatLahir', 'TanggalLahir', 'TanggalMasuk',
  'TinggiBadan', 'BeratBadan', 'GolonganDarah', 'Hobi', 'PenyakitKelainan', 'Agama',
  'WargaNegara', 'AnakKe', 'SaudaraKandung', 'SaudaraTiri', 'SaudaraAngkat',
  'YatimPiatu', 'Bahasa', 'Email', 'NoTelpon', 'NoHp', 'Alamat',
  'Provinsi', 'Kota', 'Kecamatan', 'Kelurahan', 'Tinggal'
];
var KOLOM_WALI = [
  'NamaWali', 'TempatLahirWali', 'TanggalLahirWali', 'AgamaWali', 'WargaNegaraWali',
  'PendidikanWali', 'PekerjaanWali', 'PenghasilanWali', 'EmailWali', 'NoTelpWali',
  'HPWali', 'AlamatWali', 'ProvinsiWali', 'KotaWali', 'KecamatanWali', 'KelurahanWali'
];
var KOLOM_TAMBAHAN = ['NamaAyah', 'NamaIbu', 'Prestasi', 'MinatBakat'];

var KOLOM = ['NoDaftar', 'Waktu', 'Jenjang']
  .concat(KOLOM_SANTRI, KOLOM_WALI, KOLOM_TAMBAHAN, [
    'KK', 'Akte', 'KTPOrangTua', 'SKL', 'StatusBerkas',
    'DP_Nominal', 'DP_Bukti', 'DP_Status',
    'C2_Nominal', 'C2_Bukti', 'C2_Status',
    'Lunas_Status', 'L_Nominal', 'L_Bukti'
  ]);

// Isian yang diketik wali (selain berkas dan kolom yang diisi sistem/panitia).
var ISIAN_WALI = KOLOM_SANTRI.concat(KOLOM_WALI, KOLOM_TAMBAHAN).filter(function (k) {
  return ['Unit', 'JenisKelamin', 'Foto', 'TanggalMasuk', 'HPWali'].indexOf(k) < 0;
});

var TAHAP = {
  dp: { nominal: 'DP_Nominal', bukti: 'DP_Bukti', status: 'DP_Status', label: 'Bukti DP' },
  cicilan2: { nominal: 'C2_Nominal', bukti: 'C2_Bukti', status: 'C2_Status', label: 'Bukti cicilan 2' },
  lunas: { nominal: 'L_Nominal', bukti: 'L_Bukti', status: 'Lunas_Status', label: 'Bukti pelunasan' }
};

var KODE_JENJANG = { 'SMP putra': 'SMPA', 'SMP putri': 'SMPI', 'MA': 'MA' };

/** Jalankan sekali dari editor Apps Script untuk menyiapkan Sheet, folder, dan PIN. */
function setup() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sh = ss.getSheetByName(SHEET_NAME);
  if (sh && sh.getLastRow() > 1) {
    var lama = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].join('|');
    if (lama !== KOLOM.join('|')) {
      // Kolom berubah: tab lama disimpan dengan nama lain, tidak dihapus.
      sh.setName(SHEET_NAME + ' lama ' + Utilities.formatDate(new Date(), 'Asia/Makassar', 'yyyy-MM-dd HH.mm'));
      sh = null;
    }
  }
  if (!sh) sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME, 0);
  sh.getRange(1, 1, 1, KOLOM.length).setValues([KOLOM]).setFontWeight('bold');
  sh.setFrozenRows(1);
  folderUtama_();
  var p = PropertiesService.getScriptProperties();
  ['PIN_SMP_PUTRA', 'PIN_SMP_PUTRI', 'PIN_MA', 'PIN_KOORDINATOR'].forEach(function (k) {
    if (!p.getProperty(k)) p.setProperty(k, String(Math.floor(100000 + Math.random() * 900000)));
  });
  Logger.log(p.getProperties());
}

function doGet() {
  return json_({ ok: true, pesan: 'API PSB Alkhairaat aktif' });
}

function doPost(e) {
  try {
    var req = JSON.parse(e.postData.contents);
    var aksi = req.aksi;
    if (aksi === 'daftar') return json_(daftar_(req.data));
    if (aksi === 'status') return json_(status_(req.noDaftar, req.hp));
    if (aksi === 'unggahBukti') return json_(unggahBukti_(req));
    if (aksi === 'unggahCicilan2') { req.tahap = 'cicilan2'; return json_(unggahBukti_(req)); }
    if (aksi === 'masuk') return json_(masuk_(req.pin));
    if (aksi === 'daftarBendahara') return json_(daftarBendahara_(req.pin));
    if (aksi === 'tandai') return json_(tandai_(req));
    return json_({ ok: false, pesan: 'Aksi tidak dikenal' });
  } catch (err) {
    return json_({ ok: false, pesan: String(err) });
  }
}

/* ---------- Pendaftaran ---------- */

function daftar_(d) {
  if (!d || !d.isian || !d.isian.Nama || !d.hpWali || !KODE_JENJANG[d.jenjang]) {
    return { ok: false, pesan: 'Nama, jenjang, dan nomor HP wali wajib diisi.' };
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_();
    var no = nomorBaru_(sh, d.jenjang);
    var folder = folderSantri_(no, String(d.isian.Nama).trim());
    var link = function (f, label) { return f ? simpanFile_(folder, f, label) : ''; };
    var baris = {
      NoDaftar: no, Waktu: new Date(), Jenjang: d.jenjang,
      Unit: d.jenjang === 'MA' ? 'MA' : 'SMP',
      JenisKelamin: d.jenjang === 'SMP putri' ? 'Perempuan' : 'Laki-laki',
      HPWali: "'" + normalHP_(d.hpWali),
      Foto: link(d.berkas && d.berkas.foto, 'Foto'),
      KK: link(d.berkas && d.berkas.kk, 'KK'),
      Akte: link(d.berkas && d.berkas.akte, 'Akte'),
      KTPOrangTua: link(d.berkas && d.berkas.ktp, 'KTP orang tua'),
      SKL: link(d.berkas && d.berkas.skl, 'SKL'),
      StatusBerkas: 'Perlu dicek',
      DP_Nominal: d.dpNominal || '',
      DP_Bukti: link(d.buktiDP, 'Bukti DP'),
      DP_Status: d.buktiDP ? 'Perlu dicek' : 'Belum',
      C2_Nominal: '', C2_Bukti: '', C2_Status: 'Belum', Lunas_Status: 'Belum',
      L_Nominal: '', L_Bukti: ''
    };
    // Tanda ' di depan: angka seperti NISN dan nomor HP tetap utuh (nol di depan tidak hilang).
    ISIAN_WALI.forEach(function (k) {
      var v = d.isian && d.isian[k];
      baris[k] = v ? "'" + String(v).trim() : '';
    });
    sh.appendRow(KOLOM.map(function (k) { return baris[k] === undefined ? '' : baris[k]; }));
    return { ok: true, noDaftar: no };
  } finally {
    lock.releaseLock();
  }
}

function status_(noDaftar, hp) {
  if (!noDaftar) {
    if (normalHP_(hp).length < 9) return { ok: false, pesan: 'Isi nomor HP wali dengan benar.' };
    var daftar = semuaBaris_().filter(function (d) { return normalHP_(d.HPWali) === normalHP_(hp); })
      .map(function (d) { return { noDaftar: d.NoDaftar, nama: d.Nama, jenjang: d.Jenjang }; });
    if (!daftar.length) return { ok: false, pesan: 'Tidak ada pendaftar dengan nomor HP ini.' };
    return { ok: true, daftar: daftar };
  }
  var r = cariBaris_(noDaftar);
  if (!r || normalHP_(r.data.HPWali) !== normalHP_(hp)) {
    return { ok: false, pesan: 'Nomor pendaftaran atau nomor HP tidak cocok.' };
  }
  var d = r.data;
  return {
    ok: true,
    santri: { noDaftar: d.NoDaftar, nama: d.Nama, jenjang: d.Jenjang },
    status: {
      berkas: d.StatusBerkas, dp: d.DP_Status, cicilan2: d.C2_Status, lunas: d.Lunas_Status
    }
  };
}

function unggahBukti_(req) {
  var r = cariBaris_(req.noDaftar);
  if (!r || normalHP_(r.data.HPWali) !== normalHP_(req.hp)) {
    return { ok: false, pesan: 'Nomor pendaftaran atau nomor HP tidak cocok.' };
  }
  var t = TAHAP[req.tahap];
  if (!t) return { ok: false, pesan: 'Tahap pembayaran tidak dikenal.' };
  if (!req.bukti) return { ok: false, pesan: 'Bukti transfer belum dipilih.' };
  var folder = folderSantri_(r.data.NoDaftar, r.data.Nama);
  setSel_(r.row, t.bukti, simpanFile_(folder, req.bukti, t.label));
  setSel_(r.row, t.nominal, req.nominal || '');
  setSel_(r.row, t.status, 'Perlu dicek');
  return { ok: true };
}

/* ---------- Bendahara ---------- */

function peran_(pin) {
  var p = PropertiesService.getScriptProperties();
  if (!pin) return null;
  if (pin === p.getProperty('PIN_KOORDINATOR')) return { nama: 'Koordinator Bendahara', jenjang: null };
  if (pin === p.getProperty('PIN_SMP_PUTRA')) return { nama: 'Bendahara SMP putra', jenjang: 'SMP putra' };
  if (pin === p.getProperty('PIN_SMP_PUTRI')) return { nama: 'Bendahara SMP putri', jenjang: 'SMP putri' };
  if (pin === p.getProperty('PIN_MA')) return { nama: 'Bendahara MA', jenjang: 'MA' };
  return null;
}

function masuk_(pin) {
  var p = peran_(pin);
  return p ? { ok: true, peran: p } : { ok: false, pesan: 'PIN salah.' };
}

function daftarBendahara_(pin) {
  var p = peran_(pin);
  if (!p) return { ok: false, pesan: 'PIN salah.' };
  var sh = sheet_();
  var nilai = sh.getDataRange().getValues();
  var head = nilai[0];
  var hasil = [];
  for (var i = 1; i < nilai.length; i++) {
    var d = {};
    head.forEach(function (h, j) { d[h] = nilai[i][j]; });
    if (p.jenjang && d.Jenjang !== p.jenjang) continue;
    hasil.push({
      noDaftar: d.NoDaftar, nama: d.Nama, jenjang: d.Jenjang, hp: String(d.HPWali),
      namaWali: d.NamaWali || d.NamaAyah || d.NamaIbu,
      dp: { nominal: d.DP_Nominal, bukti: d.DP_Bukti, status: d.DP_Status },
      cicilan2: { nominal: d.C2_Nominal, bukti: d.C2_Bukti, status: d.C2_Status },
      lunas: { nominal: d.L_Nominal, bukti: d.L_Bukti, status: d.Lunas_Status }
    });
  }
  return { ok: true, peran: p, santri: hasil };
}

function tandai_(req) {
  var p = peran_(req.pin);
  if (!p) return { ok: false, pesan: 'PIN salah.' };
  var r = cariBaris_(req.noDaftar);
  if (!r) return { ok: false, pesan: 'Santri tidak ditemukan.' };
  if (p.jenjang && r.data.Jenjang !== p.jenjang) return { ok: false, pesan: 'Bukan jenjang Anda.' };
  var t = TAHAP[req.tahap];
  if (!t) return { ok: false, pesan: 'Tahap tidak dikenal.' };
  var nilai = req.nilai || 'Sudah dicek';
  if (req.tahap === 'lunas' && nilai === 'Sudah dicek') nilai = 'Lunas';
  setSel_(r.row, t.status, nilai);
  return { ok: true };
}

/* ---------- Pembantu ---------- */

function sheet_() {
  return SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
}

function folderUtama_() {
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}

function folderSantri_(no, nama) {
  var induk = folderUtama_();
  var namaFolder = no + ' - ' + nama;
  var it = induk.getFoldersByName(namaFolder);
  return it.hasNext() ? it.next() : induk.createFolder(namaFolder);
}

function simpanFile_(folder, f, label) {
  var bytes = Utilities.base64Decode(f.base64);
  var ext = (f.nama && f.nama.indexOf('.') > -1) ? f.nama.split('.').pop() : '';
  var blob = Utilities.newBlob(bytes, f.tipe || 'application/octet-stream', label + (ext ? '.' + ext : ''));
  return folder.createFile(blob).getUrl();
}

function nomorBaru_(sh, jenjang) {
  var kode = KODE_JENJANG[jenjang];
  var nilai = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  var jumlah = nilai.filter(function (r) { return String(r[0]).indexOf(kode + '-') === 0; }).length;
  return kode + '-' + ('000' + (jumlah + 1)).slice(-3);
}

function semuaBaris_() {
  var nilai = sheet_().getDataRange().getValues();
  var head = nilai[0];
  return nilai.slice(1).map(function (row) {
    var d = {};
    head.forEach(function (h, j) { d[h] = row[j]; });
    return d;
  });
}

function cariBaris_(noDaftar) {
  if (!noDaftar) return null;
  var sh = sheet_();
  var nilai = sh.getDataRange().getValues();
  var head = nilai[0];
  var cari = String(noDaftar).trim().toUpperCase();
  for (var i = 1; i < nilai.length; i++) {
    if (String(nilai[i][0]).toUpperCase() === cari) {
      var d = {};
      head.forEach(function (h, j) { d[h] = nilai[i][j]; });
      return { row: i + 1, data: d };
    }
  }
  return null;
}

function setSel_(row, kolom, nilai) {
  sheet_().getRange(row, KOLOM.indexOf(kolom) + 1).setValue(nilai);
}

function normalHP_(hp) {
  var s = String(hp || '').replace(/[^0-9]/g, '');
  if (s.indexOf('62') === 0) s = '0' + s.slice(2);
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
