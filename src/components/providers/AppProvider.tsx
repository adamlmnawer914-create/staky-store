"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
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

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("staky_lang");
      if (saved === "en" || saved === "ar") {
        setLangState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("staky_lang", next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "ar" ? "en" : "ar");
  }, [lang, setLang]);

  const refreshStore = useCallback(async () => {
    try {
      const res = await fetch("/api/store", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as PublicStoreState;
        setStore(data);
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        isRTL: lang === "ar",
        store,
        refreshStore,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
