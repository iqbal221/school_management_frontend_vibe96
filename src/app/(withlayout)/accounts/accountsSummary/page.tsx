
// "use client";

// import { Loader } from "@/components/Loader";
// import PrintButton from "@/components/PrintButton";
// import { useEntryFeessQuery } from "@/redux/api/entryFeesApi";
// import { useExpensesQuery } from "@/redux/api/expenseApi";
// import { useRevenuesQuery } from "@/redux/api/revenueApi";
// import {
//   CalendarDays,
//   CircleDollarSign,
//   RotateCcw,
//   TrendingDown,
//   TrendingUp,
//   WalletCards,
// } from "lucide-react";
// import React, { useMemo, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";

// /* =========================================================
//    TYPES
// ========================================================= */

// interface Entry {
//   amount?: number | string;
//   entryDate?: string;
// }

// /* =========================================================
//    HELPERS
// ========================================================= */

// const currencyFormatter = new Intl.NumberFormat("en-BD", {
//   minimumFractionDigits: 2,
//   maximumFractionDigits: 2,
// });

// const formatCurrency = (amount: number) =>
//   currencyFormatter.format(amount);

// const formatDate = (date: string) => {
//   if (!date) return "";
//   const parsed = new Date(`${date}T00:00:00`);
//   if (Number.isNaN(parsed.getTime())) return date;

//   return parsed.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const sumAmounts = (items: Entry[]) =>
//   items.reduce((total, item) => total + Number(item?.amount || 0), 0);

// const isWithinRange = (
//   entryDate: string | undefined,
//   startDate: string,
//   endDate: string,
// ) => {
//   if (!entryDate) return false;

//   const itemDate = new Date(entryDate);
//   if (Number.isNaN(itemDate.getTime())) return false;

//   if (startDate && itemDate < new Date(`${startDate}T00:00:00`)) return false;
//   if (endDate && itemDate > new Date(`${endDate}T23:59:59.999`)) return false;

//   return true;
// };

// /* =========================================================
//    SMALL COMPONENTS
// ========================================================= */

// const DateField = ({
//   label,
//   value,
//   onChange,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
// }) => (
//   <div>
//     <label className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//     </label>
//     <div className="relative">
//       <CalendarDays
//         size={16}
//         className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//       />
//       <input
//         type="date"
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-800 shadow-sm outline-none transition hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
//       />
//     </div>
//   </div>
// );

// const SummaryCard = ({
//   label,
//   amount,
//   icon,
//   tone,
// }: {
//   label: string;
//   amount: number;
//   icon: React.ReactNode;
//   tone: "emerald" | "blue" | "rose";
// }) => {
//   const styles = {
//     emerald: { text: "text-emerald-700", bg: "bg-emerald-50" },
//     blue: { text: "text-blue-700", bg: "bg-blue-50" },
//     rose: { text: "text-rose-700", bg: "bg-rose-50" },
//   }[tone];

//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:shadow-none">
//       <div className="flex items-start justify-between gap-4">
//         <div className="min-w-0">
//           <p className="text-sm font-medium text-slate-500">{label}</p>
//           <p className={`mt-2 truncate text-2xl font-semibold tabular-nums ${styles.text}`}>
//             $ {formatCurrency(amount)}
//           </p>
//         </div>
//         <div
//           className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${styles.bg} ${styles.text}`}
//         >
//           {icon}
//         </div>
//       </div>
//     </div>
//   );
// };

// /* =========================================================
//    PAGE
// ========================================================= */

// const AccountsSummaryPage = () => {
//   const componentRef = useRef<HTMLDivElement>(null);

//   const [startDate, setStartDate] = useState<string>("");
//   const [endDate, setEndDate] = useState<string>("");

//   const query: Record<string, any> = { limit: 10000, page: 1 };

//   const {
//     data: expenseData,
//     isLoading: expenseLoading,
//     isError: expenseError,
//   } = useExpensesQuery(query);

//   const {
//     data: feesData,
//     isLoading: feesLoading,
//     isError: feesError,
//   } = useEntryFeessQuery(query);

//   const {
//     data: revenueData,
//     isLoading: revenueLoading,
//     isError: revenueError,
//   } = useRevenuesQuery(query);

//   const isLoading = expenseLoading || feesLoading || revenueLoading;
//   const isError = expenseError || feesError || revenueError;

//   const filteredExpenses = useMemo(
//     () =>
//       (expenseData?.expenses || []).filter((item: Entry) =>
//         isWithinRange(item.entryDate, startDate, endDate),
//       ),
//     [expenseData, startDate, endDate],
//   );

//   const filteredFees = useMemo(
//     () =>
//       (feesData?.entryFees || []).filter((item: Entry) =>
//         isWithinRange(item.entryDate, startDate, endDate),
//       ),
//     [feesData, startDate, endDate],
//   );

//   const filteredRevenues = useMemo(
//     () =>
//       (revenueData?.revenues || []).filter((item: Entry) =>
//         isWithinRange(item.entryDate, startDate, endDate),
//       ),
//     [revenueData, startDate, endDate],
//   );

//   const totalExpense = useMemo(() => sumAmounts(filteredExpenses), [filteredExpenses]);
//   const totalFees = useMemo(() => sumAmounts(filteredFees), [filteredFees]);
//   const totalRevenue = useMemo(() => sumAmounts(filteredRevenues), [filteredRevenues]);

//   // Revenue + Fees - Expenses
//   const balance = totalRevenue + totalFees - totalExpense;
//   const isProfit = balance >= 0;

//   const reportPeriod = useMemo(() => {
//     if (!startDate && !endDate) return "All time";
//     if (startDate && endDate)
//       return `${formatDate(startDate)} – ${formatDate(endDate)}`;
//     if (startDate) return `From ${formatDate(startDate)}`;
//     return `Until ${formatDate(endDate)}`;
//   }, [startDate, endDate]);

//   const hasFilter = Boolean(startDate || endDate);

//   const handleReset = () => {
//     setStartDate("");
//     setEndDate("");
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: componentRef,
//     documentTitle: "Accounts Summary",
//     pageStyle: `
//       @page {
//         size: A4;
//         margin: 15mm;
//       }

//       @media print {
//         html,
//         body {
//           margin: 0 !important;
//           padding: 0 !important;
//           background: #ffffff !important;
//         }

//         body {
//           -webkit-print-color-adjust: exact !important;
//           print-color-adjust: exact !important;
//         }

//         .print-hidden {
//           display: none !important;
//         }

//         .print-no-break {
//           break-inside: avoid !important;
//           page-break-inside: avoid !important;
//         }
//       }
//     `,
//     onPrintError: (errorLocation, error) => {
//       console.error("Print error:", errorLocation, error);
//     },
//   });

//   /* =====================================================
//      LOADING / ERROR
//   ====================================================== */

//   if (isLoading) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center">
//         <Loader />
//       </div>
//     );
//   }

//   if (isError) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center px-4">
//         <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
//           <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50">
//             <TrendingDown className="text-rose-500" size={22} />
//           </div>
//           <h2 className="text-base font-semibold text-slate-900">
//             Unable to load accounts
//           </h2>
//           <p className="mt-1.5 text-sm text-slate-500">
//             Something went wrong while loading the financial records.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   /* =====================================================
//      UI
//   ====================================================== */

//   return (
//     <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8 print:bg-white print:p-0">
//       <div className="mx-auto max-w-7xl space-y-6 print:space-y-4">
//         {/* HEADER (screen only) */}
//         <div className="print-hidden flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
//               Accounts Summary
//             </h1>
//             <p className="mt-0.5 text-sm text-slate-500">
//               Revenue, fees and expenses for {reportPeriod.toLowerCase()}
//             </p>
//           </div>
//           <PrintButton handlePrint={handlePrint} />
//         </div>

//         {/* FILTER (screen only) */}
//         <section className="print-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//             <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 sm:max-w-xl">
//               <DateField label="Start date" value={startDate} onChange={setStartDate} />
//               <DateField label="End date" value={endDate} onChange={setEndDate} />
//             </div>

//             {hasFilter && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
//               >
//                 <RotateCcw size={15} />
//                 Reset
//               </button>
//             )}
//           </div>
//         </section>

//         {/* PRINTABLE REPORT */}
//         <div ref={componentRef} className="space-y-6 print:space-y-4">
//           {/* Print-only header */}
//           <div className="hidden print:block">
//             <h1 className="text-xl font-semibold text-slate-900">
//               Accounts Summary
//             </h1>
//             <p className="mt-1 text-xs text-slate-500">Period: {reportPeriod}</p>
//           </div>

//           {/* SUMMARY CARDS */}
//           <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <SummaryCard
//               label="Total Revenue"
//               amount={totalRevenue}
//               tone="emerald"
//               icon={<TrendingUp size={18} />}
//             />
//             <SummaryCard
//               label="Total Fees"
//               amount={totalFees}
//               tone="blue"
//               icon={<CircleDollarSign size={18} />}
//             />
//             <SummaryCard
//               label="Total Expense"
//               amount={totalExpense}
//               tone="rose"
//               icon={<TrendingDown size={18} />}
//             />
//           </section>

//           {/* STATEMENT */}
//           <section className="print-no-break overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:rounded-md print:shadow-none">
//             <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3 print:bg-slate-100">
//               <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
//                 Description
//               </span>
//               <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
//                 Amount (BDT)
//               </span>
//             </div>

//             <div className="divide-y divide-slate-100">
//               <div className="flex items-center justify-between px-6 py-4">
//                 <span className="text-sm text-slate-700">Revenue</span>
//                 <span className="text-sm tabular-nums text-slate-900">
//                   $ {formatCurrency(totalRevenue)}
//                 </span>
//               </div>
//               <div className="flex items-center justify-between px-6 py-4">
//                 <span className="text-sm text-slate-700">Fees</span>
//                 <span className="text-sm tabular-nums text-slate-900">
//                   $ {formatCurrency(totalFees)}
//                 </span>
//               </div>
//               <div className="flex items-center justify-between px-6 py-4">
//                 <span className="text-sm text-slate-700">Less: Expenses</span>
//                 <span className="text-sm tabular-nums text-slate-900">
//                   $ {formatCurrency(totalExpense)}
//                 </span>
//               </div>
//             </div>

//             <div
//               className={`flex items-center justify-between border-t-2 px-6 py-5 ${
//                 isProfit
//                   ? "border-emerald-200 bg-emerald-50"
//                   : "border-rose-200 bg-rose-50"
//               }`}
//             >
//               <div className="flex items-center gap-3">
//                 {isProfit ? (
//                   <TrendingUp size={18} className="text-emerald-600" />
//                 ) : (
//                   <TrendingDown size={18} className="text-rose-600" />
//                 )}
//                 <span
//                   className={`text-sm font-semibold ${
//                     isProfit ? "text-emerald-800" : "text-rose-800"
//                   }`}
//                 >
//                   Net {isProfit ? "profit" : "loss"}
//                 </span>
//               </div>
//               <span
//                 className={`text-lg font-semibold tabular-nums ${
//                   isProfit ? "text-emerald-700" : "text-rose-700"
//                 }`}
//               >
//                 {!isProfit && "("}$ {formatCurrency(Math.abs(balance))}
//                 {!isProfit && ")"}
//               </span>
//             </div>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default AccountsSummaryPage;

"use client";

import { Loader } from "@/components/Loader";
import PrintButton from "@/components/PrintButton";
import { useEntryFeessQuery } from "@/redux/api/entryFeesApi";
import { useExpensesQuery } from "@/redux/api/expenseApi";
import { useRevenuesQuery } from "@/redux/api/revenueApi";
import { useLocale } from "@/components/common/locale-provider";
import {
  CalendarDays,
  CircleDollarSign,
  RotateCcw,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import React, { useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";

/* =========================================================
   TYPES
========================================================= */

interface Entry {
  amount?: number | string;
  entryDate?: string;
}

/* =========================================================
   HELPERS
========================================================= */

// Replaces {name} placeholders, e.g. fill("From {date}", { date: "1 Jan" })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

const sumAmounts = (items: Entry[]) =>
  items.reduce((total, item) => total + Number(item?.amount || 0), 0);

const isWithinRange = (
  entryDate: string | undefined,
  startDate: string,
  endDate: string,
) => {
  if (!entryDate) return false;

  const itemDate = new Date(entryDate);
  if (Number.isNaN(itemDate.getTime())) return false;

  if (startDate && itemDate < new Date(`${startDate}T00:00:00`)) return false;
  if (endDate && itemDate > new Date(`${endDate}T23:59:59.999`)) return false;

  return true;
};

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const DateField = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) => (
  <div>
    <label className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
    </label>
    <div className="relative">
      <CalendarDays
        size={16}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-800 shadow-sm outline-none transition hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
      />
    </div>
  </div>
);

const SummaryCard = ({
  label,
  amount,
  icon,
  tone,
  money,
}: {
  label: string;
  amount: number;
  icon: React.ReactNode;
  tone: "emerald" | "blue" | "rose";
  money: (amount: number) => string;
}) => {
  const styles = {
    emerald: { text: "text-emerald-700", bg: "bg-emerald-50" },
    blue: { text: "text-blue-700", bg: "bg-blue-50" },
    rose: { text: "text-rose-700", bg: "bg-rose-50" },
  }[tone];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:shadow-none">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p
            className={`mt-2 truncate text-2xl font-semibold tabular-nums ${styles.text}`}
          >
            {money(amount)}
          </p>
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${styles.bg} ${styles.text}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   PAGE
========================================================= */

const AccountsSummaryPage = () => {
  const { t, language, money, date } = useLocale();

  const componentRef = useRef<HTMLDivElement>(null);

  // Number formatting follows the language in use.
  const formatNumber = (value: number, fractionDigits = 0) => {
    try {
      return new Intl.NumberFormat(language, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(value);
    } catch {
      return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(value);
    }
  };

  // Date-only values are formatted with the school's date format.
  const dateText = (value: string) => {
    if (!value) return "";
    return date(value.slice(0, 10));
  };

  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  const query: Record<string, any> = { limit: 10000, page: 1 };

  const {
    data: expenseData,
    isLoading: expenseLoading,
    isError: expenseError,
  } = useExpensesQuery(query);

  const {
    data: feesData,
    isLoading: feesLoading,
    isError: feesError,
  } = useEntryFeessQuery(query);

  const {
    data: revenueData,
    isLoading: revenueLoading,
    isError: revenueError,
  } = useRevenuesQuery(query);

  const isLoading = expenseLoading || feesLoading || revenueLoading;
  const isError = expenseError || feesError || revenueError;

  const filteredExpenses = useMemo(
    () =>
      (expenseData?.expenses || []).filter((item: Entry) =>
        isWithinRange(item.entryDate, startDate, endDate),
      ),
    [expenseData, startDate, endDate],
  );

  const filteredFees = useMemo(
    () =>
      (feesData?.entryFees || []).filter((item: Entry) =>
        isWithinRange(item.entryDate, startDate, endDate),
      ),
    [feesData, startDate, endDate],
  );

  const filteredRevenues = useMemo(
    () =>
      (revenueData?.revenues || []).filter((item: Entry) =>
        isWithinRange(item.entryDate, startDate, endDate),
      ),
    [revenueData, startDate, endDate],
  );

  const totalExpense = useMemo(() => sumAmounts(filteredExpenses), [filteredExpenses]);
  const totalFees = useMemo(() => sumAmounts(filteredFees), [filteredFees]);
  const totalRevenue = useMemo(() => sumAmounts(filteredRevenues), [filteredRevenues]);

  // Revenue + Fees - Expenses
  const balance = totalRevenue + totalFees - totalExpense;
  const isProfit = balance >= 0;

  const reportPeriod = useMemo(() => {
    if (!startDate && !endDate) return t("accounts.periodAllTime");
    if (startDate && endDate)
      return `${dateText(startDate)} – ${dateText(endDate)}`;
    if (startDate)
      return fill(t("accounts.periodFrom"), { date: dateText(startDate) });
    return fill(t("accounts.periodUntil"), { date: dateText(endDate) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate, t, language]);

  const hasFilter = Boolean(startDate || endDate);

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
  };

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: t("accounts.printTitle"),
    pageStyle: `
      @page {
        size: A4;
        margin: 15mm;
      }

      @media print {
        html,
        body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
        }

        body {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }

        .print-hidden {
          display: none !important;
        }

        .print-no-break {
          break-inside: avoid !important;
          page-break-inside: avoid !important;
        }
      }
    `,
    onPrintError: (errorLocation, error) => {
      console.error("Print error:", errorLocation, error);
    },
  });

  /* =====================================================
     LOADING / ERROR
  ====================================================== */

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50">
            <TrendingDown className="text-rose-500" size={22} />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            {t("accounts.errorTitle")}
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            {t("accounts.errorMessage")}
          </p>
        </div>
      </div>
    );
  }

  /* =====================================================
     UI
  ====================================================== */

  return (
    <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8 print:bg-white print:p-0">
      <div className="mx-auto max-w-7xl space-y-6 print:space-y-4">
        {/* HEADER (screen only) */}
        <div className="print-hidden flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              {t("accounts.title")}
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              {fill(t("accounts.subtitle"), {
                period: reportPeriod.toLowerCase(),
              })}
            </p>
          </div>
          <PrintButton handlePrint={handlePrint} />
        </div>

        {/* FILTER (screen only) */}
        <section className="print-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 sm:max-w-xl">
              <DateField
                label={t("accounts.startDate")}
                value={startDate}
                onChange={setStartDate}
              />
              <DateField
                label={t("accounts.endDate")}
                value={endDate}
                onChange={setEndDate}
              />
            </div>

            {hasFilter && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <RotateCcw size={15} />
                {t("accounts.reset")}
              </button>
            )}
          </div>
        </section>

        {/* PRINTABLE REPORT */}
        <div ref={componentRef} className="space-y-6 print:space-y-4">
          {/* Print-only header */}
          <div className="hidden print:block">
            <h1 className="text-xl font-semibold text-slate-900">
              {t("accounts.printTitle")}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {fill(t("accounts.period"), { period: reportPeriod })}
            </p>
          </div>

          {/* SUMMARY CARDS */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SummaryCard
              label={t("accounts.totalRevenue")}
              amount={totalRevenue}
              tone="emerald"
              money={money}
              icon={<TrendingUp size={18} />}
            />
            <SummaryCard
              label={t("accounts.totalFees")}
              amount={totalFees}
              tone="blue"
              money={money}
              icon={<CircleDollarSign size={18} />}
            />
            <SummaryCard
              label={t("accounts.totalExpense")}
              amount={totalExpense}
              tone="rose"
              money={money}
              icon={<TrendingDown size={18} />}
            />
          </section>

          {/* STATEMENT */}
          <section className="print-no-break overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:rounded-md print:shadow-none">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3 print:bg-slate-100">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {t("accounts.statementDescription")}
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {t("accounts.statementAmount")}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              <div className="flex items-center justify-between px-6 py-4">
                <span className="text-sm text-slate-700">
                  {t("accounts.revenue")}
                </span>
                <span className="text-sm tabular-nums text-slate-900">
                  {money(totalRevenue)}
                </span>
              </div>
              <div className="flex items-center justify-between px-6 py-4">
                <span className="text-sm text-slate-700">
                  {t("accounts.fees")}
                </span>
                <span className="text-sm tabular-nums text-slate-900">
                  {money(totalFees)}
                </span>
              </div>
              <div className="flex items-center justify-between px-6 py-4">
                <span className="text-sm text-slate-700">
                  {t("accounts.lessExpenses")}
                </span>
                <span className="text-sm tabular-nums text-slate-900">
                  {money(totalExpense)}
                </span>
              </div>
            </div>

            <div
              className={`flex items-center justify-between border-t-2 px-6 py-5 ${
                isProfit
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-rose-200 bg-rose-50"
              }`}
            >
              <div className="flex items-center gap-3">
                {isProfit ? (
                  <TrendingUp size={18} className="text-emerald-600" />
                ) : (
                  <TrendingDown size={18} className="text-rose-600" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    isProfit ? "text-emerald-800" : "text-rose-800"
                  }`}
                >
                  {isProfit ? t("accounts.netProfit") : t("accounts.netLoss")}
                </span>
              </div>
              <span
                className={`text-lg font-semibold tabular-nums ${
                  isProfit ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {!isProfit && "("}
                {money(Math.abs(balance))}
                {!isProfit && ")"}
              </span>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default AccountsSummaryPage;