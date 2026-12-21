import Image from "next/image";
import Link from "next/link";
import {
  CATERING_DATA,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatRupiah,
  getCategoryById,
} from "@/lib/catering";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import { MenuPackageCard } from "./_components/menu-package-card";
import { WaOrderButton } from "./_components/wa-order-button";

export default async function HomePage() {
  const { locale, dict } = await getCurrentDictionary();
  const websiteJsonLd = generateWebsiteJsonLd(locale);
  const bestSellers = CATERING_DATA.packages
    .filter((pkg) => pkg.isBestSeller)
    .slice(0, 6);
  const directWaHref = buildWhatsAppUrl(buildWhatsAppMessage([]));

  const highlights = [
    {
      title: "100% Halal & Tanpa MSG Berlebih",
      description:
        "Seluruh bahan tersertifikasi halal, bebas mirin dan angciu, dimasak segar subuh hari di dapur Jakarta Selatan.",
    },
    {
      title: "Label Alergen & Ramah Anak",
      description:
        "Setiap paket mencantumkan info kacang, seafood, telur, susu, atau gluten plus opsi pisah sambal dan stiker nama tamu.",
    },
    {
      title: "Armada Mobil Tepat Waktu",
      description:
        "Pengiriman pakai mobil box berinsulasi panas-dingin dengan 3 sesi tetap: Pagi, Siang, dan Sore.",
    },
    {
      title: "Tanpa Ribet Checkout Otomatis",
      description:
        "Konsultasi custom lauk, jadwal kirim, invoice kantor, dan DP 50% langsung bersama admin WhatsApp.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Pilih & Kombinasikan Paket",
      text: "Tentukan Bento Box, Nasi Kotak, Tumpeng Mini, Tumpeng Besar, atau Snack Box sesuai jumlah tamu.",
    },
    {
      step: "02",
      title: "Atur Opsi Lauk & Alergi",
      text: "Gunakan halaman detail atau kalkulator tamu untuk mencatat opsi nasi, level pedas, tanggal kirim, dan pantangan alergi.",
    },
    {
      step: "03",
      title: "Kirim ke WhatsApp & Deal DP",
      text: "Admin membalas konfirmasi kuota, ongkir armada, dan invoice DP 50% untuk mengunci jadwal produksi.",
    },
  ];

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />

      {/* Hero Section */}
      <section className="bg-warm-radial border-b border-border/70">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-whatsapp/30 bg-whatsapp/10 px-3.5 py-1.5 text-xs font-semibold text-whatsapp dark:border-green-500/40 dark:bg-green-950/50 dark:text-green-300">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-whatsapp dark:bg-green-400"
              />
              <span>
                Buka Sekarang • Sisa kuota besok{" "}
                <strong className="font-mono">
                  {CATERING_DATA.brand.remainingQuotaTomorrow} pax
                </strong>
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                {dict.home.title}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {dict.home.description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <WaOrderButton href={directWaHref} size="lg">
                Pesan / Tanya via WhatsApp
              </WaOrderButton>
              <Link
                href="/kalkulator-tamu"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-secondary sm:text-base"
              >
                Simulasi Kalkulator Tamu
              </Link>
            </div>

            <dl className="grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-5">
              <div>
                <dt className="text-xs text-muted-foreground">Lead Time</dt>
                <dd className="font-mono text-base font-bold text-foreground sm:text-lg">
                  H-2 / H-3
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Mulai Harga</dt>
                <dd className="font-mono text-base font-bold text-foreground sm:text-lg tabular-nums">
                  {formatRupiah(19000)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Ketentuan DP</dt>
                <dd className="font-mono text-base font-bold text-foreground sm:text-lg">
                  {CATERING_DATA.brand.dpPercent}% Lock
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-xl shadow-amber-950/10">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-warm">
                <Image
                  src="/images/hero-feast.webp"
                  alt="Ilustrasi sajian Tumpeng Event dan Bento Box Dapur Tumpeng Sari"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-3 text-xs">
                <span className="font-semibold text-foreground">
                  Kapasitas harian {CATERING_DATA.brand.dailyQuotaPax} pax
                </span>
                <span className="rounded-full bg-accent px-2.5 py-0.5 font-medium text-accent-foreground">
                  Faktur Kantor Tersedia
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Category Pills (#Populer style inspired by reference) */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wider text-primary uppercase">
              Kategori Menu
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Pilih Sesuai Jenis Acara
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Lihat semua {CATERING_DATA.packages.length} paket →
          </Link>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          <Link
            href="/menu?populer=true"
            className="shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs transition-colors hover:bg-primary-hover sm:text-sm"
          >
            #Populer
          </Link>
          {CATERING_DATA.categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?kategori=${cat.id}`}
              className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-accent sm:text-sm"
            >
              {cat.name}{" "}
              <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                {cat.leadTimeLabel}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATERING_DATA.categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?kategori=${cat.id}`}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-warm">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-foreground group-hover:text-primary">
                    {cat.shortName}
                  </h3>
                  <span className="font-mono text-[11px] font-semibold text-primary">
                    {cat.leadTimeLabel}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  MOQ {cat.minMoq} {cat.id === "tumpeng-besar" ? "tampah" : "pax"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Seller Grid */}
      <section className="border-y border-border/70 bg-surface-warm/60 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                Paling Sering Dipesan
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Paket Best Seller & Hemat Event
              </h2>
            </div>
            <Link
              href="/menu"
              className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:text-sm"
            >
              Filter Berdasarkan Diet & Harga
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((pkg) => (
              <MenuPackageCard
                key={pkg.id}
                pkg={pkg}
                categoryName={getCategoryById(pkg.categoryId)?.name}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-primary uppercase">
            Standar Dapur Kami
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
            Aman untuk Panitia Kantor, Sekolah & Keluarga
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <div className="h-2 w-10 rounded-full bg-primary" />
              <h3 className="mt-4 font-display text-base font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Order Flow + CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                Alur Pemesanan Ringkas
              </p>
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Siapkan Daftar Tamu, Sisanya Beres lewat WhatsApp
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Pesanan event hampir selalu butuh penyesuaian lauk, jam tiba
                spesifik, dan catatan alergi. Kami pastikan semua terkonfirmasi
                sebelum DP dibayarkan.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/kalkulator-tamu"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  Buka Kalkulator Tamu
                </Link>
                <Link
                  href="/cara-order"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  Jadwal Armada & FAQ
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-surface-warm/70 p-4"
                >
                  <span className="font-mono text-xs font-bold text-primary">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
