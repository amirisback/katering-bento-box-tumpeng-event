"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ALLERGEN_LABELS,
  createInquiryItem,
  formatRupiah,
  getDefaultOptions,
  getDiscountPercent,
  type MenuPackage,
} from "@/lib/catering";
import { upsertInquiryItem } from "@/lib/inquiry-storage";

interface MenuPackageCardProps {
  pkg: MenuPackage;
  categoryName?: string;
}

export function MenuPackageCard({ pkg, categoryName }: MenuPackageCardProps) {
  const [addedFeedback, setAddedFeedback] = useState(false);
  const discount = getDiscountPercent(pkg.pricePerPax, pkg.originalPricePerPax);

  const handleQuickAdd = (): void => {
    const item = createInquiryItem(pkg, getDefaultOptions(pkg), pkg.moq);
    upsertInquiryItem(item);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <Link
        href={`/menu/${pkg.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-surface-warm"
      >
        <Image
          src={pkg.images[0] ?? "/images/bento-nusantara.webp"}
          alt={pkg.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {pkg.badge ? (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground shadow-sm">
              {pkg.badge}
            </span>
          ) : null}
          {discount > 0 ? (
            <span className="rounded-full bg-whatsapp px-2.5 py-1 text-[11px] font-bold text-whatsapp-foreground shadow-sm">
              Hemat {discount}%
            </span>
          ) : null}
        </div>
        <span className="absolute right-3 bottom-3 rounded-full border border-border/70 bg-background/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-foreground backdrop-blur-xs">
          {pkg.leadTimeLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-muted-foreground">
          <span>{categoryName ?? pkg.categoryId}</span>
          <span>
            MOQ {pkg.moq} {pkg.unitLabel.split(" ")[0]}
          </span>
        </div>

        <Link href={`/menu/${pkg.slug}`} className="mt-1.5 block">
          <h3 className="font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {pkg.name}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {pkg.tagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {pkg.dietLabels.slice(0, 3).map((label) => (
            <span
              key={label}
              className="rounded-full border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground"
            >
              {label}
            </span>
          ))}
        </div>

        {pkg.allergens.length > 0 ? (
          <p className="mt-2.5 text-[11px] text-muted-foreground">
            <span className="font-semibold text-foreground">Alergen:</span>{" "}
            {pkg.allergens.map((key) => ALLERGEN_LABELS[key]).join(", ")}
          </p>
        ) : null}

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3">
            <div>
              {pkg.originalPricePerPax &&
              pkg.originalPricePerPax > pkg.pricePerPax ? (
                <span className="block font-mono text-[11px] text-muted-foreground line-through tabular-nums">
                  {formatRupiah(pkg.originalPricePerPax)}
                </span>
              ) : null}
              <span className="font-mono text-lg font-bold tabular-nums text-foreground">
                {formatRupiah(pkg.pricePerPax)}
              </span>
              <span className="ml-1 text-xs text-muted-foreground">
                / {pkg.unitLabel}
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href={`/menu/${pkg.slug}`}
              className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-secondary"
            >
              Detail & Opsi
            </Link>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex h-9 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors ${
                addedFeedback
                  ? "bg-whatsapp text-whatsapp-foreground"
                  : "bg-primary text-primary-foreground hover:bg-primary-hover"
              }`}
            >
              {addedFeedback ? "Tersimpan ✓" : "+ Inquiry"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
