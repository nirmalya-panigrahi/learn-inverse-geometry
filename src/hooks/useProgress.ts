import { useCallback, useState } from 'react';

const STORAGE_KEY = 'inverse-geometry:solved-v1';

function loadSolved(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
    return new Set();
  } catch {
    return new Set();
  }
}

export function useProgress() {
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => loadSolved());

  const toggleSolved = useCallback((id: string) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
      return next;
    });
  }, []);

  return { solvedIds, toggleSolved };
}
