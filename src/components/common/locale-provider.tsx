"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  useGetPublicConfigQuery,
  type PublicConfig,
} from "@/redux/api/settingsApi";
import { translate } from "@/lib/i18n/dictionaries";
import { createFormatters } from "@/lib/i18n/format";

const LANGUAGE_KEY = "app.language";

type Language = PublicConfig["languages"][number];
type Currency = PublicConfig["currencies"][number];

const NO_LANGUAGES: Language[] = [];
const NO_CURRENCIES: Currency[] = [];

export type LocaleValue = {
  /** Language in use right now */
  language: string;
  /** The school default, set by the admin */
  schoolLanguage: string;
  /** Active languages the user can choose from */
  languages: Language[];
  direction: "ltr" | "rtl";
  /** Pass a code to choose a language, or null to follow the school default */
  setLanguage: (code: string | null) => void;
  /** Default currency code */
  currency: string;
  /** Translates a key. Falls back to English, then to the key itself. */
  t: (key: string) => string;
  /** Formats an amount in the school's default currency */
  money: (amount: number) => string;
  /** Formats an amount in a specific currency, e.g. the one stored on a payment */
  moneyOf: (amount: number, currencyCode: string) => string;
  /** Formats a date with the school's timezone and date format */
  date: (value: string | Date) => string;
};

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { data: config } = useGetPublicConfigQuery();

  // The user's own choice. null means "follow the school default".
  const [override, setOverride] = useState<string | null>(null);

  // Read the saved choice after mount, so the server and browser render the same HTML first.
  useEffect(() => {
    setOverride(localStorage.getItem(LANGUAGE_KEY));

    // Keep other open tabs in sync
    const onStorage = (e: StorageEvent) => {
      if (e.key === LANGUAGE_KEY) setOverride(e.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const schoolLanguage = config?.locale.defaultLanguage ?? "en";
  const currencyCode = config?.locale.defaultCurrency ?? "USD";
  const timezone = config?.locale.timezone ?? "Asia/Dhaka";
  const dateFormat = config?.locale.dateFormat ?? "DD/MM/YYYY";
  const languages = config?.languages ?? NO_LANGUAGES;
  const currencies = config?.currencies ?? NO_CURRENCIES;

  // Use the user's choice only while it is still an active language.
  const isAvailable = (code: string) =>
    languages.length === 0 || languages.some((l) => l.code === code);

  const language = override && isAvailable(override) ? override : schoolLanguage;
  const direction = languages.find((l) => l.code === language)?.direction ?? "ltr";

  const setLanguage = useCallback((code: string | null) => {
    if (code) localStorage.setItem(LANGUAGE_KEY, code);
    else localStorage.removeItem(LANGUAGE_KEY);
    setOverride(code);
  }, []);

  // Keep the document language and direction in step with the choice
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  const value = useMemo<LocaleValue>(() => {
    const formatterFor = (code: string) => {
      const c = currencies.find((x) => x.code === code);
      return createFormatters({
        language,
        currencySymbol: c?.symbol ?? code,
        currencyDecimals: c?.decimals ?? 2,
        timezone,
        dateFormat,
      });
    };

    const school = formatterFor(currencyCode);

    return {
      language,
      schoolLanguage,
      languages,
      direction,
      setLanguage,
      currency: currencyCode,
      t: (key) => translate(language, key),
      money: school.money,
      moneyOf: (amount, code) => formatterFor(code).money(amount),
      date: school.date,
    };
  }, [
    language,
    schoolLanguage,
    languages,
    direction,
    setLanguage,
    currencyCode,
    currencies,
    timezone,
    dateFormat,
  ]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}