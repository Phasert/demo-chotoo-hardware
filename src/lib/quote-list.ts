"use client";

import { useSyncExternalStore } from "react";

/**
 * The customer's quote list: product id → quantity. Works like a cart but has no
 * prices or payments; it only becomes a WhatsApp message. Kept in localStorage
 * so the list survives a reload.
 */
export type QuoteList = Readonly<Record<string, number>>;

const KEY = "chotoo:quote-list";
const EMPTY: QuoteList = Object.freeze({});

let state: QuoteList = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      const clean: Record<string, number> = {};
      for (const [id, qty] of Object.entries(parsed)) {
        if (typeof qty === "number" && qty > 0) clean[id] = Math.min(999, Math.floor(qty));
      }
      state = clean;
    }
  } catch {
    // Private mode or bad data: start with an empty list.
  }
}

function commit(next: QuoteList) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: the list still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      loaded = false;
      load();
      listeners.forEach((l) => l());
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return state;
}

export function useQuoteList() {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function setQuantity(id: string, qty: number) {
  load();
  const next = { ...state };
  if (qty <= 0) delete next[id];
  else next[id] = Math.min(999, Math.floor(qty));
  commit(next);
}

export function addToList(id: string, qty = 1) {
  load();
  setQuantity(id, (state[id] ?? 0) + qty);
}

export function clearList() {
  commit(EMPTY);
}

export function countItems(list: QuoteList) {
  return Object.keys(list).length;
}
