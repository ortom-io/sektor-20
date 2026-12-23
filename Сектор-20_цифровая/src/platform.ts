const memoryFallback = new Map<string, unknown>();

export interface SavedPrefs {
  muted: boolean;
  launches: number;
  explosions: number;
}

const DEFAULT_PREFS: SavedPrefs = {
  muted: false,
  launches: 0,
  explosions: 0,
};

export async function loadPrefs(): Promise<SavedPrefs> {
  try {
    if (window.pillowfort?.storage) {
      const val = await Promise.race([
        window.pillowfort.storage.get<SavedPrefs>('sektor20_prefs', DEFAULT_PREFS),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 500)),
      ]);
      if (val && typeof val === 'object') {
        return { ...DEFAULT_PREFS, ...val };
      }
    } else {
      try {
        const raw = window.localStorage.getItem('sektor20_prefs');
        if (raw) {
          return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
        }
      } catch {
        const mem = memoryFallback.get('sektor20_prefs') as SavedPrefs | undefined;
        if (mem) return { ...DEFAULT_PREFS, ...mem };
      }
    }
  } catch {
    // Safe fallback
  }
  return { ...DEFAULT_PREFS };
}

export async function savePrefs(prefs: SavedPrefs): Promise<void> {
  memoryFallback.set('sektor20_prefs', prefs);
  try {
    if (window.pillowfort?.storage) {
      await window.pillowfort.storage.set('sektor20_prefs', prefs);
    } else {
      try {
        window.localStorage.setItem('sektor20_prefs', JSON.stringify(prefs));
      } catch {
        // Sandboxed iframe fallback already in memoryFallback
      }
    }
  } catch {
    // Ignore storage write errors
  }
}
