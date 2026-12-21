"use client";

import { useMemo, useState } from "react";
import {
  CATERING_DATA,
  filterMenuPackages,
  getCategoryById,
  type DietLabel,
} from "@/lib/catering";
import { MenuPackageCard } from "@/app/_components/menu-package-card";

const PRICE_RANGES = [
  { id: "semua", label: "Semua Harga", maxPrice: null },
  { id: "under-35", label: "≤ Rp35.000", maxPrice: 35000 },
  { id: "under-45", label: "≤ Rp45.000", maxPrice: 45000 },
  { id: "under-55", label: "≤ Rp55.000", maxPrice: 55000 },
] as const;

const DIET_OPTIONS: Array<"semua" | DietLabel> = [
  "semua",
  "Halal",
  "Tidak Pedas",
  "Vegetarian",
  "Ramah Anak",
];

interface MenuCatalogClientProps {
  initialCategory?: string;
  initialQuery?: string;
  initialPopularOnly?: boolean;
}

export function MenuCatalogClient({
  initialCategory = "semua",
  initialQuery = "",
  initialPopularOnly = false,
}: MenuCatalogClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [categoryId, setCategoryId] = useState(initialCategory);
  const [priceRangeId, setPriceRangeId] = useState<string>("semua");
  const [diet, setDiet] = useState<string>("semua");
  const [popularOnly, setPopularOnly] = useState<boolean>(initialPopularOnly);

  const filtered = useMemo(() => {
    const selectedRange = PRICE_RANGES.find((r) => r.id === priceRangeId);
    const result = filterMenuPackages(CATERING_DATA.packages, {
      query,
      categoryId,
      maxPrice: selectedRange?.maxPrice ?? null,
      diet,
    });
    return popularOnly ? result.filter((pkg) => pkg.isBestSeller) : result;
  }, [query, categoryId, priceRangeId, diet, popularOnly]);

  const handleReset = (): void => {
    setQuery("");
    setCategoryId("semua");
    setPriceRangeId("semua");
    setDiet("semua");
    setPopularOnly(false);
  };

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <section className="rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5 space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="menu-search" className="sr-only">
              Cari paket menu
            </label>
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari menu, lauk, atau acara (mis. tumpeng, katsu, vegetarian, seminar)..."
              className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>
          <div className="md:col-span-3">
            <label htmlFor="menu-price-filter" className="sr-only">
              Rentang harga per pax
            </label>
            <select
              id="menu-price-filter"
              value={priceRangeId}
              onChange={(event) => setPriceRangeId(event.target.value)}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  Harga: {range.label}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <label htmlFor="menu-diet-filter" className="sr-only">
              Filter label diet
            </label>
            <select
              id="menu-diet-filter"
              value={diet}
              onChange={(event) => setDiet(event.target.value)}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {DIET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option === "semua" ? "Diet: Semua Label" : `Diet: ${option}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPopularOnly((prev) => !prev)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              popularOnly
                ? "bg-whatsapp text-whatsapp-foreground"
                : "border border-border bg-background text-foreground hover:bg-secondary"
            }`}
          >
            #Populer
          </button>

          <button
            type="button"
            onClick={() => setCategoryId("semua")}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              categoryId === "semua"
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-background text-foreground hover:bg-secondary"
            }`}
          >
            Semua Kategori
          </button>

          {CATERING_DATA.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryId(cat.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                categoryId === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:bg-secondary"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Result meta */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p>
          Menampilkan{" "}
          <strong className="font-mono text-foreground">
            {filtered.length}
          </strong>{" "}
          dari {CATERING_DATA.packages.length} paket katering
        </p>
        {(query || categoryId !== "semua" || priceRangeId !== "semua" || diet !== "semua" || popularOnly) ? (
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer text-xs font-semibold text-primary hover:underline"
          >
            Reset semua filter
          </button>
        ) : null}
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Tidak ada paket yang cocok
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Coba longgarkan filter harga atau kata kunci pencarian Anda.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            Tampilkan Semua Paket
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => (
            <MenuPackageCard
              key={pkg.id}
              pkg={pkg}
              categoryName={getCategoryById(pkg.categoryId)?.name}
            />
          ))}
        </div>
      )}
    </div>
  );
}
