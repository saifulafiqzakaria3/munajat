"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "munajat_counts";

function loadCounts(): Record<string, number> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveCounts(counts: Record<string, number>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // ignore write errors (private browsing, storage full)
  }
}

export function useCounter(id: string, target: number) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const counts = loadCounts();
    setCount(counts[id] ?? 0);
  }, [id]);

  function increment() {
    setCount((prev) => {
      if (prev >= target) return prev;
      const next = prev + 1;
      const counts = loadCounts();
      saveCounts({ ...counts, [id]: next });
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(30);
      }
      return next;
    });
  }

  function reset() {
    setCount(0);
    const counts = loadCounts();
    saveCounts({ ...counts, [id]: 0 });
  }

  return { count, increment, reset, isComplete: count >= target };
}
