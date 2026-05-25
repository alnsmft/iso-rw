// ============================================================
//  EDIT FILE INI UNTUK MENGUBAH ISI HALAMAN SERTIFIKAT
//  Simpan perubahan di GitHub, halaman akan otomatis diperbarui
// ============================================================

const SERTIFIKAT = {

  // ---------- HEADER BANNER ----------
  namaLembaga: "PT. MUTIARA MANAJEMEN SERTIFIKASI",
  subLembaga:  "MMS Indonesia",
  tagline:     "KEABSAHAN SERTIFIKAT",

  // ---------- WARNA TEMA ----------
  // Ganti dengan kode warna hex sesuai selera
  warnaPrimer:   "#1a3a5c",   // biru tua (header, border)
  warnaAksen:    "#c8a84b",   // emas (aksen garis & badge)
  warnaHijau:    "#1a7a4a",   // hijau (status aktif)

  // ---------- DATA TABEL SERTIFIKAT ----------
  tabel: [
    { label: "Nama Perusahaan",   nilai: "PT. WIRATAMA GRAHA RAHARJA" },
    { label: "Alamat Perusahaan", nilai: "Jl. Pegasangan IV Kencana II No. 25 RT. 003 RW. 003, Kel. Pegesangan, Kec. Jambangan, Surabaya, Provinsi Jawa Timur – Indonesia." },
    { label: "Standard",          nilai: "ISO 9001:2015 – Quality Management System" },
    { label: "Ruang Lingkup",     nilai: "Provision of Construction for Commercial Buildings, Residential Buildings, Multi Buildings, Education Buildings, Health Buildings, Sports Stadiums, Sports Facilities, Waterways, Harbour, Dam, Water Resources Infrastructure, Highways (Except Overpasses), Roads, Railways, Airport Runways, Tunnel and Subways." },
  ],

  // ---------- DATA VALIDASI ----------
  validasi: {
    certificationId:    "QMS340240436",
    dateOfIssue:        "19 April 2024",
    surveillance1:      "19 April 2025",
    surveillance2:      "19 April 2026",
    expiry:             "19 April 2027",
    status:             "ACTIVE / VALID",   // ubah ke "EXPIRED" jika sudah tidak berlaku
  },

  // ---------- FOOTER ----------
  footerNama:  "PT. Mutiara Manajemen Sertifikasi – MMS Indonesia",
  footerWeb:   "https://mmsindonesia.co.id",
  footerTelp:  "",     // isi jika ada, contoh: "+62 31 1234567"
  footerEmail: "",     // isi jika ada, contoh: "info@mmsindonesia.co.id"

};
