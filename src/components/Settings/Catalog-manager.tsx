// "use client";

// import { useMemo, useState, type FormEvent } from "react";
// import { toast } from "react-toastify";
// import {
//   useCreateCurrencyMutation,
//   useCreateLanguageMutation,
//   useDeleteCurrencyMutation,
//   useDeleteLanguageMutation,
//   useGetCurrenciesQuery,
//   useGetLanguagesQuery,
//   useUpdateCurrencyMutation,
//   useUpdateLanguageMutation,
// } from "@/redux/api/settingsApi";
// import { getErrorMessage } from "./Use-settings-form";
// import { Field, Section, Select, grid } from "./Form-kit";
// import { CURRENCY_PRESETS, LANGUAGE_PRESETS } from "./Catalog-presets";

// /* ============================ shared ============================ */

// /** Runs an API call and shows the outcome as a toast. */
// async function run(fn: () => Promise<unknown>, success: string) {
//   try {
//     await fn();
//     toast.success(success);
//   } catch (err) {
//     toast.error(getErrorMessage(err));
//   }
// }

// const tableCls = "w-full text-left text-sm";
// const thCls = "px-3 py-2 text-xs font-medium uppercase tracking-wide text-slate-500";
// const tdCls = "px-3 py-2 text-slate-700";
// const rowBtnCls =
//   "rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";

// /** Enabled: solid indigo. Disabled: visible grey with a border. Never relies on brand variables. */
// const addBtnEnabled =
//   "inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30";
// const addBtnDisabled =
//   "inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-500";

// type Option = { value: string; label: string };
// type Detail = { label: string; value: string };

// type AddFormProps = {
//   fieldLabel: string;
//   options: Option[];
//   selected: string;
//   onSelect: (value: string) => void;
//   details: Detail[];
//   submitLabel: string;
//   savingLabel: string;
//   saving: boolean;
//   noneLeftText: string;
//   onSubmit: () => void;
// };

// /**
//  * Dropdown, preview of the chosen item, and a submit button that is always visible.
//  * Pressing Enter in the dropdown submits too.
//  */
// function AddForm({
//   fieldLabel,
//   options,
//   selected,
//   onSelect,
//   details,
//   submitLabel,
//   savingLabel,
//   saving,
//   noneLeftText,
//   onSubmit,
// }: AddFormProps) {
//   const noneLeft = options.length === 0;
//   const canSubmit = Boolean(selected) && !saving && !noneLeft;
//   const singular = fieldLabel.toLowerCase();

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (canSubmit) onSubmit();
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="space-y-5 rounded-xl border border-slate-200 bg-slate-50/60 p-5"
//     >
//       <Section title={`Add ${singular}`}>
//         <Field
//           label={fieldLabel}
//           hint={noneLeft ? noneLeftText : "Pick one from the list."}
//         >
//           <Select
//             value={selected}
//             onChange={(e) => onSelect(e.target.value)}
//             disabled={noneLeft || saving}
//           >
//             <option value="">Select {singular}…</option>
//             {options.map((o) => (
//               <option key={o.value} value={o.value}>
//                 {o.label}
//               </option>
//             ))}
//           </Select>
//         </Field>
//       </Section>

//       {selected && details.length > 0 && (
//         <div className={grid}>
//           {details.map((d) => (
//             <Field key={d.label} label={d.label}>
//               <div className="flex h-11 items-center rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-700">
//                 {d.value}
//               </div>
//             </Field>
//           ))}
//         </div>
//       )}

//       <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
//         <p className="text-xs text-slate-500">
//           {!selected && !noneLeft ? `Select a ${singular} to enable the button.` : ""}
//         </p>

//         <button
//           type="submit"
//           disabled={!canSubmit}
//           className={canSubmit ? addBtnEnabled : addBtnDisabled}
//         >
//           {saving ? savingLabel : submitLabel}
//         </button>
//       </div>
//     </form>
//   );
// }

// /* ============================ currencies ============================ */

// export function CurrencyManager() {
//   const { data: currencies = [], isLoading } = useGetCurrenciesQuery();
//   const [createCurrency, { isLoading: creating }] = useCreateCurrencyMutation();
//   const [updateCurrency] = useUpdateCurrencyMutation();
//   const [deleteCurrency] = useDeleteCurrencyMutation();

//   const [selected, setSelected] = useState("");

//   // Only offer currencies that aren't already saved
//   const options = useMemo<Option[]>(
//     () =>
//       CURRENCY_PRESETS.filter((p) => !currencies.some((c) => c.code === p.code)).map(
//         (p) => ({ value: p.code, label: `${p.code} — ${p.name} (${p.symbol})` }),
//       ),
//     [currencies],
//   );

//   const preset = CURRENCY_PRESETS.find((p) => p.code === selected);

//   const onAdd = () => {
//     console.log(preset)
//     if (!preset) return;
//     run(async () => {
//       await createCurrency({ ...preset, isActive: true }).unwrap();
//       setSelected("");
//     }, `${preset.code} added`);
//   };

//   return (
//     <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
//       <h3 className="text-base font-semibold text-slate-900">Currencies</h3>

//       {isLoading ? (
//         <p className="text-sm text-slate-500">Loading…</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className={tableCls}>
//             <thead>
//               <tr>
//                 <th className={thCls}>Code</th>
//                 <th className={thCls}>Name</th>
//                 <th className={thCls}>Symbol</th>
//                 <th className={thCls}>Decimals</th>
//                 <th className={thCls}>Status</th>
//                 <th className={thCls}>Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {currencies.map((c) => (
//                 <tr key={c.code}>
//                   <td className={`${tdCls} font-mono`}>{c.code}</td>
//                   <td className={tdCls}>{c.name}</td>
//                   <td className={tdCls}>{c.symbol}</td>
//                   <td className={tdCls}>{c.decimals}</td>
//                   <td className={tdCls}>
//                     {c.isDefault ? "Default" : c.isActive ? "Active" : "Inactive"}
//                   </td>
//                   <td className={`${tdCls} space-x-2`}>
//                     <button
//                       type="button"
//                       className={rowBtnCls}
//                       disabled={c.isDefault || !c.isActive}
//                       onClick={() =>
//                         run(
//                           () => updateCurrency({ code: c.code, isDefault: true }).unwrap(),
//                           `${c.code} is now the default`,
//                         )
//                       }
//                     >
//                       Set default
//                     </button>
//                     <button
//                       type="button"
//                       className={rowBtnCls}
//                       disabled={c.isDefault}
//                       onClick={() =>
//                         run(
//                           () =>
//                             updateCurrency({ code: c.code, isActive: !c.isActive }).unwrap(),
//                           c.isActive ? `${c.code} deactivated` : `${c.code} activated`,
//                         )
//                       }
//                     >
//                       {c.isActive ? "Deactivate" : "Activate"}
//                     </button>
//                     <button
//                       type="button"
//                       className={`${rowBtnCls} text-red-700`}
//                       disabled={c.isDefault}
//                       onClick={() =>
//                         run(() => deleteCurrency(c.code).unwrap(), `${c.code} deleted`)
//                       }
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <AddForm
//         fieldLabel="Currency"
//         options={options}
//         selected={selected}
//         onSelect={setSelected}
//         details={
//           preset
//             ? [
//                 { label: "Name", value: preset.name },
//                 { label: "Symbol", value: preset.symbol },
//                 { label: "Decimal places", value: String(preset.decimals) },
//               ]
//             : []
//         }
//         submitLabel="Add currency"
//         savingLabel="Adding…"
//         saving={creating}
//         noneLeftText="All available currencies are already added."
//         onSubmit={onAdd}
//       />
//     </section>
//   );
// }

// /* ============================ languages ============================ */

// export function LanguageManager() {
//   const { data: languages = [], isLoading } = useGetLanguagesQuery();
//   const [createLanguage, { isLoading: creating }] = useCreateLanguageMutation();
//   const [updateLanguage] = useUpdateLanguageMutation();
//   const [deleteLanguage] = useDeleteLanguageMutation();

//   const [selected, setSelected] = useState("");

//   const options = useMemo<Option[]>(
//     () =>
//       LANGUAGE_PRESETS.filter((p) => !languages.some((l) => l.code === p.code)).map(
//         (p) => ({ value: p.code, label: `${p.name} — ${p.nativeName} (${p.code})` }),
//       ),
//     [languages],
//   );

//   const preset = LANGUAGE_PRESETS.find((p) => p.code === selected);

//   const onAdd = () => {
//     if (!preset) return;
//     run(async () => {
//       await createLanguage({ ...preset, isActive: true }).unwrap();
//       setSelected("");
//     }, `${preset.name} added`);
//   };

//   return (
//     <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
//       <h3 className="text-base font-semibold text-slate-900">Languages</h3>

//       {isLoading ? (
//         <p className="text-sm text-slate-500">Loading…</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className={tableCls}>
//             <thead>
//               <tr>
//                 <th className={thCls}>Code</th>
//                 <th className={thCls}>Name</th>
//                 <th className={thCls}>Native name</th>
//                 <th className={thCls}>Direction</th>
//                 <th className={thCls}>Status</th>
//                 <th className={thCls}>Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {languages.map((l) => (
//                 <tr key={l.code}>
//                   <td className={`${tdCls} font-mono`}>{l.code}</td>
//                   <td className={tdCls}>{l.name}</td>
//                   <td className={tdCls}>{l.nativeName}</td>
//                   <td className={tdCls}>{l.direction.toUpperCase()}</td>
//                   <td className={tdCls}>
//                     {l.isDefault ? "Default" : l.isActive ? "Active" : "Inactive"}
//                   </td>
//                   <td className={`${tdCls} space-x-2`}>
//                     <button
//                       type="button"
//                       className={rowBtnCls}
//                       disabled={l.isDefault || !l.isActive}
//                       onClick={() =>
//                         run(
//                           () => updateLanguage({ code: l.code, isDefault: true }).unwrap(),
//                           `${l.name} is now the default`,
//                         )
//                       }
//                     >
//                       Set default
//                     </button>
//                     <button
//                       type="button"
//                       className={rowBtnCls}
//                       disabled={l.isDefault}
//                       onClick={() =>
//                         run(
//                           () =>
//                             updateLanguage({ code: l.code, isActive: !l.isActive }).unwrap(),
//                           l.isActive ? `${l.name} deactivated` : `${l.name} activated`,
//                         )
//                       }
//                     >
//                       {l.isActive ? "Deactivate" : "Activate"}
//                     </button>
//                     <button
//                       type="button"
//                       className={`${rowBtnCls} text-red-700`}
//                       disabled={l.isDefault}
//                       onClick={() =>
//                         run(() => deleteLanguage(l.code).unwrap(), `${l.name} deleted`)
//                       }
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <AddForm
//         fieldLabel="Language"
//         options={options}
//         selected={selected}
//         onSelect={setSelected}
//         details={
//           preset
//             ? [
//                 { label: "Code", value: preset.code },
//                 { label: "Native name", value: preset.nativeName },
//                 {
//                   label: "Direction",
//                   value: preset.direction === "rtl" ? "Right to left" : "Left to right",
//                 },
//               ]
//             : []
//         }
//         submitLabel="Add language"
//         savingLabel="Adding…"
//         saving={creating}
//         noneLeftText="All available languages are already added."
//         onSubmit={onAdd}
//       />
//     </section>
//   );
// }

"use client";

import { useMemo, useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { useLocale } from "@/components/common/locale-provider";
import {
  useCreateCurrencyMutation,
  useCreateLanguageMutation,
  useDeleteCurrencyMutation,
  useDeleteLanguageMutation,
  useGetCurrenciesQuery,
  useGetLanguagesQuery,
  useUpdateCurrencyMutation,
  useUpdateLanguageMutation,
} from "@/redux/api/settingsApi";
import { getErrorMessage } from "./Use-settings-form";
import { Field, fill, Section, Select, grid } from "./Form-kit";
import { CURRENCY_PRESETS, LANGUAGE_PRESETS } from "./Catalog-presets";

/* ============================ shared ============================ */

/** Runs an API call and shows the outcome as a toast. */
async function run(fn: () => Promise<unknown>, success: string, fallback: string) {
  try {
    await fn();
    toast.success(success);
  } catch (err) {
    toast.error(getErrorMessage(err, fallback));
  }
}

const tableCls = "w-full text-left text-sm";
const thCls = "px-3 py-2 text-xs font-medium uppercase tracking-wide text-slate-500";
const tdCls = "px-3 py-2 text-slate-700";
const rowBtnCls =
  "rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";

/** Enabled: solid blue. Disabled: visible grey with a border. */
const addBtnEnabled =
  "inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30";
const addBtnDisabled =
  "inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-500";

type Option = { value: string; label: string };
type Detail = { label: string; value: string };

type AddFormProps = {
  heading: string;
  fieldLabel: string;
  placeholder: string;
  enableHint: string;
  options: Option[];
  selected: string;
  onSelect: (value: string) => void;
  details: Detail[];
  submitLabel: string;
  saving: boolean;
  noneLeftText: string;
  onSubmit: () => void;
};

/**
 * Dropdown, preview of the chosen item, and a submit button that is always visible.
 * Pressing Enter in the dropdown submits too.
 */
function AddForm({
  heading,
  fieldLabel,
  placeholder,
  enableHint,
  options,
  selected,
  onSelect,
  details,
  submitLabel,
  saving,
  noneLeftText,
  onSubmit,
}: AddFormProps) {
  const { t } = useLocale();
  const noneLeft = options.length === 0;
  const canSubmit = Boolean(selected) && !saving && !noneLeft;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (canSubmit) onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-slate-200 bg-slate-50/60 p-5"
    >
      <Section title={heading}>
        <Field
          label={fieldLabel}
          hint={noneLeft ? noneLeftText : t("settings.catalog.pickOne")}
        >
          <Select
            value={selected}
            onChange={(e) => onSelect(e.target.value)}
            disabled={noneLeft || saving}
          >
            <option value="">{placeholder}</option>
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
      </Section>

      {selected && details.length > 0 && (
        <div className={grid}>
          {details.map((d) => (
            <Field key={d.label} label={d.label}>
              <div className="flex h-11 items-center rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-700">
                {d.value}
              </div>
            </Field>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
        <p className="text-xs text-slate-500">
          {!selected && !noneLeft ? enableHint : ""}
        </p>

        <button
          type="submit"
          disabled={!canSubmit}
          className={canSubmit ? addBtnEnabled : addBtnDisabled}
        >
          {saving ? t("settings.catalog.adding") : submitLabel}
        </button>
      </div>
    </form>
  );
}

/* ============================ currencies ============================ */

export function CurrencyManager() {
  const { t } = useLocale();
  const runT = (fn: () => Promise<unknown>, success: string) =>
    run(fn, success, t("settings.form.genericError"));

  const { data: currencies = [], isLoading } = useGetCurrenciesQuery();
  const [createCurrency, { isLoading: creating }] = useCreateCurrencyMutation();
  const [updateCurrency] = useUpdateCurrencyMutation();
  const [deleteCurrency] = useDeleteCurrencyMutation();

  const [selected, setSelected] = useState("");

  // Only offer currencies that aren't already saved
  const options = useMemo<Option[]>(
    () =>
      CURRENCY_PRESETS.filter((p) => !currencies.some((c) => c.code === p.code)).map(
        (p) => ({ value: p.code, label: `${p.code} — ${p.name} (${p.symbol})` }),
      ),
    [currencies],
  );

  const preset = CURRENCY_PRESETS.find((p) => p.code === selected);

  const onAdd = () => {
    if (!preset) return;
    runT(async () => {
      await createCurrency({ ...preset, isActive: true }).unwrap();
      setSelected("");
    }, fill(t("settings.catalog.toastAdded"), { name: preset.code }));
  };

  return (
    <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
      <h3 className="text-base font-semibold text-slate-900">
        {t("settings.catalog.currencies")}
      </h3>

      {isLoading ? (
        <p className="text-sm text-slate-500">{t("settings.catalog.loading")}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className={tableCls}>
            <thead>
              <tr>
                <th className={thCls}>{t("settings.catalog.code")}</th>
                <th className={thCls}>{t("settings.catalog.name")}</th>
                <th className={thCls}>{t("settings.catalog.symbol")}</th>
                <th className={thCls}>{t("settings.catalog.decimals")}</th>
                <th className={thCls}>{t("settings.catalog.status")}</th>
                <th className={thCls}>{t("settings.catalog.actions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currencies.map((c) => (
                <tr key={c.code}>
                  <td className={`${tdCls} font-mono`}>{c.code}</td>
                  <td className={tdCls}>{c.name}</td>
                  <td className={tdCls}>{c.symbol}</td>
                  <td className={tdCls}>{c.decimals}</td>
                  <td className={tdCls}>
                    {c.isDefault
                      ? t("settings.catalog.statusDefault")
                      : c.isActive
                        ? t("settings.catalog.statusActive")
                        : t("settings.catalog.statusInactive")}
                  </td>
                  <td className={`${tdCls} space-x-2`}>
                    <button
                      type="button"
                      className={rowBtnCls}
                      disabled={c.isDefault || !c.isActive}
                      onClick={() =>
                        runT(
                          () => updateCurrency({ code: c.code, isDefault: true }).unwrap(),
                          fill(t("settings.catalog.toastDefault"), { name: c.code }),
                        )
                      }
                    >
                      {t("settings.catalog.setDefault")}
                    </button>
                    <button
                      type="button"
                      className={rowBtnCls}
                      disabled={c.isDefault}
                      onClick={() =>
                        runT(
                          () =>
                            updateCurrency({ code: c.code, isActive: !c.isActive }).unwrap(),
                          fill(
                            t(
                              c.isActive
                                ? "settings.catalog.toastDeactivated"
                                : "settings.catalog.toastActivated",
                            ),
                            { name: c.code },
                          ),
                        )
                      }
                    >
                      {c.isActive
                        ? t("settings.catalog.deactivate")
                        : t("settings.catalog.activate")}
                    </button>
                    <button
                      type="button"
                      className={`${rowBtnCls} text-red-700`}
                      disabled={c.isDefault}
                      onClick={() =>
                        runT(
                          () => deleteCurrency(c.code).unwrap(),
                          fill(t("settings.catalog.toastDeleted"), { name: c.code }),
                        )
                      }
                    >
                      {t("settings.catalog.delete")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AddForm
        heading={t("settings.catalog.addCurrency")}
        fieldLabel={t("settings.catalog.currencies").replace(/s$/, "")}
        placeholder={t("settings.catalog.selectCurrency")}
        enableHint={t("settings.catalog.selectToEnableCurrency")}
        options={options}
        selected={selected}
        onSelect={setSelected}
        details={
          preset
            ? [
                { label: t("settings.catalog.name"), value: preset.name },
                { label: t("settings.catalog.symbol"), value: preset.symbol },
                { label: t("settings.catalog.decimalPlaces"), value: String(preset.decimals) },
              ]
            : []
        }
        submitLabel={t("settings.catalog.addCurrency")}
        saving={creating}
        noneLeftText={t("settings.catalog.noCurrencyLeft")}
        onSubmit={onAdd}
      />
    </section>
  );
}

/* ============================ languages ============================ */

export function LanguageManager() {
  const { t } = useLocale();
  const runT = (fn: () => Promise<unknown>, success: string) =>
    run(fn, success, t("settings.form.genericError"));

  const { data: languages = [], isLoading } = useGetLanguagesQuery();
  const [createLanguage, { isLoading: creating }] = useCreateLanguageMutation();
  const [updateLanguage] = useUpdateLanguageMutation();
  const [deleteLanguage] = useDeleteLanguageMutation();

  const [selected, setSelected] = useState("");

  const options = useMemo<Option[]>(
    () =>
      LANGUAGE_PRESETS.filter((p) => !languages.some((l) => l.code === p.code)).map(
        (p) => ({ value: p.code, label: `${p.name} — ${p.nativeName} (${p.code})` }),
      ),
    [languages],
  );

  const preset = LANGUAGE_PRESETS.find((p) => p.code === selected);

  const onAdd = () => {
    if (!preset) return;
    runT(async () => {
      await createLanguage({ ...preset, isActive: true }).unwrap();
      setSelected("");
    }, fill(t("settings.catalog.toastAdded"), { name: preset.name }));
  };

  return (
    <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
      <h3 className="text-base font-semibold text-slate-900">
        {t("settings.catalog.languages")}
      </h3>

      {isLoading ? (
        <p className="text-sm text-slate-500">{t("settings.catalog.loading")}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className={tableCls}>
            <thead>
              <tr>
                <th className={thCls}>{t("settings.catalog.code")}</th>
                <th className={thCls}>{t("settings.catalog.name")}</th>
                <th className={thCls}>{t("settings.catalog.nativeName")}</th>
                <th className={thCls}>{t("settings.catalog.direction")}</th>
                <th className={thCls}>{t("settings.catalog.status")}</th>
                <th className={thCls}>{t("settings.catalog.actions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {languages.map((l) => (
                <tr key={l.code}>
                  <td className={`${tdCls} font-mono`}>{l.code}</td>
                  <td className={tdCls}>{l.name}</td>
                  <td className={tdCls}>{l.nativeName}</td>
                  <td className={tdCls}>
                    {l.direction === "rtl"
                      ? t("settings.catalog.rtl")
                      : t("settings.catalog.ltr")}
                  </td>
                  <td className={tdCls}>
                    {l.isDefault
                      ? t("settings.catalog.statusDefault")
                      : l.isActive
                        ? t("settings.catalog.statusActive")
                        : t("settings.catalog.statusInactive")}
                  </td>
                  <td className={`${tdCls} space-x-2`}>
                    <button
                      type="button"
                      className={rowBtnCls}
                      disabled={l.isDefault || !l.isActive}
                      onClick={() =>
                        runT(
                          () => updateLanguage({ code: l.code, isDefault: true }).unwrap(),
                          fill(t("settings.catalog.toastDefault"), { name: l.name }),
                        )
                      }
                    >
                      {t("settings.catalog.setDefault")}
                    </button>
                    <button
                      type="button"
                      className={rowBtnCls}
                      disabled={l.isDefault}
                      onClick={() =>
                        runT(
                          () =>
                            updateLanguage({ code: l.code, isActive: !l.isActive }).unwrap(),
                          fill(
                            t(
                              l.isActive
                                ? "settings.catalog.toastDeactivated"
                                : "settings.catalog.toastActivated",
                            ),
                            { name: l.name },
                          ),
                        )
                      }
                    >
                      {l.isActive
                        ? t("settings.catalog.deactivate")
                        : t("settings.catalog.activate")}
                    </button>
                    <button
                      type="button"
                      className={`${rowBtnCls} text-red-700`}
                      disabled={l.isDefault}
                      onClick={() =>
                        runT(
                          () => deleteLanguage(l.code).unwrap(),
                          fill(t("settings.catalog.toastDeleted"), { name: l.name }),
                        )
                      }
                    >
                      {t("settings.catalog.delete")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AddForm
        heading={t("settings.catalog.addLanguage")}
        fieldLabel={t("settings.catalog.languages").replace(/s$/, "")}
        placeholder={t("settings.catalog.selectLanguage")}
        enableHint={t("settings.catalog.selectToEnableLanguage")}
        options={options}
        selected={selected}
        onSelect={setSelected}
        details={
          preset
            ? [
                { label: t("settings.catalog.code"), value: preset.code },
                { label: t("settings.catalog.nativeName"), value: preset.nativeName },
                {
                  label: t("settings.catalog.direction"),
                  value:
                    preset.direction === "rtl"
                      ? t("settings.catalog.rtl")
                      : t("settings.catalog.ltr"),
                },
              ]
            : []
        }
        submitLabel={t("settings.catalog.addLanguage")}
        saving={creating}
        noneLeftText={t("settings.catalog.noLanguageLeft")}
        onSubmit={onAdd}
      />
    </section>
  );
}