"use client";

import { Globe } from "lucide-react";
import { useLocale } from "./locale-provider";

export function LanguageSwitcher() {
  const { language, schoolLanguage, languages, setLanguage, t } = useLocale();

  // Nothing to choose from until there are at least two active languages
  if (languages.length < 2) return null;

  return (
    <label className="relative flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 pl-3 pr-2 text-white shadow-lg backdrop-blur-md transition hover:bg-white/20">
      <Globe size={16} aria-hidden="true" />
      <span className="sr-only">{t("common.language")}</span>

      <select
        value={language}
        onChange={(e) =>
          setLanguage(e.target.value === schoolLanguage ? null : e.target.value)
        }
        className="cursor-pointer bg-transparent text-sm font-medium text-white outline-none"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code} className="text-slate-900">
            {l.nativeName}
          </option>
        ))}
      </select>
    </label>
  );
}

