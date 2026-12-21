import Link from "next/link";
import {
  CATERING_DATA,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/catering";
import { WaOrderButton } from "./wa-order-button";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const waHref = buildWhatsAppUrl(buildWhatsAppMessage([]));

  return (
    <footer className="mt-auto border-t border-border bg-surface-warm">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3L5 17h14L12 3Z" />
                  <path d="M4 20h16" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold text-foreground">
                {CATERING_DATA.brand.name}
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {CATERING_DATA.brand.halalNote} Melayani pesanan kantor,
              seminar, sekolah, pengajian, dan syukuran keluarga di Jabodetabek.
            </p>
            <div className="pt-1">
              <WaOrderButton href={waHref} size="sm">
                Konsultasi Admin ({CATERING_DATA.brand.whatsappDisplay})
              </WaOrderButton>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
              Navigasi Katalog
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-primary">
                  Semua Paket Menu
                </Link>
              </li>
              <li>
                <Link href="/kalkulator-tamu" className="hover:text-primary">
                  Kalkulator Estimasi Tamu
                </Link>
              </li>
              <li>
                <Link href="/cara-order" className="hover:text-primary">
                  Cara Order, Armada & FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
              Jam & Kontak Dapur
            </h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>{CATERING_DATA.brand.address}</p>
              <p>
                <span className="font-semibold text-foreground">Produksi:</span>{" "}
                {CATERING_DATA.brand.hours}
              </p>
              <p>
                <span className="font-semibold text-foreground">Admin WA:</span>{" "}
                {CATERING_DATA.brand.adminHours}
              </p>
              <p>
                <span className="font-semibold text-foreground">Email:</span>{" "}
                {CATERING_DATA.brand.email}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {CATERING_DATA.brand.name}. Katalog showcase tanpa checkout
            otomatis — seluruh transaksi resmi melalui admin WhatsApp.
          </p>
          <p className="font-medium text-foreground">
            DP {CATERING_DATA.brand.dpPercent}% • Lead Time H-2 / H-3
          </p>
        </div>
      </div>
    </footer>
  );
}
