Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `prompt_ai\requirement.md` (atau `requirement.md` di folder ini)
- **Judul Website:** Katering Bento Box & Tumpeng Event
- **Kategori:** Katalog Digital (Showcase → WhatsApp)
- **Bentuk:** Daftar paket menu lengkap dengan spesifikasi porsi dan tombol order ke WhatsApp (tanpa checkout otomatis).
- **Alasan:** Order sering minta custom menu, jadwal kirim spesifik, dan penyesuaian alergi sebelum deal DP.
- **Referensi Web:** [https://umkm-self-service.vercel.app/](https://umkm-self-service.vercel.app/) — adaptasi tata letak kuliner UMKM yang bersih, kartu menu menggugah selera, badge best seller/diskon paket, filter kategori cepat, info jam layanan, dukungan light/dark mode, dan CTA pesan via WhatsApp.

## ⚠️ Constraints & Rules

- **Tanpa checkout otomatis dan tanpa payment gateway** — semua pemesanan, custom lauk, jadwal kirim, dan deal DP diarahkan ke WhatsApp (`https://wa.me/...`).
- Wajib menampilkan paket menu per pax, opsi pilihan lauk/nasi/pelengkap, minimal order (MOQ) per paket, foto porsi realistis, dan kalkulator estimasi total tamu interaktif.
- Format pesan WhatsApp wajib otomatis menyertakan nama paket, opsi lauk terpilih, jumlah pax/tamu, estimasi total biaya, tanggal & jam kirim, alamat acara, catatan alergi/pantangan (mis. tanpa kacang, halal, vegetarian, level pedas), serta permintaan custom menu.
- Tampilkan peringatan lead time pemesanan (mis. H-2 untuk bento box, H-3 untuk tumpeng mini/besar) dan ketentuan DP.
- Gunakan daftar menu/inquiry sementara (`localStorage`) agar panitia bisa menggabungkan beberapa paket (mis. Bento Box + Tumpeng Utama) dalam satu pesan WhatsApp.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk kategori paket (Bento Box, Nasi Kotak, Tumpeng Mini, Tumpeng Besar/Event, Snack Box), daftar opsi lauk, keterangan alergen, minimal order, harga per pax, dan FAQ pengiriman.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens, dark mode)
  2. Buat shared components (`header`, `footer`, `menu-package-card`, `dish-option-picker`, `guest-estimator`, `inquiry-drawer`, `wa-order-button`, dll)
  3. Buat halaman satu per satu (`/`, `/menu`, `/menu/[slug]`, `/kalkulator-tamu`, `/cara-order`)
  4. Polish: animasi, transitions, responsive check (mobile-first), dan verifikasi format pesan WhatsApp
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
