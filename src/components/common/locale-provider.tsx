"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";

import { createFormatters } from "@/lib/i18n/format";
import { translate } from "@/lib/i18n/dictionaries";
import { useGetPublicConfigQuery } from "@/redux/api/settingsApi";

export type LocaleValue = {
  language: string;
  direction: "ltr" | "rtl";
  currency: string;
  /** Translates a key such as "nav.students". Falls back to English, then to the key itself. */
  t: (key: string) => string;
  /** Formats an amount with the saved currency symbol and decimal places. */
  money: (amount: number) => string;
  /** Formats a date with the saved timezone and date format. */
  date: (value: string | Date) => string;
};

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { data: config } = useGetPublicConfigQuery();

  const language = config?.locale.defaultLanguage ?? "en";
  const currencyCode = config?.locale.defaultCurrency ?? "USD";
  const timezone = config?.locale.timezone ?? "Asia/Dhaka";
  const dateFormat = config?.locale.dateFormat ?? "DD/MM/YYYY";

  const direction =
    config?.languages.find((l) => l.code === language)?.direction ?? "ltr";

  const currency = config?.currencies.find((c) => c.code === currencyCode);
  const currencySymbol = currency?.symbol ?? currencyCode;
  const currencyDecimals = currency?.decimals ?? 2;

  // Keeps the document language and direction in step with the saved setting.
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  const value = useMemo<LocaleValue>(() => {
    const { money, date } = createFormatters({
      language,
      currencySymbol,
      currencyDecimals,
      timezone,
      dateFormat,
    });

    return {
      language,
      direction,
      currency: currencyCode,
      t: (key) => translate(language, key),
      money,
      date,
    };
  }, [
    language,
    direction,
    currencyCode,
    currencySymbol,
    currencyDecimals,
    timezone,
    dateFormat,
  ]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}