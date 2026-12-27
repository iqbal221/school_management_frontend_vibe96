
// "use client";

// import {
//   useMemo,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
//   type ReactNode,
// } from "react";
// import { useRouter } from "next/navigation";
// import { toast } from "react-toastify";
// import { ChevronDown, Loader2 } from "lucide-react";
// import { useAddEntryFeesWithFormDataMutation } from "@/redux/api/entryFeesApi";
// import { useStudentsQuery } from "@/redux/api/studentApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const CURRENCY = "$";
// const PAYMENTS_HREF = "/feesManagement/paymentHistory";

// const FEE_TYPES = [
//   { value: "regular", label: "Regular" },
//   { value: "exam", label: "Exam" },
// ];

// const FEE_CATEGORIES = [
//   { value: "Monthly", label: "Monthly" },
//   { value: "Others", label: "Others" },
//   { value: "Mid-Term", label: "Mid-term" },
//   { value: "Final", label: "Final" },
// ];

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const INPUT_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// type Student = {
//   id: string | number;
//   name?: string;
//   admission?: string;
//   roll?: string | number;
// };

// const getStudentName = (student: Student) => student.name ?? "";

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// const Field = ({
//   label,
//   htmlFor,
//   required = false,
//   children,
// }: {
//   label: string;
//   htmlFor: string;
//   required?: boolean;
//   children: ReactNode;
// }) => (
//   <div className="min-w-0">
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

// // Filled from the selected student, so it is shown as text, not a dropdown.
// const ReadOnlyField = ({ label, value }: { label: string; value: string }) => (
//   <div className="min-w-0">
//     <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
//     <div className="flex h-10 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700">
//       {value || <span className="text-slate-400">—</span>}
//     </div>
//   </div>
// );

// const SelectField = ({
//   id,
//   name,
//   value,
//   onChange,
//   disabled = false,
//   required = false,
//   placeholder,
//   options,
// }: {
//   id: string;
//   name: string;
//   value: string;
//   onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
//   disabled?: boolean;
//   required?: boolean;
//   placeholder: string;
//   options: { value: string; label: string }[];
// }) => (
//   <div className="relative">
//     <select
//       id={id}
//       name={name}
//       value={value}
//       onChange={onChange}
//       disabled={disabled}
//       required={required}
//       className={`${INPUT_CLASS} appearance-none pr-9 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400`}
//     >
//       <option value="">{placeholder}</option>
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     <ChevronDown
//       size={16}
//       aria-hidden="true"
//       className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//     />
//   </div>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const EntryFeesPage = () => {
//   const router = useRouter();

//   const [studentId, setStudentId] = useState("");
//   const [feesType, setFeesType] = useState("");
//   const [fees, setFees] = useState("");
//   const [entryDate, setEntryDate] = useState("");
//   const [amount, setAmount] = useState("");
//   const [comment, setComment] = useState("");

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading: studentsLoading } = useStudentsQuery({
//     limit: 1000,
//     page: 1,
//     sortBy: "",
//     sortOrder: "",
//   });

//   const students: Student[] = useMemo(() => data?.students ?? [], [data]);

//   const [addEntryFeesWithFormData, { isLoading: isSubmitting }] =
//     useAddEntryFeesWithFormDataMutation();

//   // Matched by id, so two students with the same name cannot be confused.
//   const studentOptions = useMemo(
//     () =>
//       students
//         .map((s) => ({ value: String(s.id), label: getStudentName(s) }))
//         .sort((a, b) => a.label.localeCompare(b.label)),
//     [students],
//   );

//   const selectedStudent = useMemo(
//     () => students.find((s) => String(s.id) === studentId),
//     [students, studentId],
//   );

//   const feeCategoryLabel =
//     FEE_CATEGORIES.find((c) => c.value === fees)?.label ?? "";

//   // --------------------------------------------------
//   // Actions
//   // --------------------------------------------------

//   const resetForm = () => {
//     setStudentId("");
//     setFeesType("");
//     setFees("");
//     setEntryDate("");
//     setAmount("");
//     setComment("");
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const amountValue = Number(amount);

//     // Native `required` covers empty fields; this catches whitespace-only comments.
//     if (!selectedStudent || !feesType || !fees || !entryDate || !comment.trim()) {
//       toast.error("Please complete all required fields.");
//       return;
//     }

//     if (!(amountValue > 0)) {
//       toast.error("Enter an amount greater than zero.");
//       return;
//     }

//     const payload = {
//       name: getStudentName(selectedStudent),
//       admission: String(selectedStudent.admission ?? ""),
//       roll: String(selectedStudent.roll ?? ""),
//       feesType,
//       fees,
//       entryDate,
//       comment: comment.trim(),
//       amount: amountValue,
//     };

//     try {
//       const res = await addEntryFeesWithFormData(payload).unwrap();

//       if (res?.id) {
//         toast.success("Payment recorded.");
//         resetForm();
//         router.push(PAYMENTS_HREF);
//       }
//     } catch (error) {
//       console.error("Entry fees error:", error);
//       toast.error("Could not record the payment. Please try again.");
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
//             Record payment
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Enter the student&apos;s payment details.
//           </p>
//         </header>

//         <form
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//         >
//           <div className="space-y-8 p-6 sm:p-8">
//             {/* STUDENT */}

//             <section>
//               <h2 className="text-sm font-semibold text-slate-900">Student</h2>

//               <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <div className="sm:col-span-2">
//                   <Field label="Name" htmlFor="student" required>
//                     <SelectField
//                       id="student"
//                       name="student"
//                       value={studentId}
//                       onChange={(e) => setStudentId(e.target.value)}
//                       disabled={studentsLoading}
//                       required
//                       placeholder={studentsLoading ? "Loading…" : "Select student"}
//                       options={studentOptions}
//                     />
//                   </Field>
//                 </div>

//                 <ReadOnlyField
//                   label="Class"
//                   value={selectedStudent?.admission ?? ""}
//                 />

//                 <ReadOnlyField
//                   label="Roll number"
//                   value={selectedStudent?.roll ? String(selectedStudent.roll) : ""}
//                 />
//               </div>
//             </section>

//             {/* PAYMENT */}

//             <section className="border-t border-slate-200 pt-8">
//               <h2 className="text-sm font-semibold text-slate-900">Payment</h2>

//               <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <Field label="Fee type" htmlFor="feesType" required>
//                   <SelectField
//                     id="feesType"
//                     name="feesType"
//                     value={feesType}
//                     onChange={(e) => setFeesType(e.target.value)}
//                     required
//                     placeholder="Select fee type"
//                     options={FEE_TYPES}
//                   />
//                 </Field>

//                 <Field label="Fee category" htmlFor="fees" required>
//                   <SelectField
//                     id="fees"
//                     name="fees"
//                     value={fees}
//                     onChange={(e) => setFees(e.target.value)}
//                     required
//                     placeholder="Select fee category"
//                     options={FEE_CATEGORIES}
//                   />
//                 </Field>

//                 <Field label="Entry date" htmlFor="entryDate" required>
//                   <input
//                     id="entryDate"
//                     name="entryDate"
//                     type="date"
//                     value={entryDate}
//                     onChange={(e) => setEntryDate(e.target.value)}
//                     required
//                     className={INPUT_CLASS}
//                   />
//                 </Field>

//                 <Field label="Amount" htmlFor="amount" required>
//                   <div className="relative">
//                     <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
//                       {CURRENCY}
//                     </span>
//                     <input
//                       id="amount"
//                       name="amount"
//                       type="number"
//                       min="0"
//                       step="any"
//                       inputMode="decimal"
//                       value={amount}
//                       onChange={(e) => setAmount(e.target.value)}
//                       required
//                       placeholder="0"
//                       className={`${INPUT_CLASS} pl-7 tabular-nums`}
//                     />
//                   </div>
//                 </Field>

//                 <div className="sm:col-span-2">
//                   <Field label="Comment" htmlFor="comment" required>
//                     <input
//                       id="comment"
//                       name="comment"
//                       type="text"
//                       value={comment}
//                       onChange={(e) => setComment(e.target.value)}
//                       required
//                       placeholder="Short note about this payment"
//                       className={INPUT_CLASS}
//                     />
//                   </Field>
//                 </div>
//               </div>

//               {/* TOTAL */}

//               <div className="mt-6 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
//                 <p className="text-sm text-slate-500">
//                   {feeCategoryLabel || "No fee category selected"}
//                 </p>

//                 <p className="text-lg font-semibold tabular-nums text-slate-900">
//                   {CURRENCY} {Number(amount || 0).toLocaleString("en-US")}
//                 </p>
//               </div>
//             </section>
//           </div>

//           {/* FOOTER */}

//           <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
//             <button
//               type="button"
//               onClick={resetForm}
//               disabled={isSubmitting}
//               className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//             >
//               Reset
//             </button>

//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//             >
//               {isSubmitting ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" aria-hidden="true" />
//                   Saving…
//                 </>
//               ) : (
//                 "Submit payment"
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EntryFeesPage;

"use client";

import {
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ChevronDown, Loader2 } from "lucide-react";
import { useAddEntryFeesWithFormDataMutation } from "@/redux/api/entryFeesApi";
import { useStudentsQuery } from "@/redux/api/studentApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const PAYMENTS_HREF = "/feesManagement/paymentHistory";

// `value` is sent to the API and must not change. `labelKey` is translated.
const FEE_TYPES = [
  { value: "regular", labelKey: "fees.typeRegular" },
  { value: "exam", labelKey: "fees.typeExam" },
];

const FEE_CATEGORIES = [
  { value: "Monthly", labelKey: "fees.categoryMonthly" },
  { value: "Others", labelKey: "fees.categoryOthers" },
  { value: "Mid-Term", labelKey: "fees.categoryMidTerm" },
  { value: "Final", labelKey: "fees.categoryFinal" },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

type Student = {
  id: string | number;
  name?: string;
  admission?: string;
  roll?: string | number;
};

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

const Field = ({
  label,
  htmlFor,
  required = false,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) => (
  <div className="min-w-0">
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
      {required && (
        <span className="ms-0.5 text-rose-500" aria-hidden="true">
          *
        </span>
      )}
    </label>
    {children}
  </div>
);

// Filled from the selected student, so it is shown as text, not a dropdown.
const ReadOnlyField = ({ label, value }: { label: string; value: string }) => (
  <div className="min-w-0">
    <span className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
    </span>
    <div className="flex h-10 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700">
      {value || <span className="text-slate-400">—</span>}
    </div>
  </div>
);

const SelectField = ({
  id,
  name,
  value,
  onChange,
  disabled = false,
  required = false,
  placeholder,
  options,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  disabled?: boolean;
  required?: boolean;
  placeholder: string;
  options: { value: string; label: string }[];
}) => (
  <div className="relative">
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      required={required}
      className={`${INPUT_CLASS} appearance-none pe-9 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400`}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>

    <ChevronDown
      size={16}
      aria-hidden="true"
      className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-slate-400"
    />
  </div>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const EntryFeesPage = () => {
  const router = useRouter();
  const { t, language, currency, money } = useLocale();

  const [studentId, setStudentId] = useState("");
  const [feesType, setFeesType] = useState("");
  const [fees, setFees] = useState("");
  const [entryDate, setEntryDate] = useState("");
  const [amount, setAmount] = useState("");
  const [comment, setComment] = useState("");

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading: studentsLoading } = useStudentsQuery({
    limit: 1000,
    page: 1,
    sortBy: "",
    sortOrder: "",
  });

  const students: Student[] = useMemo(() => data?.students ?? [], [data]);

  const [addEntryFeesWithFormData, { isLoading: isSubmitting }] =
    useAddEntryFeesWithFormDataMutation();

  // Matched by id, so two students with the same name cannot be confused.
  const studentOptions = useMemo(
    () =>
      students
        .map((s) => ({ value: String(s.id), label: s.name ?? "" }))
        .sort((a, b) => a.label.localeCompare(b.label, language)),
    [students, language],
  );

  const feeTypeOptions = useMemo(
    () => FEE_TYPES.map((item) => ({ value: item.value, label: t(item.labelKey) })),
    [t],
  );

  const feeCategoryOptions = useMemo(
    () =>
      FEE_CATEGORIES.map((item) => ({
        value: item.value,
        label: t(item.labelKey),
      })),
    [t],
  );

  const selectedStudent = useMemo(
    () => students.find((s) => String(s.id) === studentId),
    [students, studentId],
  );

  const feeCategoryLabel =
    feeCategoryOptions.find((c) => c.value === fees)?.label ?? "";

  const amountValue = Number(amount || 0);

  // --------------------------------------------------
  // Actions
  // --------------------------------------------------

  const resetForm = () => {
    setStudentId("");
    setFeesType("");
    setFees("");
    setEntryDate("");
    setAmount("");
    setComment("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsedAmount = Number(amount);

    // Native `required` covers empty fields; this catches whitespace-only comments.
    if (
      !selectedStudent ||
      !feesType ||
      !fees ||
      !entryDate ||
      !comment.trim()
    ) {
      toast.error(t("fees.errorIncomplete"));
      return;
    }

    if (!(parsedAmount > 0)) {
      toast.error(t("fees.errorAmount"));
      return;
    }

    const payload = {
      name: selectedStudent.name ?? "",
      admission: String(selectedStudent.admission ?? ""),
      roll: String(selectedStudent.roll ?? ""),
      feesType,
      fees,
      entryDate,
      comment: comment.trim(),
      amount: parsedAmount,
    };

    try {
      const res = await addEntryFeesWithFormData(payload).unwrap();

      if (res?.id) {
        toast.success(t("fees.successRecorded"));
        resetForm();
        router.push(PAYMENTS_HREF);
      }
    } catch (error) {
      console.error("Entry fees error:", error);
      toast.error(t("fees.errorSave"));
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
            {t("fees.recordTitle")}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {t("fees.recordSubtitle")}
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="space-y-8 p-6 sm:p-8">
            {/* STUDENT */}

            <section>
              <h2 className="text-sm font-semibold text-slate-900">
                {t("fees.sectionStudent")}
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label={t("fees.name")} htmlFor="student" required>
                    <SelectField
                      id="student"
                      name="student"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      disabled={studentsLoading}
                      required
                      placeholder={
                        studentsLoading
                          ? t("fees.loading")
                          : t("fees.selectStudent")
                      }
                      options={studentOptions}
                    />
                  </Field>
                </div>

                <ReadOnlyField
                  label={t("fees.class")}
                  value={selectedStudent?.admission ?? ""}
                />

                <ReadOnlyField
                  label={t("fees.rollNumber")}
                  value={
                    selectedStudent?.roll ? String(selectedStudent.roll) : ""
                  }
                />
              </div>
            </section>

            {/* PAYMENT */}

            <section className="border-t border-slate-200 pt-8">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("fees.sectionPayment")}
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label={t("fees.feeType")} htmlFor="feesType" required>
                  <SelectField
                    id="feesType"
                    name="feesType"
                    value={feesType}
                    onChange={(e) => setFeesType(e.target.value)}
                    required
                    placeholder={t("fees.selectFeeType")}
                    options={feeTypeOptions}
                  />
                </Field>

                <Field
                  label={t("fees.feeCategory")}
                  htmlFor="fees"
                  required
                >
                  <SelectField
                    id="fees"
                    name="fees"
                    value={fees}
                    onChange={(e) => setFees(e.target.value)}
                    required
                    placeholder={t("fees.selectFeeCategory")}
                    options={feeCategoryOptions}
                  />
                </Field>

                <Field label={t("fees.entryDate")} htmlFor="entryDate" required>
                  <input
                    id="entryDate"
                    name="entryDate"
                    type="date"
                    value={entryDate}
                    onChange={(e) => setEntryDate(e.target.value)}
                    required
                    className={INPUT_CLASS}
                  />
                </Field>

                <Field label={t("fees.amount")} htmlFor="amount" required>
                  <div className="relative">
                    <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                      {currency}
                    </span>
                    <input
                      id="amount"
                      name="amount"
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                      placeholder="0"
                      className={`${INPUT_CLASS} ps-14 tabular-nums`}
                    />
                  </div>
                </Field>

                <div className="sm:col-span-2">
                  <Field label={t("fees.comment")} htmlFor="comment" required>
                    <input
                      id="comment"
                      name="comment"
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      required
                      placeholder={t("fees.commentPlaceholder")}
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
              </div>

              {/* TOTAL */}

              <div className="mt-6 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                <p className="text-sm text-slate-500">
                  {feeCategoryLabel || t("fees.noCategorySelected")}
                </p>

                <p className="text-lg font-semibold tabular-nums text-slate-900">
                  {money(amountValue)}
                </p>
              </div>
            </section>
          </div>

          {/* FOOTER */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
            <button
              type="button"
              onClick={resetForm}
              disabled={isSubmitting}
              className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
            >
              {t("fees.reset")}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  {t("fees.saving")}
                </>
              ) : (
                t("fees.submit")
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EntryFeesPage;