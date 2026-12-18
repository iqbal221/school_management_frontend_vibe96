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
  defaultSettings,
  type Language,
  type PublicSettings,
} from "./settings/defaults";

import { formatMoney } from "./money";
import { translate } from "./i18n/dictionaries";

type AppContextValue = {
  settings: PublicSettings;
  loaded: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  displayCurrency: string;
  setDisplayCurrency: (code: string) => void;
  t: (key: string) => string;
  money: (amount: number | string | null | undefined) => string;
  refreshSettings: () => Promise<void>;
};

const fallback: PublicSettings = {
  branding: {
    siteName: defaultSettings.branding.siteName,
    shortName: defaultSettings.branding.shortName,
    tagline: defaultSettings.branding.tagline,
    logo: "",
    primaryColor: defaultSettings.branding.primaryColor,
    footerText: "",
    address: "",
    contactEmail: "",
    contactPhone: "",
  },
  localization: defaultSettings.localization,
  demo: { enabled: false, accounts: [] },
  integrations: { apiBaseUrl: "" },
};

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = "schoolerp.language";
const CURRENCY_KEY = "schoolerp.displayCurrency";

function hexToRgbTriplet(hex: string): string | null {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<PublicSettings>(fallback);
  const [loaded, setLoaded] = useState(false);
  const [language, setLanguageState] = useState<Language>("en");
  const [displayCurrency, setDisplayCurrencyState] = useState<string>("");

  const refreshSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/settings/public", { cache: "no-store" });
      const json = await res.json();
      if (res.ok && json?.data) setSettings(json.data as PublicSettings);
    } catch {
      // Keep defaults. The app still works without settings.
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  // Restore saved preferences; fall back to the user's defaults.
  useEffect(() => {
    const savedLang = localStorage.getItem(LANG_KEY) as Language | null;
    const enabled = settings.localization.enabledLanguages;
    const lang =
      savedLang && enabled.includes(savedLang)
        ? savedLang
        : settings.localization.defaultLanguage;
    setLanguageState(lang);

    const savedCur = localStorage.getItem(CURRENCY_KEY);
    const knownCodes = settings.localization.currencies.map((c) => c.code);
    setDisplayCurrencyState(
      savedCur && knownCodes.includes(savedCur)
        ? savedCur
        : settings.localization.defaultDisplayCurrency,
    );
  }, [settings]);

  // Apply branding to the page.
  useEffect(() => {
    const rgb = hexToRgbTriplet(settings.branding.primaryColor);
    if (rgb) document.documentElement.style.setProperty("--brand-rgb", rgb);
    document.documentElement.lang = language;
  }, [settings.branding.primaryColor, language]);

  const setLanguage = useCallback((lang: Language) => {
    localStorage.setItem(LANG_KEY, lang);
    setLanguageState(lang);
  }, []);

  const setDisplayCurrency = useCallback((code: string) => {
    localStorage.setItem(CURRENCY_KEY, code);
    setDisplayCurrencyState(code);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      settings,
      loaded,
      language,
      setLanguage,
      displayCurrency,
      setDisplayCurrency,
      t: (key: string) => translate(language, key),
      money: (amount) => formatMoney(amount, settings.localization, displayCurrency),
      refreshSettings,
    }),
    [settings, loaded, language, setLanguage, displayCurrency, setDisplayCurrency, refreshSettings],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
