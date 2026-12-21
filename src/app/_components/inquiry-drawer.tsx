"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  CATERING_DATA,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimateSummary,
  formatRupiah,
  type InquiryItem,
} from "@/lib/catering";
import {
  INQUIRY_UPDATED_EVENT,
  clearInquiryItems,
  loadInquiryItems,
  removeInquiryItem,
  updateInquiryItemQuantity,
} from "@/lib/inquiry-storage";
import { WaOrderButton } from "./wa-order-button";

export function InquiryDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<InquiryItem[]>([]);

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

  // Fallback light dismiss for browsers without closedby attribute support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) {
      return;
    }
    let pressedOutside = false;
    const isOutside = (event: PointerEvent): boolean => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    const onPointerDown = (event: PointerEvent): void => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent): void => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openDrawer = (): void => {
    setItems(loadInquiryItems());
    dialogRef.current?.showModal();
  };

  const closeDrawer = (): void => {
    dialogRef.current?.close();
  };

  const handleQtyChange = (id: string, delta: number, current: number): void => {
    const nextQty = Math.max(1, current + delta);
    setItems(updateInquiryItemQuantity(id, nextQty));
  };

  const handleRemove = (id: string): void => {
    setItems(removeInquiryItem(id));
  };

  const handleClear = (): void => {
    clearInquiryItems();
    setItems([]);
  };

  const summary = calculateEstimateSummary(items);
  const waHref = buildWhatsAppUrl(buildWhatsAppMessage(items));

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        aria-label={`Buka daftar inquiry katering (${items.length} paket)`}
        className="relative inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <svg
          className="h-4 w-4 text-primary"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12h6M9 16h4" />
        </svg>
        <span className="hidden sm:inline">Inquiry</span>
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 font-mono text-[11px] font-bold text-primary-foreground">
          {items.length}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="inquiry-drawer-title"
        className="inquiry-drawer-panel m-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l border-border bg-card p-0 text-card-foreground shadow-2xl open:flex open:flex-col"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2
              id="inquiry-drawer-title"
              className="font-display text-lg font-semibold text-foreground"
            >
              Daftar Inquiry Gabungan
            </h2>
            <p className="text-xs text-muted-foreground">
              Tersimpan lokal di browser sebelum dikirim ke WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Tutup daftar inquiry"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-warm/60 px-6 py-12 text-center">
              <p className="font-display text-lg font-semibold text-foreground">
                Belum ada paket dipilih
              </p>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                Gabungkan Bento Box, Tumpeng Mini, Tumpeng Besar, dan Snack Box
                dalam satu pesan WhatsApp.
              </p>
              <Link
                href="/menu"
                onClick={closeDrawer}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                Jelajahi Menu
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => {
                const unitPrice = item.basePricePerPax + item.extraPricePerPax;
                const underMoq = item.quantity < item.moq;
                return (
                  <li
                    key={item.id}
                    className="rounded-xl border border-border bg-background p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/menu/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-semibold text-foreground hover:text-primary"
                        >
                          {item.packageName}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.riceLabel} • {item.proteinLabel}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.spiceLabel} • {item.packagingLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Hapus ${item.packageName}`}
                        className="cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                        </svg>
                      </button>
                    </div>

                    {underMoq ? (
                      <p className="mt-2 rounded-lg bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground">
                        Min. order {item.moq} {item.unitLabel} (saat ini{" "}
                        {item.quantity})
                      </p>
                    ) : null}

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-border bg-card">
                        <button
                          type="button"
                          onClick={() =>
                            handleQtyChange(
                              item.id,
                              item.moq >= 10 ? -5 : -1,
                              item.quantity
                            )
                          }
                          aria-label={`Kurangi jumlah ${item.packageName}`}
                          className="h-8 w-8 cursor-pointer rounded-l-full text-sm font-bold text-foreground hover:bg-secondary"
                        >
                          -
                        </button>
                        <span className="min-w-14 px-2 text-center font-mono text-xs font-semibold tabular-nums">
                          {item.quantity} {item.unitLabel.split(" ")[0]}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleQtyChange(
                              item.id,
                              item.moq >= 10 ? 5 : 1,
                              item.quantity
                            )
                          }
                          aria-label={`Tambah jumlah ${item.packageName}`}
                          className="h-8 w-8 cursor-pointer rounded-r-full text-sm font-bold text-foreground hover:bg-secondary"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                        {formatRupiah(unitPrice * item.quantity)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-border bg-surface-warm/70 px-5 py-4 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Estimasi Subtotal</span>
                <span className="font-mono text-base font-bold tabular-nums text-foreground">
                  {formatRupiah(summary.estimatedSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Estimasi DP {CATERING_DATA.brand.dpPercent}% (setelah deal)
                </span>
                <span className="font-mono tabular-nums">
                  {formatRupiah(summary.dpAmount)}
                </span>
              </div>
              {summary.maxLeadTimeDays > 0 ? (
                <p className="pt-1 text-xs font-medium text-primary">
                  Pesan minimal H-{summary.maxLeadTimeDays} sebelum tanggal kirim.
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-2">
              <WaOrderButton href={waHref} fullWidth size="md">
                Kirim Gabungan ke WhatsApp
              </WaOrderButton>
              <div className="flex items-center gap-2">
                <Link
                  href="/kalkulator-tamu"
                  onClick={closeDrawer}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  Lengkapi Tanggal & Alergi
                </Link>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-border px-3.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
                >
                  Kosongkan
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
