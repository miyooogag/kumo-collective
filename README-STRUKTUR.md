# Kumo Collective — Struktur Web Beneran

Status: SUDAH DIBANGUN lokal 2026-12-18 atas permintaan Iki ("nah sekarang
buatkan web tadi ke repo benar benar mirip"). Next.js + TypeScript + Tailwind,
build sukses, git lokal ter-commit. Push GitHub + deploy Vercel menunggu auth.
Panel owner lengkap: produk, cek status, aplikasi HP (tambah/edit/hapus
menu & ikon), Robux, pulsa & kuota, pesanan (PAID hanya verifikasi owner),
pengaturan. Lihat README.md.

## Mentahan tersimpan
- `assets/mentahan/template-diary-hijau.jpg` — template diary ungu, panel hijau, HP kanan (dari Iki)
- `assets/mentahan/template-diary-hijau-polos.webp` — versi garis dihapus
- `assets/mascot/maskot-asli.jpg` — maskot chibi pink (dari Iki)
- `assets/mascot/maskot-6-ekspresi-greenscreen.webp` — 6 ekspresi/pose latar hijau
- `assets/banner/banner-kumo-collective.webp` — banner Kumo Collective (wallpaper HP virtual)
- `assets/banner/logo-kumo-collection-robux.webp` — logo Kumo Collection Robux (loading aplikasi Robux)

Hanya mentahan yang dipakai yang disimpan di sini (keputusan Iki 2026-12-18).

## Struktur halaman (spec Iki 2026-12-18)
- Background kotak-kotak pastel, bingkai diary lavender, slime/bulan/bintang/kristal. Jangan diganti dashboard biasa.
- Panel kiri atas: APK Arrival — ikon turun memantul, spotlight, sparkle, badge NEW/HOT/SALE, harga coret, Detail/Beli, carousel geser. Maskot jadi pembawa acara beranimasi di pojok panel ini saja, ekspresi ganti mengikuti produk.
- Panel kiri bawah: katalog — search, kategori, filter harga, sorting, favorit, modal detail.
- HP besar kanan: mulai mati, tombol power bawah → booting → lock screen → home screen (Kumo Store, Robux, WhatsApp, Instagram, Telegram, Facebook, Browser, Gallery, Settings). Semua terbuka di dalam HP, ada tombol Kembali. Wallpaper banner Kumo Collective.
- Aplikasi Robux di HP: loading memakai logo Kumo Collection Robux, lalu halaman jualan Robux.
- Navigasi bawah di toko dalam HP: Beranda, Koleksi APK, Favorit, Riwayat, Kontak.
- Checkout: nama, kontak, paket/jumlah, total otomatis, bayar DANA manual saja (bukan QRIS/bank), pesanan berkode, instruksi DANA + kirim WhatsApp admin, PAID hanya setelah verifikasi owner.
- Panel owner: tambah/edit/hapus produk, upload gambar, harga/diskon/stok/publikasi/label, urutan Arrival, verifikasi pesanan, link WA/Telegram/bot/FB/IG, wallpaper, teks booting.

## Data awal
- 13 produk pricelist Iki, bundle 1–5 (bundle 6 belum disetujui harganya).
- Grup Telegram: https://t.me/+ybQDNsosCZ8wNWU9
- Grup WhatsApp: https://chat.whatsapp.com/ED4dZWV2neJJHOkGQ2NE2a?s=cl&p=a&iam=2
- Bot order: https://t.me/beast_store_id_bot
- Link FB/IG: belum dikirim Iki.

## Rencana repo (nanti, setelah fix)
- Next.js + TypeScript + Tailwind + Framer Motion, Supabase (database, storage, auth, RLS), deploy Vercel.
- Tabel: products, categories, orders, order_items, payments, customers, favorites, store_settings.
- Secret key hanya di environment variables, tidak di frontend/chat.
