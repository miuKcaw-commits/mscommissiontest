# M.S Commission — Website

Buka `index.html` di browser. Tidak perlu install apa pun.

## Struktur folder
```
ms-commission/
├── index.html            halaman utama (semua halaman dimuat di sini)
├── css/
│   ├── base.css          warna, font, latar, animasi dasar
│   ├── layout.css        sidebar (desktop), menu bawah (HP), transisi halaman
│   ├── components.css    tombol, glass, chip, rail geser, polaroid, ikon sosial, FAQ, lightbox
│   └── pages.css         tampilan Home, Gallery, Pricing, About, Contact
├── js/
│   ├── config.js         nomor WhatsApp, link sosial media, estimasi/revisi  <-- edit ini
│   ├── data.js           daftar layanan, gallery, FAQ                         <-- edit ini
│   ├── ui.js             ikon dan komponen bantu
│   ├── pages.js          isi tiap halaman
│   └── app.js            navigasi, transisi, lightbox
└── assets/
    └── img/
        ├── logo.jpg
        └── karya/        gambar karya (karya-01.jpg dst)
```

## Yang biasa diedit
- Nomor WhatsApp dan link sosial media: `js/config.js` (`CFG.wa`, `SOCIALS`).
  Link kosong = ikon tampil redup "segera hadir". Isi `url` agar bisa diklik.
- Harga per negara: `js/data.js`, isi `price:{id:"Rp 50.000",my:"RM 15"}` pada tiap layanan. Kosong = "Harga menyusul".
  Pilihan negara (Indonesia/Malaysia) ada di halaman Order; negara terpilih ikut masuk ke pesan WhatsApp.
- Tambah layanan/karya: tambah satu baris di `COMMISSIONS` atau `GAL`.
  Halaman Order otomatis membagi daftar jadi 2 baris yang bisa digeser.
  Taruh gambarnya di `assets/img/karya/`, lalu tulis `"karya/namafile.jpg"`.
