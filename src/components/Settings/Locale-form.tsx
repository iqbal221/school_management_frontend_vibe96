"use client";

import { CurrencyManager, LanguageManager } from "./Catalog-manager";
import { Field, FormCard, Select, grid } from "./Form-kit";
import { UseSettingsForm } from "./Use-settings-form";
import {
  useGetCurrenciesQuery,
  useGetLanguagesQuery,
} from "@/redux/api/settingsApi";

const DATE_FORMATS = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] as const;

// Every IANA timezone the browser knows. Falls back to a short list.
const TIMEZONES: string[] = (() => {
  const intl = Intl as unknown as {
    supportedValuesOf?: (key: string) => string[];
  };
  return intl.supportedValuesOf?.("timeZone") ?? ["UTC", "Asia/Dhaka"];
})();

export function LocaleForm() {
  const { form, isLoading, isError, saving, onSave } = UseSettingsForm("locale");
  const { register, watch } = form;

  const currenciesQuery = useGetCurrenciesQuery();
  const languagesQuery = useGetLanguagesQuery();

  const selectedCurrency = watch("defaultCurrency");
  const selectedLanguage = watch("defaultLanguage");
  const selectedTimezone = watch("timezone");

  const currencies = currenciesQuery.data ?? [];
  const languages = languagesQuery.data ?? [];

  console.log("currency",currenciesQuery  ,'language',languages)

  // Active items can be chosen. A saved value that was later deactivated stays
  // in the list, marked "inactive", so the form still shows what is stored.
  const currencyOptions = currencies.filter(
    (c) => c.isActive || c.code === selectedCurrency,
  );
  const languageOptions = languages.filter(
    (l) => l.isActive || l.code === selectedLanguage,
  );

  // The saved value was deleted. Show it so the admin sees the problem.
  const currencyMissing =
    !!selectedCurrency && !currencies.some((c) => c.code === selectedCurrency);
  const languageMissing =
    !!selectedLanguage && !languages.some((l) => l.code === selectedLanguage);

  const timezoneOptions =
    selectedTimezone && !TIMEZONES.includes(selectedTimezone)
      ? [selectedTimezone, ...TIMEZONES]
      : TIMEZONES;

  const lookupsLoading = currenciesQuery.isLoading || languagesQuery.isLoading;
  const lookupsError = currenciesQuery.isError || languagesQuery.isError;

  return (
    <div className="flex flex-col space-y-3">
      <FormCard
        title="Currency & language"
        description="Defaults for money formatting, dates, and the language shown to new users."
        loading={isLoading || lookupsLoading}
        error={isError || lookupsError}
        onSubmit={onSave}
        saving={saving}
      >
        <div className={grid}>
          <Field
            label="Default currency"
            hint={
              currencyMissing
                ? `Saved currency "${selectedCurrency}" no longer exists. Choose another.`
                : currencies.some((c) => c.isActive)
                  ? undefined
                  : "No active currencies. Add one in the Currencies list below."
            }
          >
            <Select {...register("defaultCurrency")}>
              {currencyOptions.length === 0 && !currencyMissing && (
                <option value="">No currencies available</option>
              )}
              {currencyMissing && (
                <option value={selectedCurrency}>{selectedCurrency} (missing)</option>
              )}
              {currencyOptions.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name} ({c.symbol})
                  {!c.isActive ? " · inactive" : ""}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label="Default language"
            hint={
              languageMissing
                ? `Saved language "${selectedLanguage}" no longer exists. Choose another.`
                : languages.some((l) => l.isActive)
                  ? undefined
                  : "No active languages. Add one in the Languages list below."
            }
          >
            <Select {...register("defaultLanguage")}>
              {languageOptions.length === 0 && !languageMissing && (
                <option value="">No languages available</option>
              )}
              {languageMissing && (
                <option value={selectedLanguage}>{selectedLanguage} (missing)</option>
              )}
              {languageOptions.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                  {!l.isActive ? " · inactive" : ""}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Timezone" hint="Used for dates and reports.">
            <Select {...register("timezone")}>
              {timezoneOptions.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Date format">
            <Select {...register("dateFormat")}>
              {DATE_FORMATS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </FormCard>

      <CurrencyManager />
      <LanguageManager />
    </div>
  );
}