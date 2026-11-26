import { useEffect, useState } from 'react';

const CACHE_KEY = 'pc-dl-count';
const TTL = 30 * 60 * 1000; // 30 minutes
const API_URL = 'https://api.github.com/repos/Kwin985/PixConvert-Releases/releases?per_page=10';

interface CacheEntry {
  count: number;
  ts: number;
}

interface GhRelease {
  assets?: { download_count?: number }[];
}

function readCache(): CacheEntry | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry;
    return typeof parsed.count === 'number' && typeof parsed.ts === 'number' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Total desktop-installer downloads across all releases, sourced from the
 * GitHub API (the authoritative counter, since assets are hosted there).
 * Returns null while unknown — callers hide the badge in that case.
 */
export function useDownloadCount(): number | null {
  const [count, setCount] = useState<number | null>(() => readCache()?.count ?? null);

  useEffect(() => {
    // Skip during prerendering (headless Chrome) so no stale number gets
    // baked into the static HTML.
    if (navigator.webdriver) return;
    const cached = readCache();
    if (cached && Date.now() - cached.ts < TTL) return;

    let cancelled = false;
    fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? (r.json() as Promise<GhRelease[]>) : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((releases) => {
        if (cancelled) return;
        const total = (releases || []).reduce(
          (sum, rel) => sum + (rel.assets || []).reduce((s, a) => s + (a.download_count || 0), 0),
          0
        );
        setCount(total);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ count: total, ts: Date.now() } satisfies CacheEntry));
        } catch {
          /* storage unavailable - ignore */
        }
      })
      .catch(() => {
        /* keep stale value or hide the badge */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return count;
}
