"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ACHIEVEMENTS } from "@/data/profile";
import {
  AchievementsModal,
  AchievementToastList,
  type AchievementToastItem,
} from "./AchievementToast";

const STORAGE_KEY = "nihar_portfolio_achievements_v1";

interface UnlockOptions {
  silent?: boolean;
}

interface AchievementsContextValue {
  unlockedIds: string[];
  unlock: (id: string, options?: UnlockOptions) => void;
  resetAchievements: () => void;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
}

const AchievementsContext = createContext<AchievementsContextValue | null>(null);

export function useAchievements() {
  const ctx = useContext(AchievementsContext);
  if (!ctx) {
    throw new Error("useAchievements must be used inside AchievementsProvider");
  }
  return ctx;
}

export function AchievementsProvider({ children }: { children: React.ReactNode }) {
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [toasts, setToasts] = useState<AchievementToastItem[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const unlockedRef = useRef<Set<string>>(new Set());
  const toastUidRef = useRef(0);

  const unlock = useCallback((id: string, options?: UnlockOptions) => {
    if (unlockedRef.current.has(id)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return;

    unlockedRef.current.add(id);
    const nextList = Array.from(unlockedRef.current);
    setUnlockedIds(nextList);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore private-mode quota failures
    }

    if (options?.silent) return;

    const uid = ++toastUidRef.current;
    setToasts((prev) => [...prev.slice(-2), { uid, achievement: def }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.uid !== uid));
    }, 3800);
  }, []);

  const dismissToast = useCallback((uid: number) => {
    setToasts((prev) => prev.filter((t) => t.uid !== uid));
  }, []);

  const resetAchievements = useCallback(() => {
    unlockedRef.current.clear();
    setUnlockedIds([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Hydrate persisted achievements & award initial visit after mount cleanly
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            const valid = parsed.filter(
              (x): x is string => typeof x === "string" && ACHIEVEMENTS.some((a) => a.id === x)
            );
            valid.forEach((id) => unlockedRef.current.add(id));
            setUnlockedIds(Array.from(unlockedRef.current));
          }
        }
      } catch {
        // Ignore malformed localStorage
      }
      const isNarrowMobile = typeof window !== "undefined" && window.innerWidth < 640;
      unlock("first_visit", { silent: isNarrowMobile });
    }, 900);

    return () => clearTimeout(t);
  }, [unlock]);

  const value = useMemo(
    () => ({
      unlockedIds,
      unlock,
      resetAchievements,
      panelOpen,
      setPanelOpen,
    }),
    [unlockedIds, unlock, resetAchievements, panelOpen]
  );

  return (
    <AchievementsContext.Provider value={value}>
      {children}
      <AchievementToastList toasts={toasts} onDismiss={dismissToast} />
      <AchievementsModal
        open={panelOpen}
        unlockedIds={unlockedIds}
        onClose={() => setPanelOpen(false)}
        onReset={resetAchievements}
      />
    </AchievementsContext.Provider>
  );
}
