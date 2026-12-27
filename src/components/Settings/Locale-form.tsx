

// "use client";

// import { useLocale } from "../common/locale-provider";
// import { CurrencyManager, LanguageManager } from "./Catalog-manager";
// import { Field, FormCard, Select, grid } from "./Form-kit";
// import { UseSettingsForm } from "./Use-settings-form";
// import {
//   useGetCurrenciesQuery,
//   useGetLanguagesQuery,
// } from "@/redux/api/settingsApi";

// const DATE_FORMATS = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] as const;

// const TIMEZONES: string[] = (() => {
//   const intl = Intl as unknown as {
//     supportedValuesOf?: (key: string) => string[];
//   };
//   return intl.supportedValuesOf?.("timeZone") ?? ["UTC", "Asia/Dhaka"];
// })();

// // Returns the code after `current` in `list`, wrapping around to the start.
// function nextCode<T extends { code: string }>(
//   list: T[],
//   current: string | undefined,
// ): string | undefined {
//   if (list.length === 0) return undefined;
//   const idx = list.findIndex((item) => item.code === current);
//   return list[(idx + 1) % list.length].code;
// }

// export function LocaleForm() {
//   const { form, isLoading, isError, saving, onSave } = UseSettingsForm("locale");
//   const { register, watch, setValue } = form;
//   const { schoolLanguage, setLanguage } = useLocale();

//   const currenciesQuery = useGetCurrenciesQuery();
//   const languagesQuery = useGetLanguagesQuery();

//   const selectedCurrency = watch("defaultCurrency");
//   const selectedLanguage = watch("defaultLanguage");
//   const selectedTimezone = watch("timezone");

//   const currencies = currenciesQuery.data ?? [];
//   const languages = languagesQuery.data ?? [];

//   const currencyOptions = currencies.filter(
//     (c) => c.isActive || c.code === selectedCurrency,
//   );
//   const languageOptions = languages.filter(
//     (l) => l.isActive || l.code === selectedLanguage,
//   );

//   const activeCurrencies = currencies.filter((c) => c.isActive);
//   const activeLanguages = languages.filter((l) => l.isActive);

//   const currencyMissing =
//     !!selectedCurrency && !currencies.some((c) => c.code === selectedCurrency);
//   const languageMissing =
//     !!selectedLanguage && !languages.some((l) => l.code === selectedLanguage);

//   const timezoneOptions =
//     selectedTimezone && !TIMEZONES.includes(selectedTimezone)
//       ? [selectedTimezone, ...TIMEZONES]
//       : TIMEZONES;

//   const lookupsLoading = currenciesQuery.isLoading || languagesQuery.isLoading;
//   const lookupsError = currenciesQuery.isError || languagesQuery.isError;

//   // Show the chosen language across the app right away (sidebar included).
//   // Choosing the school default clears the override.
//   const previewLanguage = (code: string) => {
//     setLanguage(code === schoolLanguage ? null : code);
//   };

//   const switchCurrency = () => {
//     const code = nextCode(activeCurrencies, selectedCurrency);
//     if (code) setValue("defaultCurrency", code, { shouldDirty: true });
//   };

//   const switchLanguage = () => {
//     const code = nextCode(activeLanguages, selectedLanguage);
//     if (!code) return;
//     setValue("defaultLanguage", code, { shouldDirty: true });
//     previewLanguage(code);
//   };

//   // register() accepts onChange, so the field keeps its normal behavior
//   // and also previews the language.
//   const languageField = register("defaultLanguage", {
//     onChange: (e) => previewLanguage(e.target.value),
//   });

//   return (
//     <div className="flex flex-col space-y-3">
//       <FormCard
//         title="Currency & language"
//         description="Defaults for money formatting, dates, and the language shown to new users."
//         loading={isLoading || lookupsLoading}
//         error={isError || lookupsError}
//         saving={saving}
//         onSubmit={onSave}
//       >
//         <div className="mb-4 flex flex-wrap gap-2">
//           <button
//             type="button"
//             onClick={switchCurrency}
//             disabled={activeCurrencies.length < 2}
//             className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Switch currency
//             {selectedCurrency ? ` (${selectedCurrency})` : ""}
//           </button>

//           <button
//             type="button"
//             onClick={switchLanguage}
//             disabled={activeLanguages.length < 2}
//             className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Switch language
//             {selectedLanguage ? ` (${selectedLanguage})` : ""}
//           </button>
//         </div>

//         <div className={grid}>
//           <Field
//             label="Default currency"
//             hint={
//               currencyMissing
//                 ? `Saved currency "${selectedCurrency}" no longer exists. Choose another.`
//                 : currencies.some((c) => c.isActive)
//                   ? undefined
//                   : "No active currencies. Add one in the Currencies list below."
//             }
//           >
//             <Select {...register("defaultCurrency")}>
//               {currencyOptions.length === 0 && !currencyMissing && (
//                 <option value="">No currencies available</option>
//               )}
//               {currencyMissing && (
//                 <option value={selectedCurrency}>{selectedCurrency} (missing)</option>
//               )}
//               {currencyOptions.map((c) => (
//                 <option key={c.code} value={c.code}>
//                   {c.code} — {c.name} ({c.symbol})
//                   {!c.isActive ? " · inactive" : ""}
//                 </option>
//               ))}
//             </Select>
//           </Field>

//           <Field
//             label="Default language"
//             hint={
//               languageMissing
//                 ? `Saved language "${selectedLanguage}" no longer exists. Choose another.`
//                 : languages.some((l) => l.isActive)
//                   ? undefined
//                   : "No active languages. Add one in the Languages list below."
//             }
//           >
//             <Select {...languageField}>
//               {languageOptions.length === 0 && !languageMissing && (
//                 <option value="">No languages available</option>
//               )}
//               {languageMissing && (
//                 <option value={selectedLanguage}>{selectedLanguage} (missing)</option>
//               )}
//               {languageOptions.map((l) => (
//                 <option key={l.code} value={l.code}>
//                   {l.nativeName} ({l.name})
//                   {!l.isActive ? " · inactive" : ""}
//                 </option>
//               ))}
//             </Select>
//           </Field>

//           <Field label="Timezone" hint="Used for dates and reports.">
//             <Select {...register("timezone")}>
//               {timezoneOptions.map((tz) => (
//                 <option key={tz} value={tz}>
//                   {tz}
//                 </option>
//               ))}
//             </Select>
//           </Field>

//           <Field label="Date format">
//             <Select {...register("dateFormat")}>
//               {DATE_FORMATS.map((f) => (
//                 <option key={f} value={f}>
//                   {f}
//                 </option>
//               ))}
//             </Select>
//           </Field>
//         </div>
//       </FormCard>

//       <CurrencyManager />
//       <LanguageManager />
//     </div>
//   );
// }

"use client";

import { useLocale } from "@/components/common/locale-provider";
import {
  useGetCurrenciesQuery,
  useGetLanguagesQuery,
} from "@/redux/api/settingsApi";
import { CurrencyManager, LanguageManager } from "./Catalog-manager";
import { Field, FormCard, fill, Select, grid } from "./Form-kit";
import { UseSettingsForm } from "./Use-settings-form";

const DATE_FORMATS = ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] as const;

const TIMEZONES: string[] = (() => {
  const intl = Intl as unknown as {
    supportedValuesOf?: (key: string) => string[];
  };
  return intl.supportedValuesOf?.("timeZone") ?? ["UTC", "Asia/Dhaka"];
})();

// Returns the code after `current` in `list`, wrapping around to the start.
function nextCode<T extends { code: string }>(
  list: T[],
  current: string | undefined,
): string | undefined {
  if (list.length === 0) return undefined;
  const idx = list.findIndex((item) => item.code === current);
  return list[(idx + 1) % list.length].code;
}

export function LocaleForm() {
  const { t, schoolLanguage, setLanguage } = useLocale();
  const { form, isLoading, isError, saving, onSave } = UseSettingsForm("locale");
  const { register, watch, setValue } = form;

  const currenciesQuery = useGetCurrenciesQuery();
  const languagesQuery = useGetLanguagesQuery();

  const selectedCurrency = watch("defaultCurrency");
  const selectedLanguage = watch("defaultLanguage");
  const selectedTimezone = watch("timezone");

  const currencies = currenciesQuery.data ?? [];
  const languages = languagesQuery.data ?? [];

  const currencyOptions = currencies.filter(
    (c) => c.isActive || c.code === selectedCurrency,
  );
  const languageOptions = languages.filter(
    (l) => l.isActive || l.code === selectedLanguage,
  );

  const activeCurrencies = currencies.filter((c) => c.isActive);
  const activeLanguages = languages.filter((l) => l.isActive);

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

  // Show the chosen language across the app right away (sidebar included).
  // Choosing the school default clears the override.
  const previewLanguage = (code: string) => {
    setLanguage(code === schoolLanguage ? null : code);
  };

  const switchCurrency = () => {
    const code = nextCode(activeCurrencies, selectedCurrency);
    if (code) setValue("defaultCurrency", code, { shouldDirty: true });
  };

  const switchLanguage = () => {
    const code = nextCode(activeLanguages, selectedLanguage);
    if (!code) return;
    setValue("defaultLanguage", code, { shouldDirty: true });
    previewLanguage(code);
  };

  // register() accepts onChange, so the field keeps its normal behavior
  // and also previews the language.
  const languageField = register("defaultLanguage", {
    onChange: (e) => previewLanguage(e.target.value),
  });

  const missingOption = (code: string | undefined) =>
    fill(t("settings.locale.missingOption"), { code: code ?? "" });

  return (
    <div className="flex flex-col space-y-3">
      <FormCard
        title={t("settings.locale.title")}
        description={t("settings.locale.description")}
        loading={isLoading || lookupsLoading}
        error={isError || lookupsError}
        saving={saving}
        onSubmit={onSave}
      >
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={switchCurrency}
            disabled={activeCurrencies.length < 2}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t("settings.locale.switchCurrency")}
            {selectedCurrency ? ` (${selectedCurrency})` : ""}
          </button>

          <button
            type="button"
            onClick={switchLanguage}
            disabled={activeLanguages.length < 2}
            className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t("settings.locale.switchLanguage")}
            {selectedLanguage ? ` (${selectedLanguage})` : ""}
          </button>
        </div>

        <div className={grid}>
          <Field
            label={t("settings.locale.defaultCurrency")}
            hint={
              currencyMissing
                ? fill(t("settings.locale.currencyMissing"), { code: selectedCurrency ?? "" })
                : currencies.some((c) => c.isActive)
                  ? undefined
                  : t("settings.locale.noActiveCurrencies")
            }
          >
            <Select {...register("defaultCurrency")}>
              {currencyOptions.length === 0 && !currencyMissing && (
                <option value="">{t("settings.locale.noCurrencies")}</option>
              )}
              {currencyMissing && (
                <option value={selectedCurrency}>{missingOption(selectedCurrency)}</option>
              )}
              {currencyOptions.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name} ({c.symbol})
                  {!c.isActive ? t("settings.locale.inactiveSuffix") : ""}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label={t("settings.locale.defaultLanguage")}
            hint={
              languageMissing
                ? fill(t("settings.locale.languageMissing"), { code: selectedLanguage ?? "" })
                : languages.some((l) => l.isActive)
                  ? undefined
                  : t("settings.locale.noActiveLanguages")
            }
          >
            <Select {...languageField}>
              {languageOptions.length === 0 && !languageMissing && (
                <option value="">{t("settings.locale.noLanguages")}</option>
              )}
              {languageMissing && (
                <option value={selectedLanguage}>{missingOption(selectedLanguage)}</option>
              )}
              {languageOptions.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                  {!l.isActive ? t("settings.locale.inactiveSuffix") : ""}
                </option>
              ))}
            </Select>
          </Field>

          <Field label={t("settings.locale.timezone")} hint={t("settings.locale.timezoneHint")}>
            <Select {...register("timezone")}>
              {timezoneOptions.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </Select>
          </Field>

          <Field label={t("settings.locale.dateFormat")}>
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