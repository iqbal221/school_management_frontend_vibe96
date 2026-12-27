
// "use client";

// import {
//   useMemo,
//   useRef,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
// } from "react";
// import Link from "next/link";
// import { ChevronDown, Loader2, Printer, Receipt, Search } from "lucide-react";
// import { useReactToPrint } from "react-to-print";
// import { toast } from "react-toastify";
// import { useEntryFeessQuery } from "@/redux/api/entryFeesApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const CURRENCY = "$";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const SELECT_CLASS =
//   "h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// interface FilterData {
//   name: string;
//   admission: string;
//   roll: string;
//   fees: string;
// }

// interface PaymentRecord {
//   id?: string;
//   _id?: string;
//   name?: string;
//   admission?: string | number;
//   roll?: string | number;
//   feesType?: string;
//   fees?: string;
//   amount?: number | string;
//   entryDate?: string;
//   comment?: string;
// }

// const EMPTY_FILTERS: FilterData = {
//   name: "",
//   admission: "",
//   roll: "",
//   fees: "",
// };

// // --------------------------------------------------
// // Helpers
// // --------------------------------------------------

// // Date only, read without timezone shifting.
// const formatDate = (value?: string) => {
//   if (!value) return "–";

//   const datePart = String(value).slice(0, 10);
//   const parsed = new Date(`${datePart}T00:00:00`);

//   if (Number.isNaN(parsed.getTime())) return "–";

//   return parsed.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const formatAmount = (value?: number | string) =>
//   `${CURRENCY} ${Number(value || 0).toLocaleString("en-US")}`;

// const titleCase = (value?: string) =>
//   value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : "–";

// const sortNumeric = (values: string[]) =>
//   values.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// interface FilterSelectProps {
//   id: string;
//   label: string;
//   name: keyof FilterData;
//   value: string;
//   placeholder: string;
//   options: string[];
//   disabled?: boolean;
//   onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
// }

// const FilterSelect = ({
//   id,
//   label,
//   name,
//   value,
//   placeholder,
//   options,
//   disabled = false,
//   onChange,
// }: FilterSelectProps) => (
//   <div className="min-w-0">
//     <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//     </label>

//     <div className="relative">
//       <select
//         id={id}
//         name={name}
//         value={value}
//         onChange={onChange}
//         disabled={disabled}
//         className={SELECT_CLASS}
//       >
//         <option value="">{placeholder}</option>
//         {options.map((option) => (
//           <option key={option} value={option}>
//             {option}
//           </option>
//         ))}
//       </select>

//       <ChevronDown
//         size={16}
//         aria-hidden="true"
//         className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//       />
//     </div>
//   </div>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const PaymentHistoryPage = () => {
//   const printRef = useRef<HTMLElement>(null);

//   const [filters, setFilters] = useState<FilterData>(EMPTY_FILTERS);
//   const [results, setResults] = useState<PaymentRecord[]>([]);
//   const [hasSearched, setHasSearched] = useState(false);

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading } = useEntryFeessQuery({ limit: 50, page: 1 });

//   const payments: PaymentRecord[] = useMemo(
//     () => data?.entryFees ?? [],
//     [data],
//   );

//   // --------------------------------------------------
//   // Dependent dropdown options
//   // Each list is built from the rows that match the choices above it.
//   // --------------------------------------------------

//   const studentNames = useMemo(
//     () =>
//       Array.from(
//         new Set(payments.map((p) => p.name).filter((n): n is string => Boolean(n))),
//       ).sort((a, b) => a.localeCompare(b)),
//     [payments],
//   );

//   const byName = useMemo(
//     () =>
//       payments.filter((p) => !filters.name || p.name === filters.name),
//     [payments, filters.name],
//   );

//   const classOptions = useMemo(
//     () =>
//       sortNumeric(
//         Array.from(
//           new Set(
//             byName
//               .map((p) => p.admission)
//               .filter((v) => v !== undefined && v !== null && v !== "")
//               .map(String),
//           ),
//         ),
//       ),
//     [byName],
//   );

//   const byClass = useMemo(
//     () =>
//       byName.filter(
//         (p) => !filters.admission || String(p.admission) === filters.admission,
//       ),
//     [byName, filters.admission],
//   );

//   const rollOptions = useMemo(
//     () =>
//       sortNumeric(
//         Array.from(
//           new Set(
//             byClass
//               .map((p) => p.roll)
//               .filter((v) => v !== undefined && v !== null && v !== "")
//               .map(String),
//           ),
//         ),
//       ),
//     [byClass],
//   );

//   const byRoll = useMemo(
//     () =>
//       byClass.filter((p) => !filters.roll || String(p.roll) === filters.roll),
//     [byClass, filters.roll],
//   );

//   const feeOptions = useMemo(
//     () =>
//       Array.from(
//         new Set(byRoll.map((p) => p.fees).filter((f): f is string => Boolean(f))),
//       ).sort((a, b) => a.localeCompare(b)),
//     [byRoll],
//   );

//   const hasFilters = Object.values(filters).some(Boolean);

//   const totalAmount = useMemo(
//     () => results.reduce((sum, p) => sum + Number(p.amount || 0), 0),
//     [results],
//   );

//   // --------------------------------------------------
//   // Handlers
//   // --------------------------------------------------

//   // Changing a higher-level filter clears the lower ones that depend on it.
//   const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const { name, value } = e.target;

//     setFilters((prev) => {
//       if (name === "name") return { name: value, admission: "", roll: "", fees: "" };
//       if (name === "admission") return { ...prev, admission: value, roll: "", fees: "" };
//       if (name === "roll") return { ...prev, roll: value, fees: "" };
//       return { ...prev, fees: value };
//     });

//     setResults([]);
//     setHasSearched(false);
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const matches = payments.filter(
//       (p) =>
//         (!filters.name || p.name === filters.name) &&
//         (!filters.admission || String(p.admission) === filters.admission) &&
//         (!filters.roll || String(p.roll) === filters.roll) &&
//         (!filters.fees || p.fees === filters.fees),
//     );

//     setResults(matches);
//     setHasSearched(true);
//   };

//   const handleReset = () => {
//     setFilters(EMPTY_FILTERS);
//     setResults([]);
//     setHasSearched(false);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: "Payment-History-Report",
//     onPrintError: (location, error) => {
//       console.error(`Print error at ${location}:`, error);
//       toast.error("Could not print payment history.");
//     },
//   });

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         {/* HEADER */}

//         <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Payment history
//           </h1>

//           <button
//             type="button"
//             onClick={() => handlePrint()}
//             disabled={results.length === 0}
//             className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//           >
//             <Printer size={16} aria-hidden="true" />
//             Print
//           </button>
//         </header>

//         {/* FILTERS */}

//         <form
//           onSubmit={handleSubmit}
//           className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
//         >
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//             <FilterSelect
//               id="filter-name"
//               label="Student"
//               name="name"
//               value={filters.name}
//               onChange={handleChange}
//               options={studentNames}
//               placeholder="All students"
//             />

//             <FilterSelect
//               id="filter-class"
//               label="Class"
//               name="admission"
//               value={filters.admission}
//               onChange={handleChange}
//               options={classOptions}
//               placeholder="All classes"
//               disabled={!filters.name}
//             />

//             <FilterSelect
//               id="filter-roll"
//               label="Roll number"
//               name="roll"
//               value={filters.roll}
//               onChange={handleChange}
//               options={rollOptions}
//               placeholder="All rolls"
//               disabled={!filters.name}
//             />

//             <FilterSelect
//               id="filter-fee"
//               label="Fee category"
//               name="fees"
//               value={filters.fees}
//               onChange={handleChange}
//               options={feeOptions}
//               placeholder="All fees"
//               disabled={!filters.name}
//             />
//           </div>

//           <div className="mt-5 flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
//             {hasFilters ? (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className={`self-start rounded text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline sm:self-auto ${FOCUS_RING}`}
//               >
//                 Reset filters
//               </button>
//             ) : (
//               <span />
//             )}

//             <button
//               type="submit"
//               disabled={isLoading}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//             >
//               {isLoading ? (
//                 <Loader2 size={16} className="animate-spin" aria-hidden="true" />
//               ) : (
//                 <Search size={16} aria-hidden="true" />
//               )}
//               Find payments
//             </button>
//           </div>
//         </form>

//         {/* RESULTS */}

//         <section
//           ref={printRef}
//           className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none"
//         >
//           {results.length > 0 && (
//             <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
//               <p className="text-sm text-slate-500">
//                 <span className="font-semibold text-slate-900 tabular-nums">
//                   {results.length}
//                 </span>{" "}
//                 {results.length === 1 ? "payment" : "payments"}
//               </p>

//               <p className="text-sm text-slate-500">
//                 Total{" "}
//                 <span className="font-semibold text-slate-900 tabular-nums">
//                   {formatAmount(totalAmount)}
//                 </span>
//               </p>
//             </div>
//           )}

//           {results.length === 0 ? (
//             <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
//               <p className="text-sm text-slate-500">
//                 {isLoading
//                   ? "Loading payments…"
//                   : hasSearched
//                     ? "No payments match these filters."
//                     : "Choose filters and select Find payments to view history."}
//               </p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full min-w-[800px] border-collapse text-left text-sm">
//                 <caption className="sr-only">Payment history for the selected filters</caption>

//                 <thead>
//                   <tr className="border-b border-slate-200 bg-slate-50">
//                     <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       No.
//                     </th>
//                     <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Student
//                     </th>
//                     <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Date
//                     </th>
//                     <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Fee type
//                     </th>
//                     <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Fee category
//                     </th>
//                     <th scope="col" className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       Amount
//                     </th>
//                     <th scope="col" className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500 print:hidden">
//                       <span className="sr-only">Voucher</span>
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-100">
//                   {results.map((item, index) => {
//                     const paymentId = item.id || item._id;

//                     return (
//                       <tr
//                         key={paymentId || `${item.name}-${item.roll}-${index}`}
//                         className="transition-colors duration-150 hover:bg-slate-50"
//                       >
//                         <td className="px-5 py-3.5 tabular-nums text-slate-400">
//                           {String(index + 1).padStart(2, "0")}
//                         </td>

//                         <td className="px-5 py-3.5">
//                           <p className="font-medium text-slate-900">
//                             {item.name || "–"}
//                           </p>
//                           <p className="text-xs text-slate-500">
//                             Class {item.admission ?? "–"}
//                             <span className="mx-1.5 text-slate-300">·</span>
//                             Roll {item.roll ?? "–"}
//                           </p>
//                         </td>

//                         <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
//                           {formatDate(item.entryDate)}
//                         </td>

//                         <td className="px-5 py-3.5 text-slate-600">
//                           {titleCase(item.feesType)}
//                         </td>

//                         <td className="px-5 py-3.5 text-slate-600">
//                           {item.fees || "–"}
//                         </td>

//                         <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900">
//                           {formatAmount(item.amount)}
//                         </td>

//                         <td className="px-5 py-3.5 text-right print:hidden">
//                           {paymentId ? (
//                             <Link
//                               href={`/feesManagement/moneyReceipt/${paymentId}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 ${FOCUS_RING}`}
//                             >
//                               <Receipt size={14} aria-hidden="true" />
//                               Voucher
//                             </Link>
//                           ) : (
//                             <span className="text-sm text-slate-400">–</span>
//                           )}
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default PaymentHistoryPage;

"use client";

import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import { ChevronDown, Loader2, Printer, Receipt, Search } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";
import { useEntryFeessQuery } from "@/redux/api/entryFeesApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const SELECT_CLASS =
  "h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const TH_CLASS =
  "px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500";

interface FilterData {
  name: string;
  admission: string;
  roll: string;
  fees: string;
}

interface PaymentRecord {
  id?: string;
  _id?: string;
  name?: string;
  admission?: string | number;
  roll?: string | number;
  feesType?: string;
  fees?: string;
  amount?: number | string;
  entryDate?: string;
  comment?: string;
}

const EMPTY_FILTERS: FilterData = {
  name: "",
  admission: "",
  roll: "",
  fees: "",
};

// --------------------------------------------------
// Helpers
// --------------------------------------------------

// Replaces {name} placeholders, e.g. fill("Roll {roll}", { roll: 4 })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

const sortNumeric = (values: string[]) =>
  values.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

interface FilterSelectProps {
  id: string;
  label: string;
  name: keyof FilterData;
  value: string;
  placeholder: string;
  options: string[];
  disabled?: boolean;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}

const FilterSelect = ({
  id,
  label,
  name,
  value,
  placeholder,
  options,
  disabled = false,
  onChange,
}: FilterSelectProps) => (
  <div className="min-w-0">
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
    </label>

    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={SELECT_CLASS}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <ChevronDown
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
    </div>
  </div>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const PaymentHistoryPage = () => {
  const { t, language, money, date } = useLocale();

  const printRef = useRef<HTMLElement>(null);

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  // Date-only values use the school's date format.
  const formatDate = (value?: string) => {
    if (!value) return "–";
    return date(String(value).slice(0, 10));
  };

  // Capitalises the first letter; the fee type text itself is data.
  const titleCase = (value?: string) =>
    value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : "–";

  const [filters, setFilters] = useState<FilterData>(EMPTY_FILTERS);
  const [results, setResults] = useState<PaymentRecord[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading } = useEntryFeessQuery({ limit: 50, page: 1 });

  const payments: PaymentRecord[] = useMemo(
    () => data?.entryFees ?? [],
    [data],
  );

  // --------------------------------------------------
  // Dependent dropdown options
  // Each list is built from the rows that match the choices above it.
  // --------------------------------------------------

  const studentNames = useMemo(
    () =>
      Array.from(
        new Set(
          payments
            .map((p) => p.name)
            .filter((n): n is string => Boolean(n)),
        ),
      ).sort((a, b) => a.localeCompare(b, language)),
    [payments, language],
  );

  const byName = useMemo(
    () => payments.filter((p) => !filters.name || p.name === filters.name),
    [payments, filters.name],
  );

  const classOptions = useMemo(
    () =>
      sortNumeric(
        Array.from(
          new Set(
            byName
              .map((p) => p.admission)
              .filter((v) => v !== undefined && v !== null && v !== "")
              .map(String),
          ),
        ),
      ),
    [byName],
  );

  const byClass = useMemo(
    () =>
      byName.filter(
        (p) => !filters.admission || String(p.admission) === filters.admission,
      ),
    [byName, filters.admission],
  );

  const rollOptions = useMemo(
    () =>
      sortNumeric(
        Array.from(
          new Set(
            byClass
              .map((p) => p.roll)
              .filter((v) => v !== undefined && v !== null && v !== "")
              .map(String),
          ),
        ),
      ),
    [byClass],
  );

  const byRoll = useMemo(
    () =>
      byClass.filter((p) => !filters.roll || String(p.roll) === filters.roll),
    [byClass, filters.roll],
  );

  const feeOptions = useMemo(
    () =>
      Array.from(
        new Set(
          byRoll
            .map((p) => p.fees)
            .filter((f): f is string => Boolean(f)),
        ),
      ).sort((a, b) => a.localeCompare(b, language)),
    [byRoll, language],
  );

  const hasFilters = Object.values(filters).some(Boolean);

  const totalAmount = useMemo(
    () => results.reduce((sum, p) => sum + Number(p.amount || 0), 0),
    [results],
  );

  // --------------------------------------------------
  // Handlers
  // --------------------------------------------------

  // Changing a higher-level filter clears the lower ones that depend on it.
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;

    setFilters((prev) => {
      if (name === "name")
        return { name: value, admission: "", roll: "", fees: "" };
      if (name === "admission")
        return { ...prev, admission: value, roll: "", fees: "" };
      if (name === "roll") return { ...prev, roll: value, fees: "" };
      return { ...prev, fees: value };
    });

    setResults([]);
    setHasSearched(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const matches = payments.filter(
      (p) =>
        (!filters.name || p.name === filters.name) &&
        (!filters.admission || String(p.admission) === filters.admission) &&
        (!filters.roll || String(p.roll) === filters.roll) &&
        (!filters.fees || p.fees === filters.fees),
    );

    setResults(matches);
    setHasSearched(true);
  };

  const handleReset = () => {
    setFilters(EMPTY_FILTERS);
    setResults([]);
    setHasSearched(false);
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: t("paymentHistory.title"),
    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
      toast.error(t("paymentHistory.printError"));
    },
  });

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const countLabel = fill(
    t(
      results.length === 1
        ? "paymentHistory.payment"
        : "paymentHistory.payments",
    ),
    {},
  );

  const emptyMessage = isLoading
    ? t("paymentHistory.loading")
    : hasSearched
      ? t("paymentHistory.noResults")
      : t("paymentHistory.selectFilters");

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("paymentHistory.title")}
          </h1>

          <button
            type="button"
            onClick={() => handlePrint()}
            disabled={results.length === 0}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
          >
            <Printer size={16} aria-hidden="true" />
            {t("paymentHistory.print")}
          </button>
        </header>

        {/* FILTERS */}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FilterSelect
              id="filter-name"
              label={t("paymentHistory.student")}
              name="name"
              value={filters.name}
              onChange={handleChange}
              options={studentNames}
              placeholder={t("paymentHistory.allStudents")}
            />

            <FilterSelect
              id="filter-class"
              label={t("paymentHistory.class")}
              name="admission"
              value={filters.admission}
              onChange={handleChange}
              options={classOptions}
              placeholder={t("paymentHistory.allClasses")}
              disabled={!filters.name}
            />

            <FilterSelect
              id="filter-roll"
              label={t("paymentHistory.rollNumber")}
              name="roll"
              value={filters.roll}
              onChange={handleChange}
              options={rollOptions}
              placeholder={t("paymentHistory.allRolls")}
              disabled={!filters.name}
            />

            <FilterSelect
              id="filter-fee"
              label={t("paymentHistory.feeCategory")}
              name="fees"
              value={filters.fees}
              onChange={handleChange}
              options={feeOptions}
              placeholder={t("paymentHistory.allFees")}
              disabled={!filters.name}
            />
          </div>

          <div className="mt-5 flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            {hasFilters ? (
              <button
                type="button"
                onClick={handleReset}
                className={`self-start rounded text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline sm:self-auto ${FOCUS_RING}`}
              >
                {t("paymentHistory.resetFilters")}
              </button>
            ) : (
              <span />
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isLoading ? (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <Search size={16} aria-hidden="true" />
              )}
              {t("paymentHistory.findPayments")}
            </button>
          </div>
        </form>

        {/* RESULTS */}

        <section
          ref={printRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none"
        >
          {results.length > 0 && (
            <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatNumber(results.length)}
                </span>{" "}
                {countLabel}
              </p>

              <p className="text-sm text-slate-500">
                {t("paymentHistory.total")}{" "}
                <span className="font-semibold text-slate-900 tabular-nums">
                  {money(totalAmount)}
                </span>
              </p>
            </div>
          )}

          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <p className="text-sm text-slate-500">{emptyMessage}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  {t("paymentHistory.description")}
                </caption>

                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th scope="col" className={TH_CLASS}>
                      {t("paymentHistory.number")}
                    </th>
                    <th scope="col" className={TH_CLASS}>
                      {t("paymentHistory.student")}
                    </th>
                    <th scope="col" className={TH_CLASS}>
                      {t("paymentHistory.date")}
                    </th>
                    <th scope="col" className={TH_CLASS}>
                      {t("paymentHistory.feeType")}
                    </th>
                    <th scope="col" className={TH_CLASS}>
                      {t("paymentHistory.feeCategory")}
                    </th>
                    <th
                      scope="col"
                      className={`${TH_CLASS} text-right`}
                    >
                      {t("paymentHistory.amount")}
                    </th>
                    <th
                      scope="col"
                      className={`${TH_CLASS} text-right print:hidden`}
                    >
                      <span className="sr-only">
                        {t("paymentHistory.voucher")}
                      </span>
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {results.map((item, index) => {
                    const paymentId = item.id || item._id;

                    return (
                      <tr
                        key={paymentId || `${item.name}-${item.roll}-${index}`}
                        className="transition-colors duration-150 hover:bg-slate-50"
                      >
                        <td className="px-5 py-3.5 tabular-nums text-slate-400">
                          {formatNumber(index + 1).padStart(2, "0")}
                        </td>

                        <td className="px-5 py-3.5">
                          <p className="font-medium text-slate-900">
                            {item.name || "–"}
                          </p>
                          <p className="text-xs text-slate-500">
                            {t("paymentHistory.class")}{" "}
                            {item.admission ?? "–"}
                            <span className="mx-1.5 text-slate-300">·</span>
                            {t("paymentHistory.rollNumber")}{" "}
                            {item.roll ?? "–"}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                          {formatDate(item.entryDate)}
                        </td>

                        <td className="px-5 py-3.5 text-slate-600">
                          {titleCase(item.feesType)}
                        </td>

                        <td className="px-5 py-3.5 text-slate-600">
                          {item.fees || "–"}
                        </td>

                        <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900">
                          {money(Number(item.amount || 0))}
                        </td>

                        <td className="px-5 py-3.5 text-right print:hidden">
                          {paymentId ? (
                            <Link
                              href={`/feesManagement/moneyReceipt/${paymentId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 ${FOCUS_RING}`}
                            >
                              <Receipt size={14} aria-hidden="true" />
                              {t("paymentHistory.voucher")}
                            </Link>
                          ) : (
                            <span className="text-sm text-slate-400">–</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default PaymentHistoryPage;