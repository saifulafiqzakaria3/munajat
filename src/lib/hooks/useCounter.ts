"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "munajat_counts";

type Counts = Record<string, number>;

// In-memory copy of the saved counts. It keeps counting working even when
// localStorage can't be written (private browsing, storage full).
let cache: Counts | null = null;
const listeners = new Set<() => void>();

function readCounts(): Counts {
  if (cache === null) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      cache = stored ? JSON.parse(stored) : {};
    } catch {
      cache = {};
    }
  }
  return cache as Counts;
}

function writeCounts(counts: Counts) {
  cache = counts;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // ignore write errors; the in-memory cache still holds the count
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  // Stay in sync when the app is open in another tab.
  function onStorage(e: StorageEvent) {
    if (e.key === STORAGE_KEY) {
      cache = null;
      notify();
    }
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCounter(id: string, target: number) {
  // The server has no localStorage, so it renders 0 and the client fills in the saved count.
  const count = useSyncExternalStore(
    subscribe,
    () => readCounts()[id] ?? 0,
    () => 0,
  );

  function increment() {
    const counts = readCounts();
    const current = counts[id] ?? 0;
    if (current >= target) return;
    writeCounts({ ...counts, [id]: current + 1 });
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(30);
    }
  }

  function reset() {
    writeCounts({ ...readCounts(), [id]: 0 });
  }

  return { count, increment, reset, isComplete: count >= target };
}
