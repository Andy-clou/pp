# Pengadaan Praktis

Aplikasi web satu file (`index.html`) untuk mempercepat pengisian **BAST** dan berkas tagihan pengadaan. Input data kontrak sekali, semua dokumen terisi otomatis.

## Fitur

- **Satu form, semua dokumen terisi**: data kontrak/SPK, penyedia, rekening, pejabat, anggaran, nomor & tanggal tiap dokumen, rincian barang.
- **Dokumen yang dihasilkan** (13 jenis):
  1. Berita Acara Pemeriksaan Hasil Pekerjaan (+ Lampiran)
  2. Berita Acara Penyelesaian Pekerjaan
  3. BAST Penyedia → PPK
  4. BAST PPK → Kepala Dinas (Pengguna Anggaran)
  5. Berita Acara Pembayaran
  6. Surat Pencairan Dana (ke PKAD)
  7. Kwitansi
  8. Daftar Perhitungan Pajak (DPP)
  9. Surat Permohonan Pembayaran (Penyedia)
  10. Surat Pernyataan Rekening
  11. Faktur + Surat Pengantar Barang
  12. Ringkasan Kontrak
- **Hitung pajak otomatis**: DPP `100/111`, DPP Nilai Lain `11/12`, PPN 12%, PPh 22/23/21 (tarif bisa diubah).
- **Terbilang rupiah & tanggal bahasa Indonesia** otomatis.
- **Output ganda**: Cetak/PDF (tampilan persis format dinas) dan Word `.doc`.
- **Template resmi DOCX**: unggah `.docx` kantor dengan placeholder `{namaPenyedia}`, `{#items}...{/items}` → hasil `.docx` dengan format asli utuh.
- **Impor Excel** (`Ringkasan Kontrak.xlsx`) dan **Impor Word/Teks**.
- **Banyak proyek** (1 proyek = 1 kontrak), simpan otomatis di browser, ekspor/impor JSON sebagai cadangan.
- Checklist kelengkapan data sebelum cetak.

## Cara pakai

Buka `index.html` di browser (Chrome/Edge/Firefox). Atau jalankan server lokal:

```
node server.js
```

lalu buka http://localhost:8765/

> Butuh internet saat pertama dibuka untuk memuat pustaka CDN (SheetJS, PizZip, docxtemplater, Mammoth).

### Alur singkat

1. Tab **Form Data** → isi data (atau klik **Contoh**, **Impor Excel**, **Impor Word**).
2. Tab **Dokumen & Cetak** → pilih berkas → **Cetak/PDF** atau **Word**.
3. Punya format resmi sendiri? Tab **Template Resmi DOCX** → unggah → **Isi & Unduh**.

## Struktur

```
index.html    # seluruh aplikasi (UI + logika)
server.js     # server statis sederhana untuk preview lokal (port 8765)
favicon.ico   # ikon aplikasi
```

## Catatan

- Semua pemrosesan di browser; data tidak dikirim ke server.
- Data tersimpan di localStorage browser — gunakan Ekspor/Impor JSON untuk cadangan atau pindah perangkat.
- Template placeholder yang tersedia bisa diunduh lewat tombol **Daftar Placeholder (.txt)** di aplikasi.
