"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  startTransition,
} from "react";
import type {
  Lang,
  FAQItem,
  PackageItem,
  PortfolioItem,
  ProjectLanguageOption,
  Service,
  SiteSettings,
} from "@/types/store";

interface PublicStoreState {
  settings: SiteSettings;
  services: Service[];
  packages: PackageItem[];
  portfolio: PortfolioItem[];
  faqs: FAQItem[];
  projectLanguages: ProjectLanguageOption[];
  updatedAt: string;
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  isRTL: boolean;
  store: PublicStoreState;
  refreshStore: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({
  initialData,
  children,
}: {
  initialData: PublicStoreState;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [store, setStore] = useState<PublicStoreState>(initialData);

  const applyHtmlLocale = useCallback((next: Lang) => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
      document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    }
    try {
      window.localStorage.setItem("staky_lang", next);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("staky_lang");
      if ((saved === "en" || saved === "ar") && saved !== "ar") {
        applyHtmlLocale(saved);
        startTransition(() => {
          setLangState(saved);
        });
      }
    } catch {
      // ignore
    }
  }, [applyHtmlLocale]);

  const setLang = useCallback(
    (next: Lang) => {
      applyHtmlLocale(next);
      startTransition(() => {
        setLangState(next);
      });
    },
    [applyHtmlLocale]
  );

  const toggleLang = useCallback(() => {
    const next: Lang = lang === "ar" ? "en" : "ar";
    applyHtmlLocale(next);
    startTransition(() => {
      setLangState(next);
    });
  }, [lang, applyHtmlLocale]);

  const refreshStore = useCallback(async () => {
    try {
      const res = await fetch("/api/store", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as PublicStoreState;
        startTransition(() => {
          setStore(data);
        });
      }
    } catch {
      // ignore
    }
  }, []);

  const contextValue = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      isRTL: lang === "ar",
      store,
      refreshStore,
    }),
    [lang, setLang, toggleLang, store, refreshStore]
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
