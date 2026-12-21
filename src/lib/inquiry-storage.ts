import type { InquiryItem } from "@/lib/catering";

const STORAGE_KEY = "dapur_tumpeng_sari_inquiry_v1";
export const INQUIRY_UPDATED_EVENT = "dapur-tumpeng-sari:inquiry-updated";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function notifyUpdated(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(INQUIRY_UPDATED_EVENT));
  }
}

export function loadInquiryItems(): InquiryItem[] {
  if (!isBrowser()) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is InquiryItem =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as InquiryItem).id === "string" &&
        typeof (item as InquiryItem).packageName === "string" &&
        typeof (item as InquiryItem).quantity === "number"
    );
  } catch {
    return [];
  }
}

export function saveInquiryItems(items: InquiryItem[]): void {
  if (!isBrowser()) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    notifyUpdated();
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function upsertInquiryItem(newItem: InquiryItem): InquiryItem[] {
  const existing = loadInquiryItems();
  const idx = existing.findIndex((item) => item.id === newItem.id);
  const next = [...existing];
  if (idx >= 0) {
    const current = next[idx];
    if (current) {
      next[idx] = {
        ...current,
        quantity: current.quantity + newItem.quantity,
        note: newItem.note ?? current.note,
      };
    }
  } else {
    next.push(newItem);
  }
  saveInquiryItems(next);
  return next;
}

export function updateInquiryItemQuantity(
  id: string,
  quantity: number
): InquiryItem[] {
  const existing = loadInquiryItems();
  const safeQty = Math.max(1, Math.floor(quantity));
  const next = existing.map((item) =>
    item.id === id ? { ...item, quantity: safeQty } : item
  );
  saveInquiryItems(next);
  return next;
}

export function removeInquiryItem(id: string): InquiryItem[] {
  const existing = loadInquiryItems();
  const next = existing.filter((item) => item.id !== id);
  saveInquiryItems(next);
  return next;
}

export function clearInquiryItems(): void {
  saveInquiryItems([]);
}
