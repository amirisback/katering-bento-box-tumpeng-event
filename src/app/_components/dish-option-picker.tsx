"use client";

import {
  ALLERGEN_LABELS,
  formatRupiah,
  type MenuPackage,
  type SelectedPackageOptions,
} from "@/lib/catering";

interface DishOptionPickerProps {
  pkg: MenuPackage;
  value: SelectedPackageOptions;
  onChange: (next: SelectedPackageOptions) => void;
}

export function DishOptionPicker({
  pkg,
  value,
  onChange,
}: DishOptionPickerProps) {
  return (
    <div className="space-y-5">
      {/* Allergen alert box */}
      {pkg.allergens.length > 0 ? (
        <div className="rounded-xl border border-amber-500/40 bg-accent/60 p-3.5 text-xs text-accent-foreground sm:text-sm">
          <p className="font-semibold">
            Penanda Alergen Bawaan:
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {pkg.allergens.map((allergen) => (
              <span
                key={allergen}
                className="rounded-full bg-background/90 px-2.5 py-0.5 text-xs font-semibold text-foreground border border-border"
              >
                {ALLERGEN_LABELS[allergen]}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed opacity-90">
            Ada tamu alergi? Tulis di catatan alergi saat mengirim ke WhatsApp —
            kami bisa pisahkan proses masak & beri stiker label khusus.
          </p>
        </div>
      ) : null}

      {/* Rice options */}
      <fieldset>
        <legend className="text-sm font-bold text-foreground">
          1. Pilihan Nasi / Variasi Utama
        </legend>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {pkg.riceOptions.map((option) => {
            const selected = value.riceOptionId === option.id;
            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 text-sm transition-colors ${
                  selected
                    ? "border-primary bg-accent/50 font-semibold text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name={`rice-${pkg.id}`}
                    value={option.id}
                    checked={selected}
                    onChange={() =>
                      onChange({ ...value, riceOptionId: option.id })
                    }
                    className="accent-primary"
                  />
                  <span>{option.label}</span>
                </span>
                <span className="shrink-0 font-mono text-xs tabular-nums">
                  {option.extraPrice > 0
                    ? `+${formatRupiah(option.extraPrice)}`
                    : "Termasuk"}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Protein / Side dish options */}
      <fieldset>
        <legend className="text-sm font-bold text-foreground">
          2. Pilihan Lauk / Pelengkap
        </legend>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {pkg.proteinOptions.map((option) => {
            const selected = value.proteinOptionId === option.id;
            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 text-sm transition-colors ${
                  selected
                    ? "border-primary bg-accent/50 font-semibold text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name={`protein-${pkg.id}`}
                    value={option.id}
                    checked={selected}
                    onChange={() =>
                      onChange({ ...value, proteinOptionId: option.id })
                    }
                    className="accent-primary"
                  />
                  <span>{option.label}</span>
                </span>
                <span className="shrink-0 font-mono text-xs tabular-nums">
                  {option.extraPrice > 0
                    ? `+${formatRupiah(option.extraPrice)}`
                    : "Termasuk"}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Spice level */}
      <fieldset>
        <legend className="text-sm font-bold text-foreground">
          3. Level Pedas / Sambal
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {pkg.spiceOptions.map((option) => {
            const selected = value.spiceOptionId === option.id;
            return (
              <label
                key={option.id}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground font-semibold"
                    : "border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                <input
                  type="radio"
                  name={`spice-${pkg.id}`}
                  value={option.id}
                  checked={selected}
                  onChange={() =>
                    onChange({ ...value, spiceOptionId: option.id })
                  }
                  className="sr-only"
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Packaging */}
      <fieldset>
        <legend className="text-sm font-bold text-foreground">
          4. Pilihan Kemasan
        </legend>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {pkg.packagingOptions.map((option) => {
            const selected = value.packagingOptionId === option.id;
            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 text-sm transition-colors ${
                  selected
                    ? "border-primary bg-accent/50 font-semibold text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name={`packaging-${pkg.id}`}
                    value={option.id}
                    checked={selected}
                    onChange={() =>
                      onChange({ ...value, packagingOptionId: option.id })
                    }
                    className="accent-primary"
                  />
                  <span>{option.label}</span>
                </span>
                <span className="shrink-0 font-mono text-xs tabular-nums">
                  {option.extraPrice > 0
                    ? `+${formatRupiah(option.extraPrice)}`
                    : "Termasuk"}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
