import { useSyncExternalStore } from "react";

// Favourite pups, kept in localStorage so they survive page loads.
const KEY = "barc:favs";
const EMPTY: string[] = [];
const subs = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    cache = [];
  }
  return cache!;
}

export function toggleFav(slug: string) {
  const s = read();
  cache = s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug];
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode: keep in memory */ }
  subs.forEach((f) => f());
}

export const useFavs = () =>
  useSyncExternalStore(
    (cb) => { subs.add(cb); return () => { subs.delete(cb); }; },
    read,
    () => EMPTY,
  );
