# PRD — Catatan Keuangan Pribadi

## Ringkasan

Aplikasi web catatan keuangan pribadi berbasis React + Vite untuk mencatat pemasukan dan pengeluaran harian dengan persistensi `localStorage`.

## Fitur Utama

1. Tambah transaksi (judul/keterangan, nominal > 0, tipe: Pemasukan / Pengeluaran, kategori).
2. Ringkasan saldo (Total Pemasukan, Total Pengeluaran, Saldo Bersih).
3. Daftar transaksi dengan fitur hapus, filter tipe (Semua / Pemasukan / Pengeluaran), dan pencarian kata kunci.

## Kriteria Penerimaan

- Build `npm run build` lolos tanpa error.
- Data tetap tersimpan setelah refresh browser.
- Dikembangkan lewat minimal 3 PR dari feature branch terpisah dan di-deploy ke Vercel.
