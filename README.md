# Kumo Collective ☁️

Web toko kawaii: template diary lavender, panel APK Arrival berlatar kue stroberi
dengan maskot beranimasi, katalog, dan HP virtual (mati → power → booting →
lock screen → home screen) berisi aplikasi Kumo Store, Robux, Pulsa & Kuota,
WhatsApp, Telegram, Instagram, Facebook, Browser, Gallery, Settings.
Semua aplikasi terbuka di dalam HP dengan tombol Kembali.

## Menjalankan lokal

```bash
npm install
npm run dev        # http://localhost:3000
```

Panel Owner: tombol **👑 Panel Owner** di halaman utama, atau buka `/owner`.

## Panel Owner (lengkap & tertata)

- **Produk** — tambah/edit/hapus list produk, upload/ganti/hapus ikon produk,
  harga, harga coret, stok, kategori, varian, label NEW/HOT/SALE,
  aktif/nonaktif, tampil di Arrival + urutannya.
- **Cek Status** — ringkasan total/aktif/stok habis, ubah stok +/−,
  label, dan aktif/nonaktif per produk.
- **Aplikasi HP** — tambah/edit/hapus menu & ikon aplikasi di HP virtual,
  upload ikon, jenis menu, link tujuan, tampil/sembunyi, urutan ↑↓.
- **Robux** — tambah/edit/hapus paket price list; harga kosong = "Tanya admin"
  (100 Robux Rp14.500 masih harga contoh berlabel, belum final).
- **Pulsa & Kuota** — paket pulsa dan kuota terpisah, sama seperti Robux.
- **Pesanan** — verifikasi PAID hanya oleh owner setelah bukti DANA manual
  dicek; bisa tandai Menunggu/Batal.
- **Pengaturan** — nama toko, jam buka, teks booting, wallpaper HP,
  link grup WA/Telegram/bot/FB/IG, nomor WA admin, reset data awal.

Data awal: 13 produk pricelist owner (bundle 1–5; bundle 6 tidak dimasukkan
karena harganya belum disetujui). Checkout pembayaran **DANA manual** saja.
Perubahan owner versi ini tersimpan di `localStorage` browser.

## Supabase & deploy (langkah berikutnya)

Struktur database siap di [`supabase/schema.sql`](supabase/schema.sql)
(products, categories, phone_apps, packs, orders, order_items, payments,
customers, favorites, store_settings + Row Level Security).
Salin `.env.example` ke Environment Variables hosting; secret key tidak
pernah masuk frontend/chat. Push GitHub + deploy Vercel menunggu auth owner.

## Struktur folder

```
app/page.tsx        halaman utama + HP virtual + panel owner
app/owner/page.tsx  jalan pintas ke panel owner
app/globals.css     tema checker pastel, kue stroberi, animasi
lib/store.ts        tipe data + data awal pricelist
assets/             mentahan yang dipakai saja (sumber)
public/assets/      mentahan siap tampil (termasuk maskot transparan)
supabase/schema.sql skema database + RLS
README-STRUKTUR.md  spec asli dari owner (2026-12-18)
```
