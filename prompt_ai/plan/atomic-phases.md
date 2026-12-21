# Atomic Phases — Dapur Tumpeng Sari (Katering Bento Box & Tumpeng Event)

Dokumen ini membagi pembangunan katalog digital **Dapur Tumpeng Sari** (Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4, Serwist PWA) menjadi fase-fase atomik yang terukur dan mudah diverifikasi.

## Ringkasan Arsitektur
- **Model Bisnis:** Katalog digital showcase → konsultasi & konfirmasi via WhatsApp (`https://wa.me/...`). **Tanpa checkout otomatis dan tanpa payment gateway.**
- **Brand:** Dapur Tumpeng Sari — Katering Bento Box & Tumpeng Event
- **Design Direction:** Warm Culinary Showcase (`#fffbf5` krem hangat, `#b45309` saffron/terracotta, espresso gelap `#1a120b` di dark mode, `#15803d` hijau WhatsApp).
- **State Inquiry Gabungan:** `localStorage` via helper aman dengan sinkronisasi event lintas komponen.
- **Keamanan & Utilitas Template:** Pertahankan `crypto.ts`, `obfuscator.ts`, `env.ts`, `rate-limiter.ts`, `security-guards.ts`, `sw.ts`, `proxy.ts`, `instrumentation.ts`.

---

## Phase 1 — Perencanaan & Fondasi Design System
- [ ] Baca `AGENTS.md`, `GUIDELINE.md`, `prompt_ai/prompt.md`, dan `prompt_ai/requirement.md`.
- [ ] Susun dokumen fase atomik di `prompt_ai/plan/atomic-phases.md`.
- [ ] Perbarui token warna, tipografi, dark mode, dan styling `<dialog>` di `src/app/globals.css`.
- [ ] Perbarui `src/app/layout.tsx`, `src/app/manifest.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts` untuk brand **Dapur Tumpeng Sari**.
- [ ] Sinkronkan kamus `src/dictionaries/id.json` dan `src/dictionaries/en.json` dengan struktur kunci identik (mempertahankan kunci template yang diuji `i18n.test.ts`).

## Phase 2 — Data Katalog, Tipe & Utilitas Bisnis
- [ ] Buat `src/data/menu.json` berisi kategori (`Bento Box`, `Nasi Kotak`, `Tumpeng Mini`, `Tumpeng Besar/Event`, `Snack Box`), 10+ paket lengkap dengan opsi lauk/nasi/sambal/kemasan, alergen, label diet, MOQ, lead time (H-2/H-3), harga per pax, jadwal armada pengiriman, dan FAQ.
- [ ] Buat `src/lib/catering.ts` berisi interface TypeScript strict, formatter Rupiah, kalkulator subtotal & total pax/tamu, validasi MOQ & lead time, serta generator URL & pesan WhatsApp otomatis.
- [ ] Buat `src/lib/inquiry-storage.ts` untuk menyimpan, menambah, mengubah qty, menghapus, dan membersihkan daftar inquiry sementara di `localStorage` dengan guard SSR.
- [ ] Buat unit test komprehensif di `src/lib/__tests__/catering.test.ts`.

## Phase 3 — Aset Visual SVG Lokal
- [ ] Buat ilustrasi SVG makanan & kemasan yang hangat, rapi, dan bebas broken URL di `public/images/`:
  - `hero-feast.svg` (komposisi bento box & tumpeng event)
  - `bento-nusantara.svg`, `bento-teriyaki.svg`, `bento-anak.svg`
  - `nasi-kotak-kenduri.svg`, `nasi-kotak-liwet.svg`
  - `tumpeng-mini-kuning.svg`, `tumpeng-mini-pandan.svg`
  - `tumpeng-besar-sari.svg`, `tumpeng-event-royal.svg`
  - `snack-box-rapat.svg`, `snack-box-arisan.svg`
  - `packaging-detail.svg` (detail kemasan & label alergen)
- [ ] Gunakan `next/image` pada semua tampilan gambar.

## Phase 4 — Shared Components (`src/app/_components/`)
- [ ] `theme-toggle.tsx` — tombol ganti tema Light/Dark terintegrasi `next-themes` (tanpa hydration mismatch).
- [ ] `wa-order-button.tsx` — tombol CTA WhatsApp aksesibel (`#15803d`) dengan dukungan label kustom & ikon.
- [ ] `inquiry-drawer.tsx` — drawer daftar inquiry gabungan berbasis native `<dialog>` (`showModal()`, light dismiss, scroll containment), baca/ubah/hapus item di `localStorage`, kirim satu pesan WA gabungan.
- [ ] `site-header.tsx` — navigasi ringkas mobile-first, badge logo, link rute utama, `theme-toggle`, pemicu `inquiry-drawer` dengan counter item.
- [ ] `site-footer.tsx` — jam operasional dapur, jadwal armada, area jangkauan, kontak WhatsApp, navigasi cepat.
- [ ] `menu-package-card.tsx` — kartu paket menu dengan foto `next/image`, badge best seller/hemat, label diet, harga per pax, MOQ, lead time, aksi detail & tambah ke inquiry.
- [ ] `dish-option-picker.tsx` — pemilih opsi nasi, lauk utama, sambal/level pedas, dan kemasan beserta penanda alergen.
- [ ] `guest-estimator.tsx` — kalkulator interaktif kombinasi beberapa paket (bento + tumpeng + snack box), input pax, tanggal/jam kirim, alamat, catatan alergi/pantangan & custom menu, serta preview & tombol kirim ke WhatsApp.

## Phase 5 — Implementasi Halaman App Router
- [ ] `/` (`src/app/page.tsx`) — Hero dengan badge status kuota harian/buka, shortcut kategori `#Populer`, paket Best Seller, keunggulan (Halal, Higienis, Tepat Waktu), preview alur order, dan CTA kalkulator tamu / WhatsApp.
- [ ] `/menu` (`src/app/menu/page.tsx` + `menu-catalog-client.tsx`) — Filter kategori acara, rentang harga per pax, filter label diet (Halal, Tidak Pedas, Vegetarian, Ramah Anak), pencarian cepat, dan grid katalog.
- [ ] `/menu/[slug]` (`src/app/menu/[slug]/page.tsx` + `package-detail-client.tsx`) — `generateStaticParams` & `generateMetadata`, galeri foto porsi & kemasan, rincian isi paket, pemilih opsi lauk/nasi/pedas/kemasan, info MOQ & lead time, penanda alergen, input jumlah pax, tambah ke daftar inquiry, dan tombol pesan langsung WhatsApp.
- [ ] `/kalkulator-tamu` (`src/app/kalkulator-tamu/page.tsx`) — Halaman kalkulator simulasi kombinasi paket lengkap + sinkronisasi item dari `localStorage`.
- [ ] `/cara-order` (`src/app/cara-order/page.tsx`) — Alur pemesanan hingga deal DP, area jangkauan, jadwal armada pagi/siang/sore, ketentuan reschedule/pembatalan, dan FAQ pengiriman dengan `<details>` native.

## Phase 6 — Verifikasi, Audit Kualitas & Rilis
- [ ] Perbarui `e2e/app.test.ts` agar assertion manifest sesuai brand baru (`Dapur Tumpeng Sari`).
- [ ] Jalankan `bun run typecheck` (target: 0 error).
- [ ] Jalankan `bun run lint` (target: 0 error, tanpa suppression).
- [ ] Jalankan `bun test` (target: semua pass).
- [ ] Jalankan `bun run build` (target: sukses tanpa error).
- [ ] Commit perubahan dan `git push origin master`.
