"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from "react";

type SubscriptionState = {
  isSubscribed: boolean;
  expiresAt: number | null; // epoch ms
  loading: boolean;
  subscribe: (durationDays?: number) => void;
  unsubscribe: () => void;
};

const STORAGE_KEY = "curieus:subscription";

const SubscriptionContext = createContext<SubscriptionState | null>(null);

type StoredSub = { expiresAt: number };

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // Hidrasi dari localStorage saat mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: StoredSub = JSON.parse(raw);
        if (typeof parsed.expiresAt === "number") {
          setExpiresAt(parsed.expiresAt);
        }
      }
    } catch {
      // ignore corrupt storage
    } finally {
      setLoading(false);
    }
  }, []);

  const subscribe = useCallback((durationDays = 30) => {
    const exp = Date.now() + durationDays * 24 * 60 * 60 * 1000;
    setExpiresAt(exp);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ expiresAt: exp }));
    } catch {
      // ignore
    }
  }, []);

  const unsubscribe = useCallback(() => {
    setExpiresAt(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const isSubscribed = expiresAt !== null && expiresAt > Date.now();

  return (
    <SubscriptionContext.Provider
      value={{ isSubscribed, expiresAt, loading, subscribe, unsubscribe }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) {
    throw new Error("useSubscription harus dipakai di dalam SubscriptionProvider");
  }
  return ctx;
}
