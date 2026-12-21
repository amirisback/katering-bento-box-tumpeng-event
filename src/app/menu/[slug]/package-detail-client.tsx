"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CATERING_DATA,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  createInquiryItem,
  formatRupiah,
  getDefaultOptions,
  getDiscountPercent,
  getMinDeliveryDate,
  resolvePackageSelection,
  type InquiryDeliveryDetails,
  type MenuPackage,
  type SelectedPackageOptions,
} from "@/lib/catering";
import { upsertInquiryItem } from "@/lib/inquiry-storage";
import { DishOptionPicker } from "@/app/_components/dish-option-picker";
import { WaOrderButton } from "@/app/_components/wa-order-button";

interface PackageDetailClientProps {
  pkg: MenuPackage;
  categoryName: string;
}

export function PackageDetailClient({
  pkg,
  categoryName,
}: PackageDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [options, setOptions] = useState<SelectedPackageOptions>(
    getDefaultOptions(pkg)
  );
  const [quantity, setQuantity] = useState<number>(pkg.moq);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);
  const [delivery, setDelivery] = useState<InquiryDeliveryDetails>({
    deliveryDate: "",
    deliveryTime: CATERING_DATA.deliverySlots[1]?.timeWindow ?? "",
    address: "",
    allergyNotes: "",
    customMenuRequest: "",
  });

  const resolved = resolvePackageSelection(pkg, options);
  const safeQty = Math.max(1, quantity);
  const lineTotal = resolved.unitPrice * safeQty;
  const dpEstimate = Math.round(
    (lineTotal * CATERING_DATA.brand.dpPercent) / 100
  );
  const underMoq = safeQty < pkg.moq;
  const discount = getDiscountPercent(pkg.pricePerPax, pkg.originalPricePerPax);
  const minDate = getMinDeliveryDate(pkg.leadTimeDays);

  const previewItem = createInquiryItem(pkg, options, safeQty, note);
  const waHref = buildWhatsAppUrl(buildWhatsAppMessage([previewItem], delivery));

  const handleAddToInquiry = (): void => {
    upsertInquiryItem(previewItem);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-primary">
              Beranda
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/menu" className="hover:text-primary">
              Menu
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/menu?kategori=${pkg.categoryId}`}
              className="hover:text-primary"
            >
              {categoryName}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-foreground">{pkg.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Gallery & Contents */}
        <div className="space-y-5 lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-xs">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-warm">
              <Image
                src={pkg.images[activeImage] ?? pkg.images[0] ?? "/images/bento-nusantara.webp"}
                alt={`${pkg.name} — foto ${activeImage + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {pkg.badge ? (
                <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-sm">
                  {pkg.badge}
                </span>
              ) : null}
              {discount > 0 ? (
                <span className="absolute top-3 right-3 rounded-full bg-whatsapp px-3 py-1 text-xs font-bold text-whatsapp-foreground shadow-sm">
                  Hemat {discount}%
                </span>
              ) : null}
            </div>

            {pkg.images.length > 1 ? (
              <div className="mt-2.5 flex gap-2 px-1 pb-1">
                {pkg.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`Lihat foto ${idx + 1} ${pkg.name}`}
                    className={`relative h-16 w-20 cursor-pointer overflow-hidden rounded-xl border-2 transition-colors ${
                      activeImage === idx
                        ? "border-primary"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${pkg.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="font-display text-lg font-bold text-foreground">
              Rincian Isi Paket
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {pkg.servingNote}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              {pkg.contents.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-surface-warm p-4">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase">
                Minimal Order (MOQ)
              </p>
              <p className="mt-1 font-mono text-lg font-bold text-foreground">
                {pkg.moq} {pkg.unitLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface-warm p-4">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase">
                Lead Time Produksi
              </p>
              <p className="mt-1 font-mono text-lg font-bold text-primary">
                {pkg.leadTimeLabel} (min. {minDate})
              </p>
            </div>
          </section>
        </div>

        {/* Right: Configurator & WA Order */}
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-3 border-b border-border pb-5">
            <div className="flex flex-wrap gap-1.5">
              {pkg.dietLabels.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground"
                >
                  {label}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {pkg.name}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {pkg.description}
            </p>

            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="font-mono text-3xl font-bold tabular-nums text-foreground">
                {formatRupiah(resolved.unitPrice)}
              </span>
              <span className="text-sm text-muted-foreground">
                / {pkg.unitLabel}
              </span>
              {pkg.originalPricePerPax &&
              pkg.originalPricePerPax > pkg.pricePerPax ? (
                <span className="font-mono text-sm text-muted-foreground line-through tabular-nums">
                  {formatRupiah(pkg.originalPricePerPax + resolved.extraPricePerPax)}
                </span>
              ) : null}
            </div>
            {resolved.extraPricePerPax > 0 ? (
              <p className="text-xs font-medium text-primary">
                Termasuk tambahan opsi +{formatRupiah(resolved.extraPricePerPax)}/{pkg.unitLabel}
              </p>
            ) : null}
          </div>

          <DishOptionPicker pkg={pkg} value={options} onChange={setOptions} />

          {/* Quantity & quick delivery details */}
          <div className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-xs">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="detail-qty"
                  className="block text-xs font-bold text-foreground"
                >
                  Jumlah Pesanan ({pkg.unitLabel})
                </label>
                <input
                  id="detail-qty"
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(event) => {
                    const parsed = Number.parseInt(event.target.value, 10);
                    setQuantity(Number.isFinite(parsed) && parsed > 0 ? parsed : 1);
                  }}
                  className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3.5 font-mono text-base font-bold tabular-nums text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                />
              </div>

              <div>
                <label
                  htmlFor="detail-date"
                  className="block text-xs font-bold text-foreground"
                >
                  Tanggal Kirim (min. {minDate})
                </label>
                <input
                  id="detail-date"
                  type="date"
                  min={minDate}
                  value={delivery.deliveryDate ?? ""}
                  onChange={(event) =>
                    setDelivery({ ...delivery, deliveryDate: event.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                />
              </div>
            </div>

            {underMoq ? (
              <p className="rounded-xl bg-accent px-3.5 py-2 text-xs font-medium text-accent-foreground">
                Peringatan MOQ: Paket ini minimal {pkg.moq} {pkg.unitLabel}.
                Anda tetap bisa konsultasi via WhatsApp untuk konfirmasi biaya
                tambahan.
              </p>
            ) : null}

            <div>
              <label
                htmlFor="detail-allergy"
                className="block text-xs font-bold text-foreground"
              >
                Catatan Alergi / Pantangan / Custom Menu (opsional)
              </label>
              <textarea
                id="detail-allergy"
                rows={2}
                value={delivery.allergyNotes ?? ""}
                onChange={(event) => {
                  setDelivery({ ...delivery, allergyNotes: event.target.value });
                  setNote(event.target.value);
                }}
                placeholder="Mis. 3 pax tanpa kacang, pisah sambal, tambah stiker logo acara"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <div className="space-y-1.5 border-t border-border pt-4 text-sm">
              <div className="flex items-baseline justify-between">
                <span className="font-medium text-muted-foreground">
                  Estimasi Total ({safeQty} {pkg.unitLabel})
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-foreground">
                  {formatRupiah(lineTotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Estimasi DP {CATERING_DATA.brand.dpPercent}% (setelah deal)</span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatRupiah(dpEstimate)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToInquiry}
                className={`inline-flex h-12 cursor-pointer items-center justify-center rounded-full border text-sm font-semibold transition-colors ${
                  added
                    ? "border-whatsapp bg-whatsapp/10 text-whatsapp"
                    : "border-primary bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {added
                  ? "Ditambahkan ke Inquiry ✓"
                  : "+ Gabungkan ke Daftar Inquiry"}
              </button>
              <WaOrderButton href={waHref} size="lg" fullWidth>
                Pesan via WhatsApp
              </WaOrderButton>
            </div>
            <p className="text-center text-[11px] text-muted-foreground">
              Tidak ada checkout otomatis. Harga final & ongkir dikonfirmasi
              admin sebelum pembayaran DP.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
