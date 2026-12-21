import rawMenuData from "@/data/menu.json";

export type AllergenKey = "kacang" | "seafood" | "telur" | "susu" | "gluten";

export type DietLabel =
  | "Halal"
  | "Tidak Pedas"
  | "Vegetarian"
  | "Ramah Anak";

export type CategoryId =
  | "bento-box"
  | "nasi-kotak"
  | "tumpeng-mini"
  | "tumpeng-besar"
  | "snack-box";

export interface DishOption {
  id: string;
  label: string;
  extraPrice: number;
}

export interface SpiceOption {
  id: string;
  label: string;
}

export interface CateringBrand {
  name: string;
  shortName: string;
  tagline: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  hours: string;
  adminHours: string;
  dailyQuotaPax: number;
  remainingQuotaTomorrow: number;
  dpPercent: number;
  dpRule: string;
  halalNote: string;
}

export interface CateringCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  leadTimeLabel: string;
  minMoq: number;
  image: string;
}

export interface MenuPackage {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  tagline: string;
  description: string;
  pricePerPax: number;
  originalPricePerPax?: number;
  unitLabel: string;
  servingNote: string;
  moq: number;
  leadTimeDays: number;
  leadTimeLabel: string;
  isBestSeller: boolean;
  badge?: string;
  dietLabels: DietLabel[];
  allergens: AllergenKey[];
  contents: string[];
  images: string[];
  riceOptions: DishOption[];
  proteinOptions: DishOption[];
  spiceOptions: SpiceOption[];
  packagingOptions: DishOption[];
  eventTags: string[];
}

export interface DeliverySlot {
  id: string;
  label: string;
  timeWindow: string;
  suitableFor: string;
  note: string;
}

export interface CoverageArea {
  zone: string;
  areas: string;
  shippingFee: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CateringCatalogData {
  brand: CateringBrand;
  categories: CateringCategory[];
  packages: MenuPackage[];
  deliverySlots: DeliverySlot[];
  coverageAreas: CoverageArea[];
  faqs: FaqItem[];
}

export interface SelectedPackageOptions {
  riceOptionId: string;
  proteinOptionId: string;
  spiceOptionId: string;
  packagingOptionId: string;
}

export interface InquiryItem {
  id: string;
  packageId: string;
  slug: string;
  packageName: string;
  categoryId: CategoryId;
  unitLabel: string;
  moq: number;
  leadTimeDays: number;
  leadTimeLabel: string;
  basePricePerPax: number;
  extraPricePerPax: number;
  quantity: number;
  riceLabel: string;
  proteinLabel: string;
  spiceLabel: string;
  packagingLabel: string;
  allergens: AllergenKey[];
  note?: string;
}

export interface InquiryDeliveryDetails {
  eventName?: string;
  customerName?: string;
  deliveryDate?: string;
  deliveryTime?: string;
  address?: string;
  allergyNotes?: string;
  customMenuRequest?: string;
}

export interface EstimateSummary {
  totalItems: number;
  totalUnits: number;
  estimatedSubtotal: number;
  dpAmount: number;
  maxLeadTimeDays: number;
  warnings: string[];
}

export const ALLERGEN_LABELS: Record<AllergenKey, string> = {
  kacang: "Kacang",
  seafood: "Seafood",
  telur: "Telur",
  susu: "Susu",
  gluten: "Gluten",
};

export const CATERING_DATA = rawMenuData as CateringCatalogData;

/**
 * Formats an integer amount into Indonesian Rupiah string without decimals.
 */
export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(safeAmount);
}

/**
 * Calculates savings percentage when an original price is present and higher.
 */
export function getDiscountPercent(
  price: number,
  originalPrice?: number
): number {
  if (!originalPrice || originalPrice <= price || originalPrice <= 0) {
    return 0;
  }
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function getAllPackages(): MenuPackage[] {
  return CATERING_DATA.packages;
}

export function getAllPackageSlugs(): string[] {
  return CATERING_DATA.packages.map((pkg) => pkg.slug);
}

export function getPackageBySlug(slug: string): MenuPackage | undefined {
  return CATERING_DATA.packages.find((pkg) => pkg.slug === slug);
}

export function getCategoryById(id: CategoryId): CateringCategory | undefined {
  return CATERING_DATA.categories.find((cat) => cat.id === id);
}

/**
 * Returns default selected options for a package.
 */
export function getDefaultOptions(pkg: MenuPackage): SelectedPackageOptions {
  return {
    riceOptionId: pkg.riceOptions[0]?.id ?? "",
    proteinOptionId: pkg.proteinOptions[0]?.id ?? "",
    spiceOptionId: pkg.spiceOptions[0]?.id ?? "",
    packagingOptionId: pkg.packagingOptions[0]?.id ?? "",
  };
}

/**
 * Resolves unit price (base + extras) and human-readable option labels.
 */
export function resolvePackageSelection(
  pkg: MenuPackage,
  options: SelectedPackageOptions
): {
  unitPrice: number;
  extraPricePerPax: number;
  riceLabel: string;
  proteinLabel: string;
  spiceLabel: string;
  packagingLabel: string;
} {
  const rice =
    pkg.riceOptions.find((o) => o.id === options.riceOptionId) ??
    pkg.riceOptions[0];
  const protein =
    pkg.proteinOptions.find((o) => o.id === options.proteinOptionId) ??
    pkg.proteinOptions[0];
  const spice =
    pkg.spiceOptions.find((o) => o.id === options.spiceOptionId) ??
    pkg.spiceOptions[0];
  const packaging =
    pkg.packagingOptions.find((o) => o.id === options.packagingOptionId) ??
    pkg.packagingOptions[0];

  const extraPricePerPax =
    (rice?.extraPrice ?? 0) +
    (protein?.extraPrice ?? 0) +
    (packaging?.extraPrice ?? 0);

  return {
    unitPrice: pkg.pricePerPax + extraPricePerPax,
    extraPricePerPax,
    riceLabel: rice?.label ?? "-",
    proteinLabel: protein?.label ?? "-",
    spiceLabel: spice?.label ?? "-",
    packagingLabel: packaging?.label ?? "-",
  };
}

/**
 * Creates a deterministic inquiry key so identical package+option combos merge cleanly.
 */
export function buildInquiryItemId(
  pkg: MenuPackage,
  options: SelectedPackageOptions
): string {
  return `${pkg.id}__${options.riceOptionId}__${options.proteinOptionId}__${options.spiceOptionId}__${options.packagingOptionId}`;
}

export function createInquiryItem(
  pkg: MenuPackage,
  options: SelectedPackageOptions,
  quantity: number,
  note?: string
): InquiryItem {
  const resolved = resolvePackageSelection(pkg, options);
  const safeQty = Math.max(1, Math.floor(quantity));
  return {
    id: buildInquiryItemId(pkg, options),
    packageId: pkg.id,
    slug: pkg.slug,
    packageName: pkg.name,
    categoryId: pkg.categoryId,
    unitLabel: pkg.unitLabel,
    moq: pkg.moq,
    leadTimeDays: pkg.leadTimeDays,
    leadTimeLabel: pkg.leadTimeLabel,
    basePricePerPax: pkg.pricePerPax,
    extraPricePerPax: resolved.extraPricePerPax,
    quantity: safeQty,
    riceLabel: resolved.riceLabel,
    proteinLabel: resolved.proteinLabel,
    spiceLabel: resolved.spiceLabel,
    packagingLabel: resolved.packagingLabel,
    allergens: pkg.allergens,
    note: note?.trim() || undefined,
  };
}

/**
 * Calculates subtotal, estimated DP, required lead time, and MOQ warnings.
 */
export function calculateEstimateSummary(
  items: InquiryItem[],
  dpPercent: number = CATERING_DATA.brand.dpPercent
): EstimateSummary {
  const warnings: string[] = [];
  let totalUnits = 0;
  let estimatedSubtotal = 0;
  let maxLeadTimeDays = 0;

  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.quantity));
    const unitPrice = item.basePricePerPax + item.extraPricePerPax;
    totalUnits += qty;
    estimatedSubtotal += unitPrice * qty;

    if (item.leadTimeDays > maxLeadTimeDays) {
      maxLeadTimeDays = item.leadTimeDays;
    }

    if (qty > 0 && qty < item.moq) {
      warnings.push(
        `${item.packageName} minimal pemesanan ${item.moq} ${item.unitLabel} (saat ini ${qty}).`
      );
    }
  }

  const dpAmount = Math.round((estimatedSubtotal * dpPercent) / 100);

  return {
    totalItems: items.length,
    totalUnits,
    estimatedSubtotal,
    dpAmount,
    maxLeadTimeDays,
    warnings,
  };
}

/**
 * Filters menu catalog based on search query, category, price range, and diet labels.
 */
export function filterMenuPackages(
  packages: MenuPackage[],
  params: {
    query?: string;
    categoryId?: string;
    maxPrice?: number | null;
    diet?: string;
  }
): MenuPackage[] {
  const normalizedQuery = (params.query ?? "").trim().toLowerCase();

  return packages.filter((pkg) => {
    if (
      params.categoryId &&
      params.categoryId !== "semua" &&
      pkg.categoryId !== params.categoryId
    ) {
      return false;
    }

    if (
      typeof params.maxPrice === "number" &&
      Number.isFinite(params.maxPrice) &&
      params.maxPrice > 0 &&
      pkg.pricePerPax > params.maxPrice
    ) {
      return false;
    }

    if (
      params.diet &&
      params.diet !== "semua" &&
      !pkg.dietLabels.includes(params.diet as DietLabel)
    ) {
      return false;
    }

    if (normalizedQuery) {
      const haystack = [
        pkg.name,
        pkg.tagline,
        pkg.description,
        ...pkg.contents,
        ...pkg.eventTags,
        ...pkg.dietLabels,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Builds structured WhatsApp inquiry message containing packages, selected options,
 * pax counts, estimated total, delivery schedule, address, allergies, and custom requests.
 */
export function buildWhatsAppMessage(
  items: InquiryItem[],
  details: InquiryDeliveryDetails = {},
  brandName: string = CATERING_DATA.brand.name
): string {
  const summary = calculateEstimateSummary(items);
  const lines: string[] = [
    `Halo Admin *${brandName}*, saya ingin konsultasi & cek ketersediaan katering:`,
    "",
  ];

  if (details.customerName?.trim()) {
    lines.push(`Nama Pemesan: ${details.customerName.trim()}`);
  }
  if (details.eventName?.trim()) {
    lines.push(`Jenis Acara: ${details.eventName.trim()}`);
  }

  lines.push("*Daftar Paket Dipilih:*");
  if (items.length === 0) {
    lines.push("- (Belum memilih paket, mohon rekomendasi menu terbaik)");
  } else {
    items.forEach((item, index) => {
      const unitPrice = item.basePricePerPax + item.extraPricePerPax;
      const lineTotal = unitPrice * item.quantity;
      lines.push(
        `${index + 1}. *${item.packageName}* — ${item.quantity} ${item.unitLabel} x ${formatRupiah(unitPrice)} = ${formatRupiah(lineTotal)}`
      );
      lines.push(
        `   • Opsi: ${item.riceLabel} | ${item.proteinLabel} | ${item.spiceLabel} | ${item.packagingLabel}`
      );
      if (item.allergens.length > 0) {
        const allergenText = item.allergens
          .map((key) => ALLERGEN_LABELS[key])
          .join(", ");
        lines.push(`   • Info alergen bawaan: ${allergenText}`);
      }
      if (item.note?.trim()) {
        lines.push(`   • Catatan paket: ${item.note.trim()}`);
      }
    });
  }

  lines.push("");
  lines.push("*Estimasi Biaya (Belum Termasuk Ongkir):*");
  lines.push(`• Total Estimasi: *${formatRupiah(summary.estimatedSubtotal)}*`);
  lines.push(
    `• Estimasi DP ${CATERING_DATA.brand.dpPercent}%: ${formatRupiah(summary.dpAmount)}`
  );
  if (summary.maxLeadTimeDays > 0) {
    lines.push(`• Lead Time Minimal: H-${summary.maxLeadTimeDays}`);
  }

  lines.push("");
  lines.push("*Jadwal & Pengiriman:*");
  lines.push(
    `• Tanggal Kirim: ${details.deliveryDate?.trim() || "(belum ditentukan)"}`
  );
  lines.push(
    `• Jam Kirim: ${details.deliveryTime?.trim() || "(belum ditentukan)"}`
  );
  lines.push(
    `• Alamat Acara: ${details.address?.trim() || "(akan diinfokan)"}`
  );

  lines.push("");
  lines.push("*Catatan Alergi & Custom Menu:*");
  lines.push(
    `• Alergi / Pantangan: ${details.allergyNotes?.trim() || "Tidak ada catatan khusus"}`
  );
  lines.push(
    `• Permintaan Custom: ${details.customMenuRequest?.trim() || "Mengikuti rincian paket di atas"}`
  );

  if (summary.warnings.length > 0) {
    lines.push("");
    lines.push("*Catatan MOQ:*");
    summary.warnings.forEach((warning) => lines.push(`- ${warning}`));
  }

  lines.push("");
  lines.push(
    "Mohon info ketersediaan kuota dapur, ongkos kirim, dan rincian DP. Terima kasih!"
  );

  return lines.join("\n");
}

/**
 * Generates sanitized https://wa.me URL from message text.
 */
export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = CATERING_DATA.brand.whatsappNumber
): string {
  const digitsOnly = phoneNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

/**
 * Computes minimum selectable YYYY-MM-DD date based on lead time days.
 */
export function getMinDeliveryDate(
  leadTimeDays: number,
  now: Date = new Date()
): string {
  const target = new Date(now.getTime());
  target.setDate(target.getDate() + Math.max(0, Math.floor(leadTimeDays)));
  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, "0");
  const day = String(target.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
