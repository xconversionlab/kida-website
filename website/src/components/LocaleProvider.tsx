"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { COPY, LOCALES, type Locale } from "@/lib/i18n";
import { readStoredLocale, writeStoredLocale } from "@/lib/storage";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  copy: (typeof COPY)[Locale];
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  copy: COPY.en,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = readStoredLocale();
    if (stored) {
      setLocaleState(stored);
      document.documentElement.lang = stored;
    }
  }, []);

  function setLocale(next: Locale) {
    setLocaleState(next);
    writeStoredLocale(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, copy: COPY[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function LocaleBar({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  return (
    <div className={`flex flex-wrap items-center gap-3 text-xs ${className}`} role="group" aria-label="Language selector">
      {LOCALES.map((item, idx) => {
        const active = locale === item.id;
        return (
          <span key={item.id} className="inline-flex items-center gap-3">
            {idx > 0 ? <span className="text-line" aria-hidden="true">/</span> : null}
            <button
              type="button"
              onClick={() => setLocale(item.id)}
              aria-pressed={active}
              className={`min-h-8 whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? "font-semibold text-primary underline decoration-primary underline-offset-4"
                  : "text-muted hover:text-ink"
              }`}
            >
              {item.native}
            </button>
          </span>
        );
      })}
    </div>
  );
}
