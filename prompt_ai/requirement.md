## 🧠 Context

- **Nama Website:** Diserahkan ke AI (contoh: *Dapur Tumpeng Sari*, *BentoRasa Catering*, *RasaNusantara Event*)
- **Judul / Topik:** Katering Bento Box & Tumpeng Event
- **Jenis Website:** Katalog Digital (Showcase → WhatsApp)
- **Objective:** Membangun website katalog katering interaktif untuk **Bento Box & Tumpeng Event** yang menampilkan paket menu per pax, opsi lauk, minimal order, foto porsi, dan kalkulator estimasi total tamu sebelum konfirmasi custom menu, alergi, jadwal kirim, dan DP lewat WhatsApp.
- **Alasan Bisnis:** Pesanan event hampir selalu membutuhkan penyesuaian lauk, jam pengiriman spesifik, dan catatan alergi tamu sebelum sepakat DP.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Admin kantor/HR, event organizer, panitia seminar/workshop, sekolah, dan keluarga yang mengadakan syukuran/arisan/ulang tahun.
- **Tujuan Bisnis:** Mengubah pengunjung menjadi inquiry WhatsApp yang sudah lengkap (paket, jumlah tamu, tanggal kirim, dan catatan alergi) agar tim admin cepat mengirim konfirmasi jadwal & nominal DP.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Homepage** (`/`) — Hero visual hidangan unggulan dengan badge status kuota harian, kategori paket (Bento Box, Tumpeng Mini, Tumpeng Besar, Snack Box), paket Best Seller, highlight keunggulan (Halal, Higienis, Tepat Waktu), dan CTA kalkulator tamu/WhatsApp.
2. **Daftar Paket Menu** (`/menu`) — Grid katalog dengan filter kategori acara, rentang harga per pax, filter label diet (vegetarian/tidak pedas/ramah anak), dan pencarian menu.
3. **Detail Paket** (`/menu/[slug]`) — Galeri foto porsi asli & kemasan, rincian isi paket, pemilih opsi lauk/nasi/sambal, info minimal order & lead time, penanda alergen, input jumlah pax, dan tombol "Pesan / Konsultasi via WhatsApp".
4. **Kalkulator Estimasi Total Tamu** (`/kalkulator-tamu`) — Simulasi perhitungan biaya untuk kombinasi paket (mis. 80 pax Bento Box + 1 Tumpeng 20 porsi + Snack Box), input tanggal/jam kirim, serta field catatan alergi & custom menu.
5. **Cara Order, Pengiriman & FAQ** (`/cara-order`) — Alur pemesanan dari pilih menu hingga deal DP, area jangkauan pengiriman, jadwal armada pagi/siang/sore, ketentuan pembatalan/reschedule, dan FAQ.

### Fitur Utama

- [ ] Katalog paket menu per pax dengan filter kategori & pencarian cepat
- [ ] Pemilih opsi lauk, pilihan nasi, level pedas, dan kemasan per paket
- [ ] Informasi minimal order (MOQ), lead time produksi, serta tag alergen (kacang, seafood, telur, susu, dll.)
- [ ] Galeri foto porsi yang jelas dengan indikator isi dan ukuran tumpeng/bento
- [ ] Kalkulator estimasi total tamu interaktif + daftar inquiry gabungan di `localStorage`
- [ ] Generator pesan WhatsApp otomatis lengkap dengan paket, opsi lauk, jumlah pax, tanggal/jam kirim, alamat, estimasi biaya, dan catatan alergi (tanpa checkout otomatis)

### Desain & UI

- **Style:** Warm Culinary Showcase — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Hangat, menggugah selera, bersih dengan kontras teks kuat & CTA WhatsApp jelas — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau font lain dari Google Fonts
- **Layout:** Mobile-first, responsive
- **Dark Mode:** Wajib support

### Referensi Web

- [https://umkm-self-service.vercel.app/](https://umkm-self-service.vercel.app/) — Referensi langsung pola katalog kuliner UMKM self-service (Next.js PWA, Bahasa Indonesia, badge "Buka Sekarang — Pesan Online", filter kategori `#Populer`, kartu menu dengan harga & CTA pesan, info jam buka & kontak lengkap di footer, serta dukungan light/dark mode).
