import { describe, expect, it } from "vitest";
import {
  CATERING_DATA,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimateSummary,
  createInquiryItem,
  filterMenuPackages,
  formatRupiah,
  getDefaultOptions,
  getDiscountPercent,
  getMinDeliveryDate,
  getPackageBySlug,
  resolvePackageSelection,
} from "../catering";

describe("catering helpers", () => {
  it("formats Indonesian Rupiah cleanly without decimal places", () => {
    const formatted = formatRupiah(38000);
    expect(formatted).toContain("38.000");
    expect(formatted).not.toContain(",00");
  });

  it("calculates discount percentages safely", () => {
    expect(getDiscountPercent(38000, 43000)).toBe(12);
    expect(getDiscountPercent(38000, 38000)).toBe(0);
    expect(getDiscountPercent(38000)).toBe(0);
  });

  it("resolves extra option pricing accurately", () => {
    const pkg = getPackageBySlug("bento-nusantara-saffron");
    expect(pkg).toBeDefined();
    if (!pkg) return;

    const resolved = resolvePackageSelection(pkg, {
      riceOptionId: "nasi-liwet",
      proteinOptionId: "empalkemiri",
      spiceOptionId: "sedang",
      packagingOptionId: "bento-premium",
    });

    expect(resolved.extraPricePerPax).toBe(3000 + 8000 + 6000);
    expect(resolved.unitPrice).toBe(pkg.pricePerPax + 17000);
    expect(resolved.riceLabel).toBe("Nasi Liwet Teri Medan");
    expect(resolved.proteinLabel).toBe("Empal Suwir Manis");
  });

  it("calculates subtotal, DP 50%, max lead time, and MOQ warnings", () => {
    const bento = getPackageBySlug("bento-nusantara-saffron");
    const tumpeng = getPackageBySlug("tumpeng-besar-sari-20-porsi");
    expect(bento).toBeDefined();
    expect(tumpeng).toBeDefined();
    if (!bento || !tumpeng) return;

    const item1 = createInquiryItem(bento, getDefaultOptions(bento), 10);
    const item2 = createInquiryItem(tumpeng, getDefaultOptions(tumpeng), 1);

    const summary = calculateEstimateSummary([item1, item2]);
    expect(summary.totalItems).toBe(2);
    expect(summary.totalUnits).toBe(11);
    expect(summary.estimatedSubtotal).toBe(10 * bento.pricePerPax + tumpeng.pricePerPax);
    expect(summary.dpAmount).toBe(Math.round(summary.estimatedSubtotal * 0.5));
    expect(summary.maxLeadTimeDays).toBe(3);
    expect(summary.warnings.length).toBe(1);
    expect(summary.warnings[0]).toContain("minimal pemesanan 20");
  });

  it("filters menu catalog by category, max price, diet label, and search query", () => {
    const vegPackages = filterMenuPackages(CATERING_DATA.packages, {
      diet: "Vegetarian",
    });
    expect(vegPackages.length).toBeGreaterThanOrEqual(1);
    expect(vegPackages.every((p) => p.dietLabels.includes("Vegetarian"))).toBe(true);

    const affordableBento = filterMenuPackages(CATERING_DATA.packages, {
      categoryId: "bento-box",
      maxPrice: 38000,
    });
    expect(affordableBento.every((p) => p.categoryId === "bento-box" && p.pricePerPax <= 38000)).toBe(true);

    const searched = filterMenuPackages(CATERING_DATA.packages, {
      query: "pandan",
    });
    expect(searched.some((p) => p.slug === "tumpeng-mini-pandan-wangi")).toBe(true);
  });

  it("generates complete WhatsApp message and encoded wa.me URL", () => {
    const bento = getPackageBySlug("bento-nusantara-saffron");
    expect(bento).toBeDefined();
    if (!bento) return;

    const item = createInquiryItem(bento, getDefaultOptions(bento), 50, "Tanpa bawang goreng");
    const msg = buildWhatsAppMessage([item], {
      customerName: "Rina HR",
      eventName: "Workshop Q4",
      deliveryDate: "2026-12-28",
      deliveryTime: "10.30 – 12.30 WIB",
      address: "Menara Kuningan Lt. 8, Jakarta Selatan",
      allergyNotes: "3 pax tanpa kacang & seafood",
      customMenuRequest: "Mohon tambah kartu nama acara",
    });

    expect(msg).toContain("Dapur Tumpeng Sari");
    expect(msg).toContain("Bento Nusantara Saffron");
    expect(msg).toContain("50 pax");
    expect(msg).toContain("2026-12-28");
    expect(msg).toContain("Menara Kuningan Lt. 8");
    expect(msg).toContain("3 pax tanpa kacang & seafood");
    expect(msg).toContain("Mohon tambah kartu nama acara");
    expect(msg).toContain("Tanpa bawang goreng");
    expect(msg).toContain("DP 50%");

    const url = buildWhatsAppUrl(msg, "+62 812-8890-4567");
    expect(url.startsWith("https://wa.me/6281288904567?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe(msg);
  });

  it("computes minimum selectable delivery date based on lead time", () => {
    const baseDate = new Date("2026-12-20T09:00:00Z");
    expect(getMinDeliveryDate(2, baseDate)).toBe("2026-12-22");
    expect(getMinDeliveryDate(3, baseDate)).toBe("2026-12-23");
  });
});
