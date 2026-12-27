

// "use client";

// import { useMemo, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import { toast } from "react-toastify";
// import { CheckCircle2, Clock3, Search, ShieldCheck, Trash2 } from "lucide-react";
// import { Loader } from "@/components/Loader";
// import DeleteExpenseConfirmationModal from "@/components/Modal/DeleteExpenseConfirmationModal";
// import PrintButton from "@/components/PrintButton";
// import SearchBox from "@/components/SearchBox";
// import {
//   useAddAuthorizationDataMutation,
//   useAuthorizationsQuery,
//   useUpdateAuthorizationMutation,
// } from "@/redux/api/authorizationApi";
// import { useExpensesQuery } from "@/redux/api/expenseApi";
// import { getUserInfo } from "@/service/auth.service";
// import NoDataFound from "@/components/NoDataFound";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const CURRENCY = "$";
// const PAGE_SIZE = 10;

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// // Controls the paper itself. Applied only when printing.
// const PRINT_PAGE_STYLE = `
//   @page {
//     size: A4 landscape;
//     margin: 10mm;
//   }

//   @media print {
//     html, body {
//       background: #ffffff !important;
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
// `;

// type Expense = {
//   id?: string;
//   serialNo?: string;
//   expenseHead?: string;
//   expenseType?: string;
//   amount?: number | string;
//   entryDate?: string;
// };

// type Authorization = {
//   id?: string;
//   studentId?: string;
//   status?: boolean;
//   approval?: boolean;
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
//   `${CURRENCY} ${Number(value || 0).toLocaleString("en-US", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;

// const formatRole = (role: string) => {
//   if (role === "user") return "Super user";
//   if (role === "user") return "user";
//   return role.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
// };

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// const StatusPill = ({
//   pending,
//   approved,
// }: {
//   pending: boolean;
//   approved: boolean;
// }) => {
//   if (pending) {
//     return (
//       <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200 print:bg-transparent print:px-0 print:ring-0">
//         Pending approval
//       </span>
//     );
//   }

//   if (approved) {
//     return (
//       <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200 print:bg-transparent print:px-0 print:ring-0">
//         Approved
//       </span>
//     );
//   }

//   return <span className="text-xs text-slate-400">Active</span>;
// };

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const ExpenseListPage = () => {
//   const printRef = useRef<HTMLDivElement>(null);

//   const [query, setQuery] = useState("");
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteExpenseId, setDeleteExpenseId] = useState("");

//   const userInfo: any = getUserInfo();
//   const role: string = userInfo?.userRole || "user";

//   const listQuery = {
//     limit: PAGE_SIZE,
//     page: 1,
//     sortBy: "",
//     sortOrder: "",
//     searchTerm: query,
//   };

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading } = useExpensesQuery(listQuery);
//   const expenses: Expense[] = useMemo(() => data?.expenses ?? [], [data]);

//   const { data: authData } = useAuthorizationsQuery(listQuery);
//   const authorizations: Authorization[] = useMemo(
//     () => authData?.Authorizations ?? [],
//     [authData],
//   );

//   const [addAuthorizationData] = useAddAuthorizationDataMutation();
//   const [updateAuthorization] = useUpdateAuthorizationMutation();

//   const total = useMemo(
//     () => expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
//     [expenses],
//   );

//   // --------------------------------------------------
//   // Actions
//   // --------------------------------------------------

//   // user asks for a delete; super user deletes directly.
//   const requestDelete = async (expense: Expense) => {
//     try {
//       const res = await addAuthorizationData({
//         studentId: expense.id,
//         status: true,
//       }).unwrap();

//       if (res?.id) {
//         toast.success("Delete request sent for approval.");
//       }
//     } catch (error) {
//       console.error("Delete request error:", error);
//       toast.error("Could not send the delete request.");
//     }
//   };

//   const approve = async (authorization: Authorization) => {
//     try {
//       const res = await updateAuthorization({
//         id: authorization.id,
//         data: { approval: true, status: false },
//       }).unwrap();

//       if (res?.id) {
//         toast.success("Delete request approved.");
//       }
//     } catch (error) {
//       console.error("Approval error:", error);
//       toast.error("Could not approve the request.");
//     }
//   };

//   const openDelete = (id?: string) => {
//     setDeleteExpenseId(id ?? "");
//     setShowDeleteModal(true);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: "School-Expense-Report",
//     pageStyle: PRINT_PAGE_STYLE,
//     onPrintError: (location, error) => {
//       console.error(`Print error at ${location}:`, error);
//       toast.error("Could not print the expense report.");
//     },
//   });

//   // Actions depend on role and on the approval state of each expense.
//   const renderActions = (expense: Expense) => {
//     const pending = authorizations.find(
//       (a) => a.studentId === expense.id && a.status === true,
//     );
//     const approved = authorizations.find(
//       (a) => a.studentId === expense.id && a.status === false && a.approval === true,
//     );

//     const approveButton = pending && (
//       <button
//         type="button"
//         onClick={() => approve(pending)}
//         className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 ${FOCUS_RING}`}
//       >
//         <ShieldCheck size={14} aria-hidden="true" />
//         Approve
//       </button>
//     );

//     if (role === "user") {
//       if (pending) return approveButton;

//       if (approved) {
//         return (
//           <DeleteButton onClick={() => openDelete(expense.id)} />
//         );
//       }

//       return <DeleteButton label="Request delete" onClick={() => requestDelete(expense)} />;
//     }

//     if (role === "user") {
//       if (pending) return approveButton;

//       if (approved) {
//         return (
//           <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
//             <CheckCircle2 size={14} aria-hidden="true" />
//             Approved
//           </span>
//         );
//       }

//       return <DeleteButton onClick={() => openDelete(expense.id)} />;
//     }

//     return null;
//   };

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-6xl space-y-6">
//         {/* HEADER */}

//         <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
//           <div>
//             <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//               Expenses
//             </h1>
//             <p className="mt-1 text-sm text-slate-500">
//               Signed in as {formatRole(role)}
//             </p>
//           </div>

//           <div className="flex w-full items-center gap-2 sm:w-auto">
//             <div className="w-full sm:w-72">
//               <SearchBox setQuery={setQuery} />
//             </div>

//             {expenses.length > 0 && <PrintButton handlePrint={handlePrint} />}
//           </div>
//         </header>

//         {/* LIST */}

//         <section
//           ref={printRef}
//           className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none"
//         >
//           {/* Print-only heading */}

//           <div className="hidden border-b border-slate-300 px-0 pb-3 print:block">
//             <h2 className="text-lg font-semibold text-slate-900">School expense report</h2>
//             <p className="mt-1 text-xs text-slate-600">
//               {expenses.length} {expenses.length === 1 ? "record" : "records"} · Total{" "}
//               {formatAmount(total)} · Printed {formatDate(new Date().toISOString())}
//             </p>
//           </div>

//           {isLoading ? (
//             <div className="flex min-h-[320px] items-center justify-center">
//               <Loader />
//             </div>
//           ) : expenses.length === 0 ? (
//             <div className="flex flex-col items-center justify-center px-6 py-16 text-center print:hidden">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
//                 <Search size={22} aria-hidden="true" />
//               </div>

//               <p className="mt-4 text-sm text-slate-500">
//                 {query ? "No expenses match your search." : <NoDataFound/>}
//               </p>
//             </div>
//           ) : (
//             <>
//               {/* Summary line, on screen only */}

//               <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 print:hidden">
//                 <p className="text-sm text-slate-500">
//                   <span className="font-semibold text-slate-900 tabular-nums">
//                     {expenses.length}
//                   </span>{" "}
//                   {expenses.length === 1 ? "record" : "records"}
//                 </p>

//                 <p className="text-sm text-slate-500">
//                   Total{" "}
//                   <span className="font-semibold text-slate-900 tabular-nums">
//                     {formatAmount(total)}
//                   </span>
//                 </p>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[800px] border-collapse text-left text-sm">
//                   <caption className="sr-only">Expense records</caption>

//                   <thead>
//                     <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                       <th scope="col" className="px-5 py-3">No.</th>
//                       <th scope="col" className="px-5 py-3">Voucher</th>
//                       <th scope="col" className="px-5 py-3">Date</th>
//                       <th scope="col" className="px-5 py-3">Head</th>
//                       <th scope="col" className="px-5 py-3">Expense</th>
//                       <th scope="col" className="px-5 py-3 text-right">Amount</th>
//                       <th scope="col" className="px-5 py-3 print:hidden">Status</th>
//                       <th scope="col" className="px-5 py-3 text-right print:hidden">
//                         <span className="sr-only">Actions</span>
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">
//                     {expenses.map((expense, index) => {
//                       const pending = authorizations.some(
//                         (a) => a.studentId === expense.id && a.status === true,
//                       );
//                       const approved = authorizations.some(
//                         (a) =>
//                           a.studentId === expense.id &&
//                           a.status === false &&
//                           a.approval === true,
//                       );

//                       return (
//                         <tr
//                           key={expense.id ?? index}
//                           className="transition-colors duration-150 hover:bg-slate-50 print:hover:bg-transparent"
//                         >
//                           <td className="px-5 py-3.5 tabular-nums text-slate-400">
//                             {String(index + 1).padStart(2, "0")}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900">
//                             {expense.serialNo || "–"}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
//                             {formatDate(expense.entryDate)}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
//                             {expense.expenseHead || "–"}
//                           </td>

//                           <td className="max-w-[260px] truncate px-5 py-3.5 text-slate-700">
//                             {expense.expenseType || "–"}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900">
//                             {formatAmount(expense.amount)}
//                           </td>

//                           <td className="px-5 py-3.5 print:hidden">
//                             <StatusPill pending={pending} approved={approved} />
//                           </td>

//                           <td className="px-5 py-3.5 text-right print:hidden">
//                             {renderActions(expense)}
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </>
//           )}
//         </section>
//       </div>

//       <DeleteExpenseConfirmationModal
//         deleteExpenseId={deleteExpenseId}
//         showDeleteModal={showDeleteModal}
//         setShowDeleteModal={setShowDeleteModal}
//       />
//     </div>
//   );
// };

// const DeleteButton = ({
//   label = "Delete",
//   onClick,
// }: {
//   label?: string;
//   onClick: () => void;
// }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 ${FOCUS_RING}`}
//   >
//     <Trash2 size={14} aria-hidden="true" />
//     {label}
//   </button>
// );

// export default ExpenseListPage;

"use client";

import { useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";
import { CheckCircle2, Search, ShieldCheck, Trash2 } from "lucide-react";
import { Loader } from "@/components/Loader";
import DeleteExpenseConfirmationModal from "@/components/Modal/DeleteExpenseConfirmationModal";
import PrintButton from "@/components/PrintButton";
import SearchBox from "@/components/SearchBox";
import {
  useAddAuthorizationDataMutation,
  useAuthorizationsQuery,
  useUpdateAuthorizationMutation,
} from "@/redux/api/authorizationApi";
import { useExpensesQuery } from "@/redux/api/expenseApi";
import { getUserInfo } from "@/service/auth.service";
import NoDataFound from "@/components/NoDataFound";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const PAGE_SIZE = 10;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// Controls the paper itself. Applied only when printing.
const PRINT_PAGE_STYLE = `
  @page {
    size: A4 landscape;
    margin: 10mm;
  }

  @media print {
    html, body {
      background: #ffffff !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
`;

type Expense = {
  id?: string;
  serialNo?: string;
  expenseHead?: string;
  expenseType?: string;
  amount?: number | string;
  entryDate?: string;
};

type Authorization = {
  id?: string;
  studentId?: string;
  status?: boolean;
  approval?: boolean;
};

// --------------------------------------------------
// Helpers
// --------------------------------------------------

// Replaces {name} placeholders, e.g. fill("Signed in as {role}", { role: "User" })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

const StatusPill = ({
  pending,
  approved,
  pendingLabel,
  approvedLabel,
  activeLabel,
}: {
  pending: boolean;
  approved: boolean;
  pendingLabel: string;
  approvedLabel: string;
  activeLabel: string;
}) => {
  if (pending) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200 print:bg-transparent print:px-0 print:ring-0">
        {pendingLabel}
      </span>
    );
  }

  if (approved) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200 print:bg-transparent print:px-0 print:ring-0">
        {approvedLabel}
      </span>
    );
  }

  return <span className="text-xs text-slate-400">{activeLabel}</span>;
};

const DeleteButton = ({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 ${FOCUS_RING}`}
  >
    <Trash2 size={14} aria-hidden="true" />
    {label}
  </button>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const ExpenseListPage = () => {
  const { t, language, money, date } = useLocale();

  const printRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteExpenseId, setDeleteExpenseId] = useState("");

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  // Date-only values are formatted with the school's date format.
  const dateText = (value?: string) => {
    if (!value) return "–";
    return date(String(value).slice(0, 10));
  };

  const userInfo: any = getUserInfo();
  const role: string = userInfo?.userRole || "user";

  // A plain "user" sees "User"; any other role is a super user.
  const roleLabel = role === "user" ? t("expenses.roleUser") : t("expenses.roleSuperUser");

  const listQuery = {
    limit: PAGE_SIZE,
    page: 1,
    sortBy: "",
    sortOrder: "",
    searchTerm: query,
  };

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading } = useExpensesQuery(listQuery);
  const expenses: Expense[] = useMemo(() => data?.expenses ?? [], [data]);

  const { data: authData } = useAuthorizationsQuery(listQuery);
  const authorizations: Authorization[] = useMemo(
    () => authData?.Authorizations ?? [],
    [authData],
  );

  const [addAuthorizationData] = useAddAuthorizationDataMutation();
  const [updateAuthorization] = useUpdateAuthorizationMutation();

  const total = useMemo(
    () => expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [expenses],
  );

  // --------------------------------------------------
  // Actions
  // --------------------------------------------------

  // A regular user asks for a delete; a super user deletes directly.
  const requestDelete = async (expense: Expense) => {
    try {
      const res = await addAuthorizationData({
        studentId: expense.id,
        status: true,
      }).unwrap();

      if (res?.id) toast.success(t("expenses.deleteRequestSent"));
    } catch (error) {
      console.error("Delete request error:", error);
      toast.error(t("expenses.deleteRequestFailed"));
    }
  };

  const approve = async (authorization: Authorization) => {
    try {
      const res = await updateAuthorization({
        id: authorization.id,
        data: { approval: true, status: false },
      }).unwrap();

      if (res?.id) toast.success(t("expenses.deleteApproved"));
    } catch (error) {
      console.error("Approval error:", error);
      toast.error(t("expenses.approveFailed"));
    }
  };

  const openDelete = (id?: string) => {
    setDeleteExpenseId(id ?? "");
    setShowDeleteModal(true);
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: t("expenses.printTitle"),
    pageStyle: PRINT_PAGE_STYLE,
    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
      toast.error(t("expenses.printFailed"));
    },
  });

  // Actions depend on role and on the approval state of each expense.
  const renderActions = (expense: Expense) => {
    const pending = authorizations.find(
      (a) => a.studentId === expense.id && a.status === true,
    );
    const approved = authorizations.find(
      (a) => a.studentId === expense.id && a.status === false && a.approval === true,
    );

    const approveButton = pending && (
      <button
        type="button"
        onClick={() => approve(pending)}
        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 ${FOCUS_RING}`}
      >
        <ShieldCheck size={14} aria-hidden="true" />
        {t("expenses.approve")}
      </button>
    );

    // Regular users request a delete, then delete once it is approved.
    if (role === "user") {
      if (pending) return approveButton;

      if (approved) {
        return (
          <DeleteButton
            label={t("expenses.delete")}
            onClick={() => openDelete(expense.id)}
          />
        );
      }

      return (
        <DeleteButton
          label={t("expenses.requestDelete")}
          onClick={() => requestDelete(expense)}
        />
      );
    }

    // Super users approve requests and delete directly.
    if (pending) return approveButton;

    if (approved) {
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
          <CheckCircle2 size={14} aria-hidden="true" />
          {t("expenses.statusApproved")}
        </span>
      );
    }

    return (
      <DeleteButton
        label={t("expenses.delete")}
        onClick={() => openDelete(expense.id)}
      />
    );
  };

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const countWord = t(
    expenses.length === 1 ? "expenses.recordOne" : "expenses.recordMany",
  );

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        {/* HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
              {t("expenses.title")}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {fill(t("expenses.signedInAs"), { role: roleLabel })}
            </p>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <div className="w-full sm:w-72">
              <SearchBox setQuery={setQuery} />
            </div>

            {expenses.length > 0 && <PrintButton handlePrint={handlePrint} />}
          </div>
        </header>

        {/* LIST */}

        <section
          ref={printRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none"
        >
          {/* Print-only heading */}

          <div className="hidden border-b border-slate-300 px-0 pb-3 print:block">
            <h2 className="text-lg font-semibold text-slate-900">
              {t("expenses.printTitle")}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {fill(t("expenses.printSummary"), {
                count: formatNumber(expenses.length),
                records: countWord,
                total: money(total),
                date: dateText(new Date().toISOString()),
              })}
            </p>
          </div>

          {isLoading ? (
            <div className="flex min-h-[320px] items-center justify-center">
              <Loader />
            </div>
          ) : expenses.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center print:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                <Search size={22} aria-hidden="true" />
              </div>

              {query ? (
                <p className="mt-4 text-sm text-slate-500">
                  {t("expenses.searchNoMatch")}
                </p>
              ) : (
                <div className="mt-4">
                  <NoDataFound />
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Summary line, on screen only */}

              <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 print:hidden">
                <p className="text-sm text-slate-500">
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {formatNumber(expenses.length)}
                  </span>{" "}
                  {countWord}
                </p>

                <p className="text-sm text-slate-500">
                  {t("expenses.total")}{" "}
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {money(total)}
                  </span>
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    {t("expenses.tableCaption")}
                  </caption>

                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      <th scope="col" className="px-5 py-3">
                        {t("expenses.colNo")}
                      </th>
                      <th scope="col" className="px-5 py-3">
                        {t("expenses.colVoucher")}
                      </th>
                      <th scope="col" className="px-5 py-3">
                        {t("expenses.colDate")}
                      </th>
                      <th scope="col" className="px-5 py-3">
                        {t("expenses.colHead")}
                      </th>
                      <th scope="col" className="px-5 py-3">
                        {t("expenses.colExpense")}
                      </th>
                      <th scope="col" className="px-5 py-3 text-right">
                        {t("expenses.colAmount")}
                      </th>
                      <th scope="col" className="px-5 py-3 print:hidden">
                        {t("expenses.colStatus")}
                      </th>
                      <th scope="col" className="px-5 py-3 text-right print:hidden">
                        <span className="sr-only">{t("expenses.colActions")}</span>
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {expenses.map((expense, index) => {
                      const pending = authorizations.some(
                        (a) => a.studentId === expense.id && a.status === true,
                      );
                      const approved = authorizations.some(
                        (a) =>
                          a.studentId === expense.id &&
                          a.status === false &&
                          a.approval === true,
                      );

                      return (
                        <tr
                          key={expense.id ?? index}
                          className="transition-colors duration-150 hover:bg-slate-50 print:hover:bg-transparent"
                        >
                          <td className="px-5 py-3.5 tabular-nums text-slate-400">
                            {formatNumber(index + 1).padStart(2, "0")}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900">
                            {expense.serialNo || "–"}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                            {dateText(expense.entryDate)}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">
                            {expense.expenseHead || "–"}
                          </td>

                          <td className="max-w-[260px] truncate px-5 py-3.5 text-slate-700">
                            {expense.expenseType || "–"}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900">
                            {money(Number(expense.amount || 0))}
                          </td>

                          <td className="px-5 py-3.5 print:hidden">
                            <StatusPill
                              pending={pending}
                              approved={approved}
                              pendingLabel={t("expenses.statusPending")}
                              approvedLabel={t("expenses.statusApproved")}
                              activeLabel={t("expenses.statusActive")}
                            />
                          </td>

                          <td className="px-5 py-3.5 text-right print:hidden">
                            {renderActions(expense)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>

      <DeleteExpenseConfirmationModal
        deleteExpenseId={deleteExpenseId}
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
      />
    </div>
  );
};

export default ExpenseListPage;
