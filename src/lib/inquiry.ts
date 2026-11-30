"use client";

import { useSyncExternalStore } from "react";

/**
 * „Koszyk zapytań” o programy InsERT – bez płatności i bez kont.
 * Pozycje trzymamy w localStorage przeglądarki; na końcu trafiają mailem jako zapytanie ofertowe.
 */
export type InquiryItem = { slug: string; name: string; qty: number };

const KEY = "oct-insert-inquiry";
const EVENT = "oct-inquiry-change";
const MAX_QTY = 99;
const EMPTY: InquiryItem[] = [];

let cache: InquiryItem[] = EMPTY;
let cacheRaw: string | null = null;

function read(): InquiryItem[] {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cache = Array.isArray(parsed)
      ? parsed
          .filter((x): x is InquiryItem => Boolean(x) && typeof x.slug === "string" && typeof x.name === "string")
          .map((x) => ({ slug: x.slug, name: x.name, qty: Math.min(MAX_QTY, Math.max(1, Math.round(Number(x.qty) || 1))) }))
      : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(items: InquiryItem[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* tryb prywatny / brak miejsca – koszyk działa tylko do odświeżenia strony */
    cache = items;
    cacheRaw = null;
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Aktualna zawartość zapytania (na serwerze i przed hydracją: pusta). */
export function useInquiry(): InquiryItem[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const inquiry = {
  add(slug: string, name: string) {
    const items = read();
    if (items.some((i) => i.slug === slug)) return;
    write([...items, { slug, name, qty: 1 }]);
  },
  remove(slug: string) {
    write(read().filter((i) => i.slug !== slug));
  },
  setQty(slug: string, qty: number) {
    const q = Math.min(MAX_QTY, Math.max(1, Math.round(qty) || 1));
    write(read().map((i) => (i.slug === slug ? { ...i, qty: q } : i)));
  },
  clear() {
    write([]);
  },
};
