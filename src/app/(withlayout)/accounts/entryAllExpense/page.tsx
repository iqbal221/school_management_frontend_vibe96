

// "use client";

// import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
// import { useRouter } from "next/navigation";
// import { toast } from "react-toastify";
// import { ChevronDown, Loader2 } from "lucide-react";
// import { useAddExpenseMutation } from "@/redux/api/expenseApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const CURRENCY = "$";
// const EXPENSES_HREF = "/accounts/detailsAllExpense";

// // Values are what the API stores. Labels are what staff see.
// const EXPENSE_HEADS = [
//   { value: "salary", label: "Salary" },
//   { value: "Management", label: "Management" },
//   { value: "Stationary", label: "Stationery" },
//   { value: "Conveyance", label: "Conveyance" },
//   { value: "Tax", label: "Tax" },
// ];

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const INPUT_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// type ExpenseForm = {
//   serialNo: string;
//   expenseHead: string;
//   expenseType: string;
//   amount: string;
//   entryDate: string;
//   comment: string;
// };

// const EMPTY_FORM: ExpenseForm = {
//   serialNo: "",
//   expenseHead: "",
//   expenseType: "",
//   amount: "",
//   entryDate: "",
//   comment: "",
// };

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// const Field = ({
//   label,
//   htmlFor,
//   required = false,
//   className = "",
//   children,
// }: {
//   label: string;
//   htmlFor: string;
//   required?: boolean;
//   className?: string;
//   children: ReactNode;
// }) => (
//   <div className={`min-w-0 ${className}`}>
//     <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//       {required && (
//         <span className="ml-0.5 text-rose-500" aria-hidden="true">
//           *
//         </span>
//       )}
//     </label>
//     {children}
//   </div>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const EntryExpensePage = () => {
//   const router = useRouter();
//   const [addExpense, { isLoading }] = useAddExpenseMutation();
//   const [form, setForm] = useState<ExpenseForm>(EMPTY_FORM);

//   const handleChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
//   ) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const amount = Number(form.amount);

//     const payload = {
//       serialNo: form.serialNo.trim(),
//       expenseHead: form.expenseHead,
//       expenseType: form.expenseType.trim(),
//       amount,
//       entryDate: form.entryDate,
//       comment: form.comment.trim(),
//     };

//     // Native `required` covers empty fields; this catches whitespace-only input.
//     if (!payload.serialNo || !payload.expenseHead || !payload.expenseType || !payload.entryDate) {
//       toast.error("Please complete all required fields.");
//       return;
//     }

//     if (!(amount > 0)) {
//       toast.error("Enter an amount greater than zero.");
//       return;
//     }

//     try {
//       const res = await addExpense(payload).unwrap();

//       if (res?.id) {
//         toast.success("Expense saved.");
//         setForm(EMPTY_FORM);
//         router.push(EXPENSES_HREF);
//       }
//     } catch (error) {
//       console.error("Add expense error:", error);
//       toast.error("Could not save the expense. Please try again.");
//     }
//   };

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-3xl">
//         <header className="mb-6">
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Add expense
//           </h1>
//         </header>

//         <form
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//         >
//           <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8">
//             <Field label="Voucher number" htmlFor="serialNo" required>
//               <input
//                 id="serialNo"
//                 name="serialNo"
//                 type="text"
//                 value={form.serialNo}
//                 onChange={handleChange}
//                 required
//                 placeholder="e.g. V-0001"
//                 className={INPUT_CLASS}
//               />
//             </Field>

//             <Field label="Payment date" htmlFor="entryDate" required>
//               <input
//                 id="entryDate"
//                 name="entryDate"
//                 type="date"
//                 value={form.entryDate}
//                 onChange={handleChange}
//                 required
//                 className={INPUT_CLASS}
//               />
//             </Field>

//             <Field label="Expense head" htmlFor="expenseHead" required>
//               <div className="relative">
//                 <select
//                   id="expenseHead"
//                   name="expenseHead"
//                   value={form.expenseHead}
//                   onChange={handleChange}
//                   required
//                   className={`${INPUT_CLASS} appearance-none pr-9`}
//                 >
//                   <option value="">Select expense head</option>
//                   {EXPENSE_HEADS.map((head) => (
//                     <option key={head.value} value={head.value}>
//                       {head.label}
//                     </option>
//                   ))}
//                 </select>

//                 <ChevronDown
//                   size={16}
//                   aria-hidden="true"
//                   className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//               </div>
//             </Field>

//             <Field label="Expense name" htmlFor="expenseType" required>
//               <input
//                 id="expenseType"
//                 name="expenseType"
//                 type="text"
//                 value={form.expenseType}
//                 onChange={handleChange}
//                 required
//                 placeholder="e.g. Office stationery"
//                 className={INPUT_CLASS}
//               />
//             </Field>

//             <Field label="Amount" htmlFor="amount" required>
//               <div className="relative">
//                 <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
//                   {CURRENCY}
//                 </span>
//                 <input
//                   id="amount"
//                   name="amount"
//                   type="number"
//                   min="0"
//                   step="any"
//                   inputMode="decimal"
//                   value={form.amount}
//                   onChange={handleChange}
//                   required
//                   placeholder="0"
//                   className={`${INPUT_CLASS} pl-7 tabular-nums`}
//                 />
//               </div>
//             </Field>

//             <Field label="Comment" htmlFor="comment" className="sm:col-span-2">
//               <textarea
//                 id="comment"
//                 name="comment"
//                 rows={3}
//                 value={form.comment}
//                 onChange={handleChange}
//                 placeholder="Optional note about this expense"
//                 className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
//               />
//             </Field>
//           </div>

//           <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
//             <button
//               type="button"
//               onClick={() => router.back()}
//               disabled={isLoading}
//               className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//             >
//               {isLoading ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" aria-hidden="true" />
//                   Saving…
//                 </>
//               ) : (
//                 "Save expense"
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EntryExpensePage;

"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ChevronDown, Loader2 } from "lucide-react";
import { useAddExpenseMutation } from "@/redux/api/expenseApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const EXPENSES_HREF = "/accounts/detailsAllExpense";

// Values are what the API stores. Labels come from the dictionary.
const EXPENSE_HEADS = [
  { value: "salary", labelKey: "expenses.headSalary" },
  { value: "Management", labelKey: "expenses.headManagement" },
  { value: "Stationary", labelKey: "expenses.headStationery" },
  { value: "Conveyance", labelKey: "expenses.headConveyance" },
  { value: "Tax", labelKey: "expenses.headTax" },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

type ExpenseForm = {
  serialNo: string;
  expenseHead: string;
  expenseType: string;
  amount: string;
  entryDate: string;
  comment: string;
};

const EMPTY_FORM: ExpenseForm = {
  serialNo: "",
  expenseHead: "",
  expenseType: "",
  amount: "",
  entryDate: "",
  comment: "",
};

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

const Field = ({
  label,
  htmlFor,
  required = false,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <div className={`min-w-0 ${className}`}>
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
      {required && (
        <span className="ml-0.5 text-rose-500" aria-hidden="true">
          *
        </span>
      )}
    </label>
    {children}
  </div>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const EntryExpensePage = () => {
  const { t, currency } = useLocale();
  const router = useRouter();
  const [addExpense, { isLoading }] = useAddExpenseMutation();
  const [form, setForm] = useState<ExpenseForm>(EMPTY_FORM);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const amount = Number(form.amount);

    const payload = {
      serialNo: form.serialNo.trim(),
      expenseHead: form.expenseHead,
      expenseType: form.expenseType.trim(),
      amount,
      entryDate: form.entryDate,
      comment: form.comment.trim(),
    };

    // Native `required` covers empty fields; this catches whitespace-only input.
    if (!payload.serialNo || !payload.expenseHead || !payload.expenseType || !payload.entryDate) {
      toast.error(t("expenses.errorRequired"));
      return;
    }

    if (!(amount > 0)) {
      toast.error(t("expenses.errorAmount"));
      return;
    }

    try {
      const res = await addExpense(payload).unwrap();

      if (res?.id) {
        toast.success(t("expenses.saved"));
        setForm(EMPTY_FORM);
        router.push(EXPENSES_HREF);
      }
    } catch (error) {
      console.error("Add expense error:", error);
      toast.error(t("expenses.errorSave"));
    }
  };

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("expenses.addTitle")}
          </h1>
        </header>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <Field label={t("expenses.voucherNumber")} htmlFor="serialNo" required>
              <input
                id="serialNo"
                name="serialNo"
                type="text"
                value={form.serialNo}
                onChange={handleChange}
                required
                placeholder={t("expenses.voucherPlaceholder")}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label={t("expenses.paymentDate")} htmlFor="entryDate" required>
              <input
                id="entryDate"
                name="entryDate"
                type="date"
                value={form.entryDate}
                onChange={handleChange}
                required
                className={INPUT_CLASS}
              />
            </Field>

            <Field label={t("expenses.expenseHead")} htmlFor="expenseHead" required>
              <div className="relative">
                <select
                  id="expenseHead"
                  name="expenseHead"
                  value={form.expenseHead}
                  onChange={handleChange}
                  required
                  className={`${INPUT_CLASS} appearance-none pr-9`}
                >
                  <option value="">{t("expenses.selectHead")}</option>
                  {EXPENSE_HEADS.map((head) => (
                    <option key={head.value} value={head.value}>
                      {t(head.labelKey)}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </Field>

            <Field label={t("expenses.expenseName")} htmlFor="expenseType" required>
              <input
                id="expenseType"
                name="expenseType"
                type="text"
                value={form.expenseType}
                onChange={handleChange}
                required
                placeholder={t("expenses.expenseNamePlaceholder")}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label={t("expenses.amount")} htmlFor="amount" required>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                  {currency}
                </span>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={form.amount}
                  onChange={handleChange}
                  required
                  placeholder="0"
                  className={`${INPUT_CLASS} pl-12 tabular-nums`}
                />
              </div>
            </Field>

            <Field label={t("expenses.comment")} htmlFor="comment" className="sm:col-span-2">
              <textarea
                id="comment"
                name="comment"
                rows={3}
                value={form.comment}
                onChange={handleChange}
                placeholder={t("expenses.commentPlaceholder")}
                className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </Field>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
            <button
              type="button"
              onClick={() => router.back()}
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
            >
              {t("action.cancel")}
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  {t("expenses.saving")}
                </>
              ) : (
                t("expenses.save")
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EntryExpensePage;