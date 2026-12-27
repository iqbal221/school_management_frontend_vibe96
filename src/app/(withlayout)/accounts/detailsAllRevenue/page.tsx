

// "use client";

// import { Loader } from "@/components/Loader";
// import DeleteRevenueConfirmationModal from "@/components/Modal/DeleteRevenueConfirmationModal";
// import NoDataFound from "@/components/NoDataFound";
// import PrintButton from "@/components/PrintButton";
// import SearchBox from "@/components/SearchBox";
// import {
//   useAddAuthorizationDataMutation,
//   useAuthorizationsQuery,
//   useUpdateAuthorizationMutation,
// } from "@/redux/api/authorizationApi";
// import { useRevenuesQuery } from "@/redux/api/revenueApi";
// import { getUserInfo } from "@/service/auth.service";
// import { CheckCircle2, Clock3, Search, Trash2, XCircle } from "lucide-react";
// import React, { useMemo, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import { toast } from "react-toastify";

// /* =========================================================
//    TYPES
// ========================================================= */

// interface Revenue {
//   id: string;
//   serialNo?: string;
//   entryDate?: string;
//   revenue?: string;
//   amount?: number | string;
// }

// interface Authorization {
//   id: string;
//   studentId: string;
//   status: boolean;
//   approval?: boolean;
// }

// /* =========================================================
//    HELPERS
// ========================================================= */

// const currencyFormatter = new Intl.NumberFormat("en-BD", {
//   minimumFractionDigits: 2,
//   maximumFractionDigits: 2,
// });

// const formatCurrency = (amount: number | string) =>
//   `$ ${currencyFormatter.format(Number(amount) || 0)}`;

// const formatDate = (dateValue?: string) => {
//   if (!dateValue) return "—";
//   const date = new Date(dateValue);
//   if (Number.isNaN(date.getTime())) return "—";

//   return date.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const formatRole = (role: string) => {
//   if (role === "user") return "Super user";
//   if (role === "user") return "user";
//   return role.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
// };

// const printStyle = `
//   @page {
//     size: A4 landscape;
//     margin: 12mm;
//   }

//   @media print {
//     html,
//     body {
//       margin: 0 !important;
//       padding: 0 !important;
//       background: #ffffff !important;
//     }

//     body {
//       -webkit-print-color-adjust: exact !important;
//       print-color-adjust: exact !important;
//       font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
//     }

//     .print-hide {
//       display: none !important;
//     }

//     .print-header {
//       display: flex !important;
//       align-items: flex-end !important;
//       justify-content: space-between !important;
//       padding-bottom: 10px !important;
//       margin-bottom: 16px !important;
//       border-bottom: 2px solid #0f172a !important;
//     }

//     .print-card {
//       border: 0 !important;
//       border-radius: 0 !important;
//       box-shadow: none !important;
//       overflow: visible !important;
//       background: #ffffff !important;
//     }

//     .print-summary {
//       border: 1px solid #cbd5e1 !important;
//       border-radius: 4px !important;
//       box-shadow: none !important;
//       margin-bottom: 16px !important;
//     }

//     .print-table {
//       width: 100% !important;
//       min-width: 0 !important;
//       border-collapse: collapse !important;
//     }

//     .print-table thead {
//       display: table-header-group !important;
//     }

//     .print-table th {
//       background: #f1f5f9 !important;
//       color: #334155 !important;
//       font-size: 10px !important;
//       padding: 8px 10px !important;
//       border-bottom: 1px solid #94a3b8 !important;
//     }

//     .print-table td {
//       font-size: 12px !important;
//       color: #0f172a !important;
//       padding: 8px 10px !important;
//       border-bottom: 1px solid #e2e8f0 !important;
//       white-space: normal !important;
//     }

//     .print-table tr {
//       break-inside: avoid !important;
//       page-break-inside: avoid !important;
//     }
//   }
// `;

// const actionBase =
//   "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1";

// const actionStyles = {
//   approve: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
//   delete: "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
//   request: "border-rose-200 bg-white text-rose-600 hover:bg-rose-50",
// };

// /* =========================================================
//    COMPONENT
// ========================================================= */

// const DetailsAllRevenue = () => {
//   const printRef = useRef<HTMLDivElement | null>(null);

//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteRevenue, setDeleteRevenue] = useState("");
//   const [query, setQuery] = useState("");

//   const [page] = useState<number>(1);
//   const [size] = useState<number>(10);
//   const [sortBy] = useState<string>("");
//   const [sortOrder] = useState<string>("");

//   const queryParams: Record<string, any> = {
//     limit: size,
//     page,
//     sortBy,
//     sortOrder,
//     searchTerm: query,
//   };

//   const userInfo: any = getUserInfo();
//   const userRole: string = userInfo?.userRole || "user";

//   const { data, isLoading } = useRevenuesQuery(queryParams);
//   const allRevenue: Revenue[] = data?.revenues || [];

//   // Authorizations are matched by revenue id, so they must not be limited
//   // by the revenue search term or the 10-row page size.
//   const { data: authData } = useAuthorizationsQuery({ limit: 1000, page: 1 });
//   const authorizationData: Authorization[] = authData?.Authorizations || [];

//   const [addAuthorizationData] = useAddAuthorizationDataMutation();
//   const [updateAuthorization] = useUpdateAuthorizationMutation();

//   const totalRevenue = useMemo(
//     () =>
//       allRevenue.reduce((total, item) => total + Number(item?.amount || 0), 0),
//     [allRevenue],
//   );

//   /* ---------- Handlers ---------- */

//   const handleRequestDelete = async (revenueInfo: Revenue) => {
//     try {
//       const res = await addAuthorizationData({
//         studentId: revenueInfo.id,
//         status: true,
//       }).unwrap();

//       if (res?.id) toast.success("Delete request sent for approval");
//     } catch (error) {
//       console.error("Delete request error:", error);
//       toast.error("Failed to send delete request");
//     }
//   };

//   const handleApproval = async (authorization: Authorization) => {
//     try {
//       const res = await updateAuthorization({
//         id: authorization.id,
//         data: { approval: true, status: false },
//       }).unwrap();

//       if (res?.id) toast.success("Delete request approved");
//     } catch (error) {
//       console.error("Approval error:", error);
//       toast.error("Failed to approve request");
//     }
//   };

//   const handleDelete = (id: string) => {
//     setDeleteRevenue(id);
//     setShowDeleteModal(true);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: "School-Revenue-Report",
//     pageStyle: printStyle,
//     onPrintError: (location, error) => {
//       console.error(`Print error at ${location}:`, error);
//       toast.error("Unable to print the revenue report.");
//     },
//   });

//   /* ---------- Row actions by role ---------- */

//   const renderActions = (revenueInfo: Revenue) => {
//     const pending = authorizationData.find(
//       (item) => item.studentId === revenueInfo.id && item.status === true,
//     );

//     const approved = authorizationData.find(
//       (item) =>
//         item.studentId === revenueInfo.id &&
//         item.status === false &&
//         item.approval === true,
//     );

//     const approveButton = pending && (
//       <button
//         type="button"
//         onClick={() => handleApproval(pending)}
//         className={`${actionBase} ${actionStyles.approve}`}
//       >
//         <Clock3 className="h-3.5 w-3.5" />
//         Approve delete
//       </button>
//     );

//     if (userRole === "user") {
//       return (
//         <>
//           {approveButton}
//           {approved && (
//             <button
//               type="button"
//               onClick={() => handleDelete(revenueInfo.id)}
//               className={`${actionBase} ${actionStyles.delete}`}
//             >
//               <Trash2 className="h-3.5 w-3.5" />
//               Delete
//             </button>
//           )}
//           {!pending && !approved && (
//             <button
//               type="button"
//               onClick={() => handleRequestDelete(revenueInfo)}
//               className={`${actionBase} ${actionStyles.request}`}
//             >
//               <Trash2 className="h-3.5 w-3.5" />
//               Request delete
//             </button>
//           )}
//         </>
//       );
//     }

//     if (userRole === "user") {
//       return (
//         <>
//           {approveButton}
//           {approved && (
//             <span
//               className={`${actionBase} border-transparent bg-emerald-50 text-emerald-700`}
//             >
//               <CheckCircle2 className="h-3.5 w-3.5" />
//               Approved
//             </span>
//           )}
//           {!pending && !approved && (
//             <button
//               type="button"
//               onClick={() => handleDelete(revenueInfo.id)}
//               className={`${actionBase} ${actionStyles.request}`}
//             >
//               <Trash2 className="h-3.5 w-3.5" />
//               Delete
//             </button>
//           )}
//         </>
//       );
//     }

//     return null;
//   };

//   const generatedOn = formatDate(new Date().toISOString());

//   /* =========================================================
//      UI
//   ========================================================= */

//   return (
//     <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl space-y-6">
//         {/* HEADER (screen only) */}
//         <header className="print-hide flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//           <div>
//             <div className="flex flex-wrap items-center gap-3">
//               <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
//                 All Revenue
//               </h1>
//               <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
//                 {formatRole(userRole)}
//               </span>
//             </div>
//             <p className="mt-0.5 text-sm text-slate-500">
//               View and manage school revenue records.
//             </p>
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
//             <div className="w-full sm:w-72">
//               <SearchBox setQuery={setQuery} />
//             </div>
//             <PrintButton handlePrint={handlePrint} />
//           </div>
//         </header>

//         {/* PRINTABLE REPORT */}
//         <div ref={printRef} className="space-y-6">
//           {/* Print-only header */}
//           <div className="print-header hidden">
//             <h1 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
//               School Revenue Report
//             </h1>
//             <p style={{ fontSize: 11, color: "#475569" }}>
//               Generated {generatedOn}
//             </p>
//           </div>

//           {/* Summary */}
//           <section className="print-summary grid grid-cols-1 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0">
//             <div className="px-6 py-5">
//               <p className="text-sm font-medium text-slate-500">Records</p>
//               <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
//                 {allRevenue.length}
//               </p>
//             </div>
//             <div className="px-6 py-5">
//               <p className="text-sm font-medium text-slate-500">
//                 Total revenue
//               </p>
//               <p className="mt-1 text-2xl font-semibold tabular-nums text-emerald-700">
//                 {formatCurrency(totalRevenue)}
//               </p>
//             </div>
//           </section>

//           {/* Table */}
//           <section className="print-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//             {isLoading ? (
//               <div className="flex min-h-[400px] items-center justify-center">
//                 <Loader />
//               </div>
//             ) : allRevenue.length > 0 ? (
//               <div className="overflow-x-auto">
//                 <table className="print-table w-full min-w-[800px] border-collapse text-left">
//                   <thead className="border-b border-slate-200 bg-slate-50">
//                     <tr>
//                       <th className="w-14 px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                         No.
//                       </th>
//                       <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Voucher No
//                       </th>
//                       <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Receive Date
//                       </th>
//                       <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Revenue
//                       </th>
//                       <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Amount
//                       </th>
//                       <th className="print-hide px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">
//                     {allRevenue.map((revenueInfo, index) => (
//                       <tr
//                         key={revenueInfo.id || index}
//                         className="transition-colors hover:bg-slate-50/70"
//                       >
//                         <td className="whitespace-nowrap px-6 py-4 text-sm tabular-nums text-slate-400">
//                           {String(index + 1).padStart(2, "0")}
//                         </td>
//                         <td className="whitespace-nowrap px-6 py-4 font-mono text-sm font-medium text-slate-800">
//                           {revenueInfo.serialNo || "—"}
//                         </td>
//                         <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
//                           {formatDate(revenueInfo.entryDate)}
//                         </td>
//                         <td className="px-6 py-4 text-sm text-slate-700">
//                           <p className="max-w-[320px] break-words">
//                             {revenueInfo.revenue || "—"}
//                           </p>
//                         </td>
//                         <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-semibold tabular-nums text-slate-900">
//                           {formatCurrency(revenueInfo.amount ?? 0)}
//                         </td>
//                         <td className="print-hide whitespace-nowrap px-6 py-4">
//                           <div className="flex justify-end gap-2">
//                             {renderActions(revenueInfo)}
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             ) : (
//               <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
//                   <Search className="h-6 w-6" />
//                 </div>
//                <NoDataFound/>
//                 <p className="mt-1 max-w-sm text-sm text-slate-500">
//                   {query
//                     ? "No records match your search."
//                     : <NoDataFound/>}
//                 </p>
//                 {query && (
//                   <button
//                     type="button"
//                     onClick={() => setQuery("")}
//                     className="print-hide mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
//                   >
//                     <XCircle className="h-4 w-4" />
//                     Clear search
//                   </button>
//                 )}
//               </div>
//             )}
//           </section>
//         </div>
//       </div>

//       <DeleteRevenueConfirmationModal
//         deleteRevenueId={deleteRevenue}
//         showDeleteModal={showDeleteModal}
//         setShowDeleteModal={setShowDeleteModal}
//       />
//     </main>
//   );
// };

// export default DetailsAllRevenue;

"use client";

import { Loader } from "@/components/Loader";
import DeleteRevenueConfirmationModal from "@/components/Modal/DeleteRevenueConfirmationModal";
import NoDataFound from "@/components/NoDataFound";
import PrintButton from "@/components/PrintButton";
import SearchBox from "@/components/SearchBox";
import {
  useAddAuthorizationDataMutation,
  useAuthorizationsQuery,
  useUpdateAuthorizationMutation,
} from "@/redux/api/authorizationApi";
import { useRevenuesQuery } from "@/redux/api/revenueApi";
import { getUserInfo } from "@/service/auth.service";
import { useLocale } from "@/components/common/locale-provider";
import { CheckCircle2, Clock3, Search, Trash2, XCircle } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";

/* =========================================================
   TYPES
========================================================= */

interface Revenue {
  id: string;
  serialNo?: string;
  entryDate?: string;
  revenue?: string;
  amount?: number | string;
}

interface Authorization {
  id: string;
  studentId: string;
  status: boolean;
  approval?: boolean;
}

/* =========================================================
   HELPERS
========================================================= */

// Replaces {name} placeholders, e.g. fill("Generated {date}", { date: "1 Jan" })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

const printStyle = `
  @page {
    size: A4 landscape;
    margin: 12mm;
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

    .print-hide {
      display: none !important;
    }

    .print-header {
      display: flex !important;
      align-items: flex-end !important;
      justify-content: space-between !important;
      padding-bottom: 10px !important;
      margin-bottom: 16px !important;
      border-bottom: 2px solid #0f172a !important;
    }

    .print-card {
      border: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      overflow: visible !important;
      background: #ffffff !important;
    }

    .print-summary {
      border: 1px solid #cbd5e1 !important;
      border-radius: 4px !important;
      box-shadow: none !important;
      margin-bottom: 16px !important;
    }

    .print-table {
      width: 100% !important;
      min-width: 0 !important;
      border-collapse: collapse !important;
    }

    .print-table thead {
      display: table-header-group !important;
    }

    .print-table th {
      background: #f1f5f9 !important;
      color: #334155 !important;
      font-size: 10px !important;
      padding: 8px 10px !important;
      border-bottom: 1px solid #94a3b8 !important;
    }

    .print-table td {
      font-size: 12px !important;
      color: #0f172a !important;
      padding: 8px 10px !important;
      border-bottom: 1px solid #e2e8f0 !important;
      white-space: normal !important;
    }

    .print-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
  }
`;

const actionBase =
  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1";

const actionStyles = {
  approve: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
  delete: "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
  request: "border-rose-200 bg-white text-rose-600 hover:bg-rose-50",
};

/* =========================================================
   COMPONENT
========================================================= */

const DetailsAllRevenue = () => {
  const { t, language, money, date } = useLocale();

  const printRef = useRef<HTMLDivElement | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteRevenue, setDeleteRevenue] = useState("");
  const [query, setQuery] = useState("");

  const [page] = useState<number>(1);
  const [size] = useState<number>(10);
  const [sortBy] = useState<string>("");
  const [sortOrder] = useState<string>("");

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
    if (!value) return "—";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return "—";
    return date(value.slice(0, 10));
  };

  const queryParams: Record<string, any> = {
    limit: size,
    page,
    sortBy,
    sortOrder,
    searchTerm: query,
  };

  const userInfo: any = getUserInfo();
  const userRole: string = userInfo?.userRole || "user";

  // Role labels: a plain "user" sees "User"; any other role is a super user.
  const roleLabel =
    userRole === "user" ? t("role.user") : t("role.superUser");

  const { data, isLoading } = useRevenuesQuery(queryParams);
  const allRevenue: Revenue[] = data?.revenues || [];

  // Authorizations are matched by revenue id, so they must not be limited
  // by the revenue search term or the 10-row page size.
  const { data: authData } = useAuthorizationsQuery({ limit: 1000, page: 1 });
  const authorizationData: Authorization[] = authData?.Authorizations || [];

  const [addAuthorizationData] = useAddAuthorizationDataMutation();
  const [updateAuthorization] = useUpdateAuthorizationMutation();

  const totalRevenue = useMemo(
    () =>
      allRevenue.reduce((total, item) => total + Number(item?.amount || 0), 0),
    [allRevenue],
  );

  /* ---------- Handlers ---------- */

  const handleRequestDelete = async (revenueInfo: Revenue) => {
    try {
      const res = await addAuthorizationData({
        studentId: revenueInfo.id,
        status: true,
      }).unwrap();

      if (res?.id) toast.success(t("revenue.requestSent"));
    } catch (error) {
      console.error("Delete request error:", error);
      toast.error(t("revenue.requestFailed"));
    }
  };

  const handleApproval = async (authorization: Authorization) => {
    try {
      const res = await updateAuthorization({
        id: authorization.id,
        data: { approval: true, status: false },
      }).unwrap();

      if (res?.id) toast.success(t("revenue.approvedToast"));
    } catch (error) {
      console.error("Approval error:", error);
      toast.error(t("revenue.approveFailed"));
    }
  };

  const handleDelete = (id: string) => {
    setDeleteRevenue(id);
    setShowDeleteModal(true);
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: t("revenue.printTitle"),
    pageStyle: printStyle,
    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
      toast.error(t("revenue.printFailed"));
    },
  });

  /* ---------- Row actions by role ---------- */

  const renderActions = (revenueInfo: Revenue) => {
    const pending = authorizationData.find(
      (item) => item.studentId === revenueInfo.id && item.status === true,
    );

    const approved = authorizationData.find(
      (item) =>
        item.studentId === revenueInfo.id &&
        item.status === false &&
        item.approval === true,
    );

    const approveButton = pending && (
      <button
        type="button"
        onClick={() => handleApproval(pending)}
        className={`${actionBase} ${actionStyles.approve}`}
      >
        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
        {t("revenue.approveDelete")}
      </button>
    );

    // Regular users request deletion and then delete once it is approved.
    if (userRole === "user") {
      return (
        <>
          {approveButton}
          {approved && (
            <button
              type="button"
              onClick={() => handleDelete(revenueInfo.id)}
              className={`${actionBase} ${actionStyles.delete}`}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t("revenue.delete")}
            </button>
          )}
          {!pending && !approved && (
            <button
              type="button"
              onClick={() => handleRequestDelete(revenueInfo)}
              className={`${actionBase} ${actionStyles.request}`}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t("revenue.requestDelete")}
            </button>
          )}
        </>
      );
    }

    // Super users approve requests and can delete directly.
    return (
      <>
        {approveButton}
        {approved && (
          <span
            className={`${actionBase} border-transparent bg-emerald-50 text-emerald-700`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t("revenue.approved")}
          </span>
        )}
        {!pending && !approved && (
          <button
            type="button"
            onClick={() => handleDelete(revenueInfo.id)}
            className={`${actionBase} ${actionStyles.request}`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t("revenue.delete")}
          </button>
        )}
      </>
    );
  };

  const generatedOn = dateText(new Date().toISOString());

  /* =========================================================
     UI
  ========================================================= */

  return (
    <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* HEADER (screen only) */}
        <header className="print-hide flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                {t("revenue.title")}
              </h1>
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                {roleLabel}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-slate-500">
              {t("revenue.subtitle")}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-72">
              <SearchBox setQuery={setQuery} />
            </div>
            <PrintButton handlePrint={handlePrint} />
          </div>
        </header>

        {/* PRINTABLE REPORT */}
        <div ref={printRef} className="space-y-6">
          {/* Print-only header */}
          <div className="print-header hidden">
            <h1 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
              {t("revenue.printTitle")}
            </h1>
            <p style={{ fontSize: 11, color: "#475569" }}>
              {fill(t("revenue.generatedOn"), { date: generatedOn })}
            </p>
          </div>

          {/* Summary */}
          <section className="print-summary grid grid-cols-1 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-5">
              <p className="text-sm font-medium text-slate-500">
                {t("revenue.records")}
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
                {formatNumber(allRevenue.length)}
              </p>
            </div>
            <div className="px-6 py-5">
              <p className="text-sm font-medium text-slate-500">
                {t("revenue.totalRevenue")}
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-emerald-700">
                {money(totalRevenue)}
              </p>
            </div>
          </section>

          {/* Table */}
          <section className="print-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {isLoading ? (
              <div className="flex min-h-[400px] items-center justify-center">
                <Loader />
              </div>
            ) : allRevenue.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="print-table w-full min-w-[800px] border-collapse text-left">
                  <thead className="border-b border-slate-200 bg-slate-50">
                    <tr>
                      <th className="w-14 px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("revenue.colNo")}
                      </th>
                      <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("revenue.colVoucher")}
                      </th>
                      <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("revenue.colReceiveDate")}
                      </th>
                      <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("revenue.colRevenue")}
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("revenue.colAmount")}
                      </th>
                      <th className="print-hide px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("revenue.colActions")}
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {allRevenue.map((revenueInfo, index) => (
                      <tr
                        key={revenueInfo.id || index}
                        className="transition-colors hover:bg-slate-50/70"
                      >
                        <td className="whitespace-nowrap px-6 py-4 text-sm tabular-nums text-slate-400">
                          {formatNumber(index + 1).padStart(2, "0")}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 font-mono text-sm font-medium text-slate-800">
                          {revenueInfo.serialNo || "—"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                          {dateText(revenueInfo.entryDate)}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700">
                          <p className="max-w-[320px] break-words">
                            {revenueInfo.revenue || "—"}
                          </p>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-semibold tabular-nums text-slate-900">
                          {money(Number(revenueInfo.amount ?? 0))}
                        </td>
                        <td className="print-hide whitespace-nowrap px-6 py-4">
                          <div className="flex justify-end gap-2">
                            {renderActions(revenueInfo)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Search className="h-6 w-6" aria-hidden="true" />
                </div>

                {query ? (
                  <p className="mt-3 max-w-sm text-sm text-slate-500">
                    {t("revenue.noMatch")}
                  </p>
                ) : (
                  <NoDataFound />
                )}

                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="print-hide mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    {t("revenue.clearSearch")}
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      <DeleteRevenueConfirmationModal
        deleteRevenueId={deleteRevenue}
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
      />
    </main>
  );
};

export default DetailsAllRevenue;