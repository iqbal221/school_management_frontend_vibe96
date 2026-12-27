

// "use client";

// import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
// import { useRouter } from "next/navigation";
// import { toast } from "react-toastify";
// import { Loader2 } from "lucide-react";
// import { useAddRevenueMutation } from "@/redux/api/revenueApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const CURRENCY = "$";
// const REVENUES_HREF = "/accounts/detailsAllRevenue";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const INPUT_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// type RevenueForm = {
//   serialNo: string;
//   revenue: string;
//   amount: string;
//   entryDate: string;
//   comment: string;
// };

// const EMPTY_FORM: RevenueForm = {
//   serialNo: "",
//   revenue: "",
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

// const EntryRevenuePage = () => {
//   const router = useRouter();
//   const [addRevenue, { isLoading }] = useAddRevenueMutation();
//   const [form, setForm] = useState<RevenueForm>(EMPTY_FORM);

//   const handleChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
//   ) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const amount = Number(form.amount);

//     const payload = {
//       serialNo: form.serialNo.trim(),
//       revenue: form.revenue.trim(),
//       amount,
//       entryDate: form.entryDate,
//       comment: form.comment.trim(),
//     };

//     // Native `required` covers empty fields; this catches whitespace-only input.
//     if (!payload.serialNo || !payload.revenue || !payload.entryDate) {
//       toast.error("Please complete all required fields.");
//       return;
//     }

//     if (!(amount > 0)) {
//       toast.error("Enter an amount greater than zero.");
//       return;
//     }

//     try {
//       const res = await addRevenue(payload).unwrap();

//       if (res?.id) {
//         toast.success("Revenue saved.");
//         setForm(EMPTY_FORM);
//         router.push(REVENUES_HREF);
//       }
//     } catch (error) {
//       console.error("Add revenue error:", error);
//       toast.error("Could not save the revenue. Please try again.");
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
//             Add revenue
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
//                 placeholder="e.g. R-0001"
//                 className={INPUT_CLASS}
//               />
//             </Field>

//             <Field label="Receive date" htmlFor="entryDate" required>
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

//             <Field label="Revenue name" htmlFor="revenue" required>
//               <input
//                 id="revenue"
//                 name="revenue"
//                 type="text"
//                 value={form.revenue}
//                 onChange={handleChange}
//                 required
//                 placeholder="e.g. Admission fee"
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
//                 placeholder="Optional note about this revenue"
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
//                 "Save revenue"
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EntryRevenuePage;

"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Loader2 } from "lucide-react";
import { useAddRevenueMutation } from "@/redux/api/revenueApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const REVENUES_HREF = "/accounts/detailsAllRevenue";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

type RevenueForm = {
  serialNo: string;
  revenue: string;
  amount: string;
  entryDate: string;
  comment: string;
};

const EMPTY_FORM: RevenueForm = {
  serialNo: "",
  revenue: "",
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

const EntryRevenuePage = () => {
  const { t, currency } = useLocale();
  const router = useRouter();
  const [addRevenue, { isLoading }] = useAddRevenueMutation();
  const [form, setForm] = useState<RevenueForm>(EMPTY_FORM);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const amount = Number(form.amount);

    const payload = {
      serialNo: form.serialNo.trim(),
      revenue: form.revenue.trim(),
      amount,
      entryDate: form.entryDate,
      comment: form.comment.trim(),
    };

    // Native `required` covers empty fields; this catches whitespace-only input.
    if (!payload.serialNo || !payload.revenue || !payload.entryDate) {
      toast.error(t("revenue.errorRequired"));
      return;
    }

    if (!(amount > 0)) {
      toast.error(t("revenue.errorAmount"));
      return;
    }

    try {
      const res = await addRevenue(payload).unwrap();

      if (res?.id) {
        toast.success(t("revenue.saved"));
        setForm(EMPTY_FORM);
        router.push(REVENUES_HREF);
      }
    } catch (error) {
      console.error("Add revenue error:", error);
      toast.error(t("revenue.errorSave"));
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
            {t("revenue.addTitle")}
          </h1>
        </header>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <Field label={t("revenue.voucherNumber")} htmlFor="serialNo" required>
              <input
                id="serialNo"
                name="serialNo"
                type="text"
                value={form.serialNo}
                onChange={handleChange}
                required
                placeholder={t("revenue.voucherPlaceholder")}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label={t("revenue.receiveDate")} htmlFor="entryDate" required>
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

            <Field label={t("revenue.name")} htmlFor="revenue" required>
              <input
                id="revenue"
                name="revenue"
                type="text"
                value={form.revenue}
                onChange={handleChange}
                required
                placeholder={t("revenue.namePlaceholder")}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label={t("revenue.amount")} htmlFor="amount" required>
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

            <Field label={t("revenue.comment")} htmlFor="comment" className="sm:col-span-2">
              <textarea
                id="comment"
                name="comment"
                rows={3}
                value={form.comment}
                onChange={handleChange}
                placeholder={t("revenue.commentPlaceholder")}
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
                  {t("revenue.saving")}
                </>
              ) : (
                t("revenue.save")
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EntryRevenuePage;