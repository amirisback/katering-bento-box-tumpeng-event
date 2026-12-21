"use client";

import { useEffect, useState } from "react";
import {
  CATERING_DATA,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimateSummary,
  createInquiryItem,
  formatRupiah,
  getDefaultOptions,
  getMinDeliveryDate,
  type InquiryDeliveryDetails,
  type InquiryItem,
} from "@/lib/catering";
import {
  INQUIRY_UPDATED_EVENT,
  loadInquiryItems,
  saveInquiryItems,
} from "@/lib/inquiry-storage";
import { WaOrderButton } from "./wa-order-button";

export function GuestEstimator() {
  const [items, setItems] = useState<InquiryItem[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    CATERING_DATA.packages[0]?.slug ?? ""
  );
  const [copied, setCopied] = useState(false);
  const [details, setDetails] = useState<InquiryDeliveryDetails>({
    customerName: "",
    eventName: "",
    deliveryDate: "",
    deliveryTime: CATERING_DATA.deliverySlots[1]?.timeWindow ?? "",
    address: "",
    allergyNotes: "",
    customMenuRequest: "",
  });

  useEffect(() => {
    const sync = (): void => {
      setItems(loadInquiryItems());
    };
    sync();
    window.addEventListener(INQUIRY_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(INQUIRY_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const persistAndSet = (next: InquiryItem[]): void => {
    setItems(next);
    saveInquiryItems(next);
  };

  const handleAddPackage = (): void => {
    const pkg = CATERING_DATA.packages.find((p) => p.slug === selectedSlug);
    if (!pkg) return;

    const newItem = createInquiryItem(pkg, getDefaultOptions(pkg), pkg.moq);
    const idx = items.findIndex((i) => i.id === newItem.id);
    if (idx >= 0) {
      const next = items.map((item, i) =>
        i === idx ? { ...item, quantity: item.quantity + pkg.moq } : item
      );
      persistAndSet(next);
    } else {
      persistAndSet([...items, newItem]);
    }
  };

  const handleLoadPresetCombo = (): void => {
    const bento = CATERING_DATA.packages.find(
      (p) => p.slug === "bento-nusantara-saffron"
    );
    const tumpeng = CATERING_DATA.packages.find(
      (p) => p.slug === "tumpeng-besar-sari-20-porsi"
    );
    const snack = CATERING_DATA.packages.find(
      (p) => p.slug === "snack-box-rapat-pagi"
    );
    const next: InquiryItem[] = [];
    if (bento) next.push(createInquiryItem(bento, getDefaultOptions(bento), 80));
    if (tumpeng)
      next.push(createInquiryItem(tumpeng, getDefaultOptions(tumpeng), 1));
    if (snack) next.push(createInquiryItem(snack, getDefaultOptions(snack), 80));
    persistAndSet(next);
  };

  const handleQuantityChange = (id: string, value: string): void => {
    const parsed = Number.parseInt(value, 10);
    const safeQty = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
    persistAndSet(
      items.map((item) =>
        item.id === id ? { ...item, quantity: safeQty } : item
      )
    );
  };

  const handleNoteChange = (id: string, note: string): void => {
    persistAndSet(
      items.map((item) => (item.id === id ? { ...item, note } : item))
    );
  };

  const handleRemove = (id: string): void => {
    persistAndSet(items.filter((item) => item.id !== id));
  };

  const summary = calculateEstimateSummary(items);
  const minDate = getMinDeliveryDate(Math.max(2, summary.maxLeadTimeDays));
  const waMessage = buildWhatsAppMessage(items, details);
  const waHref = buildWhatsAppUrl(waMessage);

  const handleCopyMessage = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left column: package builder & delivery form */}
      <div className="space-y-6 lg:col-span-7">
        <section className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                1. Kombinasikan Paket Acara
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Tambahkan beberapa paket sekaligus — otomatis tersimpan di
                daftar inquiry browser.
              </p>
            </div>
            <button
              type="button"
              onClick={handleLoadPresetCombo}
              className="cursor-pointer rounded-full border border-primary/40 bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Isi Contoh 100 Tamu
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="estimator-package-select" className="sr-only">
              Pilih paket katering
            </label>
            <select
              id="estimator-package-select"
              value={selectedSlug}
              onChange={(event) => setSelectedSlug(event.target.value)}
              className="h-11 flex-1 rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {CATERING_DATA.packages.map((pkg) => (
                <option key={pkg.id} value={pkg.slug}>
                  {pkg.name} — {formatRupiah(pkg.pricePerPax)}/{pkg.unitLabel}{" "}
                  (MOQ {pkg.moq}, {pkg.leadTimeLabel})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAddPackage}
              className="h-11 cursor-pointer rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              + Tambah Paket
            </button>
          </div>

          {items.length === 0 ? (
            <div className="mt-5 rounded-xl border border-dashed border-border bg-surface-warm/60 p-6 text-center text-sm text-muted-foreground">
              Belum ada paket dipilih. Pilih paket di atas atau klik{" "}
              <strong className="text-foreground">Isi Contoh 100 Tamu</strong>{" "}
              untuk mencoba simulasi 80 Bento + 1 Tumpeng 20 porsi + 80 Snack
              Box.
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {items.map((item) => {
                const unitPrice = item.basePricePerPax + item.extraPricePerPax;
                const underMoq = item.quantity < item.moq;
                return (
                  <li
                    key={item.id}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-foreground">
                          {item.packageName}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.riceLabel} • {item.proteinLabel} •{" "}
                          {item.spiceLabel}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.packagingLabel} • Lead time {item.leadTimeLabel}{" "}
                          • MOQ {item.moq} {item.unitLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        className="cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        Hapus
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
                      <div className="sm:col-span-4">
                        <label
                          htmlFor={`qty-${item.id}`}
                          className="block text-xs font-medium text-muted-foreground"
                        >
                          Jumlah ({item.unitLabel})
                        </label>
                        <input
                          id={`qty-${item.id}`}
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(event) =>
                            handleQuantityChange(item.id, event.target.value)
                          }
                          className="mt-1 h-10 w-full rounded-lg border border-input bg-card px-3 font-mono text-sm font-semibold tabular-nums text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label
                          htmlFor={`note-${item.id}`}
                          className="block text-xs font-medium text-muted-foreground"
                        >
                          Catatan khusus paket (opsional)
                        </label>
                        <input
                          id={`note-${item.id}`}
                          type="text"
                          value={item.note ?? ""}
                          onChange={(event) =>
                            handleNoteChange(item.id, event.target.value)
                          }
                          placeholder="Mis. 5 pax sambal pisah"
                          className="mt-1 h-10 w-full rounded-lg border border-input bg-card px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                        />
                      </div>
                      <div className="text-left sm:col-span-3 sm:text-right">
                        <span className="block text-[11px] text-muted-foreground">
                          Subtotal
                        </span>
                        <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                          {formatRupiah(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>

                    {underMoq ? (
                      <p className="mt-2.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
                        Jumlah di bawah MOQ ({item.moq} {item.unitLabel}). Admin
                        akan konfirmasi penyesuaian harga jika di bawah MOQ.
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
          <h2 className="font-display text-xl font-semibold text-foreground">
            2. Jadwal Kirim, Alamat & Catatan Alergi
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Detail ini otomatis dimasukkan ke template pesan WhatsApp admin.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="est-customer-name"
                className="block text-xs font-semibold text-foreground"
              >
                Nama Pemesan / PIC
              </label>
              <input
                id="est-customer-name"
                type="text"
                value={details.customerName ?? ""}
                onChange={(event) =>
                  setDetails({ ...details, customerName: event.target.value })
                }
                placeholder="Mis. Rina (HRD)"
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <div>
              <label
                htmlFor="est-event-name"
                className="block text-xs font-semibold text-foreground"
              >
                Jenis Acara
              </label>
              <input
                id="est-event-name"
                type="text"
                value={details.eventName ?? ""}
                onChange={(event) =>
                  setDetails({ ...details, eventName: event.target.value })
                }
                placeholder="Mis. Seminar Tahunan / Syukuran Kantor"
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <div>
              <label
                htmlFor="est-delivery-date"
                className="block text-xs font-semibold text-foreground"
              >
                Tanggal Pengiriman (min. {minDate})
              </label>
              <input
                id="est-delivery-date"
                type="date"
                min={minDate}
                value={details.deliveryDate ?? ""}
                onChange={(event) =>
                  setDetails({ ...details, deliveryDate: event.target.value })
                }
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <div>
              <label
                htmlFor="est-delivery-time"
                className="block text-xs font-semibold text-foreground"
              >
                Sesi Jam Kirim
              </label>
              <select
                id="est-delivery-time"
                value={details.deliveryTime ?? ""}
                onChange={(event) =>
                  setDetails({ ...details, deliveryTime: event.target.value })
                }
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                {CATERING_DATA.deliverySlots.map((slot) => (
                  <option key={slot.id} value={`${slot.label} (${slot.timeWindow})`}>
                    {slot.label} ({slot.timeWindow})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="est-address"
                className="block text-xs font-semibold text-foreground"
              >
                Alamat Lengkap Lokasi Acara
              </label>
              <textarea
                id="est-address"
                rows={2}
                value={details.address ?? ""}
                onChange={(event) =>
                  setDetails({ ...details, address: event.target.value })
                }
                placeholder="Nama gedung/jalan, lantai, patokan parkir & nama penerima di lokasi"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="est-allergy"
                className="block text-xs font-semibold text-foreground"
              >
                Catatan Alergi / Pantangan Diet
              </label>
              <textarea
                id="est-allergy"
                rows={2}
                value={details.allergyNotes ?? ""}
                onChange={(event) =>
                  setDetails({ ...details, allergyNotes: event.target.value })
                }
                placeholder="Mis. 4 pax tanpa kacang, 2 pax vegetarian, semua sambal dipisah"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="est-custom"
                className="block text-xs font-semibold text-foreground"
              >
                Permintaan Custom Menu / Topper / Invoice Kantor
              </label>
              <textarea
                id="est-custom"
                rows={2}
                value={details.customMenuRequest ?? ""}
                onChange={(event) =>
                  setDetails({
                    ...details,
                    customMenuRequest: event.target.value,
                  })
                }
                placeholder="Mis. Butuh stiker logo perusahaan, topper 'Selamat Ulang Tahun', dan invoice bermeterai"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Right column: sticky summary + WA preview */}
      <aside className="lg:col-span-5">
        <div className="sticky top-22 space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Ringkasan Estimasi Biaya
          </h2>

          <dl className="space-y-2.5 border-b border-border pb-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Jumlah Jenis Paket</dt>
              <dd className="font-mono font-semibold tabular-nums text-foreground">
                {summary.totalItems} paket
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Total Unit (pax / tampah)</dt>
              <dd className="font-mono font-semibold tabular-nums text-foreground">
                {summary.totalUnits}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Lead Time Minimal</dt>
              <dd className="font-mono font-semibold text-primary">
                {summary.maxLeadTimeDays > 0
                  ? `H-${summary.maxLeadTimeDays}`
                  : "H-2 / H-3"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between pt-2">
              <dt className="font-semibold text-foreground">Estimasi Subtotal</dt>
              <dd className="font-mono text-2xl font-bold tabular-nums text-foreground">
                {formatRupiah(summary.estimatedSubtotal)}
              </dd>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <dt>Estimasi DP {CATERING_DATA.brand.dpPercent}% (setelah deal)</dt>
              <dd className="font-mono font-semibold tabular-nums">
                {formatRupiah(summary.dpAmount)}
              </dd>
            </div>
          </dl>

          <p className="rounded-xl bg-surface-warm p-3 text-xs leading-relaxed text-muted-foreground">
            {CATERING_DATA.brand.dpRule} Ongkir armada mobil berinsulasi akan
            dikonfirmasi admin berdasarkan alamat acara.
          </p>

          <div className="space-y-2.5">
            <WaOrderButton href={waHref} fullWidth size="lg">
              Kirim Ringkasan ke WhatsApp
            </WaOrderButton>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-full border border-border bg-background px-4 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              {copied ? "Pesan Tersalin ✓" : "Salin Format Pesan"}
            </button>
          </div>

          <details className="rounded-xl border border-border bg-background">
            <summary className="cursor-pointer px-4 py-2.5 text-xs font-semibold text-foreground">
              Pratinjau Pesan WhatsApp
            </summary>
            <pre className="max-h-64 overflow-y-auto whitespace-pre-wrap border-t border-border p-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
              {waMessage}
            </pre>
          </details>
        </div>
      </aside>
    </div>
  );
}
