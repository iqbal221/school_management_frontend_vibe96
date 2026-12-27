
// "use client";

// import { Loader } from "@/components/Loader";
// import DeleteOfficialConfirmationModal from "@/components/Modal/DeleteOfficialConfirmationModal";
// import PrintButton from "@/components/PrintButton";
// import SearchBox from "@/components/SearchBox";
// import { useOfficialsQuery } from "@/redux/api/officialApi";
// import Image from "next/image";
// import Link from "next/link";
// import { useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import { toast } from "react-toastify";
// import {
//   AlertCircle,
//   Crown,
//   Mail,
//   MapPin,
//   Pencil,
//   Phone,
//   Plus,
//   RefreshCw,
//   Search,
//   Trash2,
//   Users,
// } from "lucide-react";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const PAGE = 1;
// const PAGE_SIZE = 10;
// const PRINCIPAL_DESIGNATION = "Principle";
// const ADD_OFFICIAL_HREF = "/instituteInfo/officialInfo/addNewOfficial";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// interface Official {
//   id: string;
//   name?: string;
//   designation?: string;
//   contact?: string;
//   email?: string;
//   address?: string;
//   image?: string[];
// }

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// const TableHead = ({
//   children,
//   align = "left",
//   className = "",
// }: {
//   children?: React.ReactNode;
//   align?: "left" | "center";
//   className?: string;
// }) => (
//   <th
//     scope="col"
//     className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
//       align === "center" ? "text-center" : "text-left"
//     } ${className}`}
//   >
//     {children}
//   </th>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const OfficialInfoPage = () => {
//   // The printed area is the table only (toolbar and actions are excluded).
//   const componentRef = useRef<HTMLDivElement>(null);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteOfficialId, setDeleteOfficialId] = useState("");

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading, isError, refetch } = useOfficialsQuery({
//     limit: PAGE_SIZE,
//     page: PAGE,
//     sortBy: "",
//     sortOrder: "",
//     searchTerm,
//   });

//   const officials: Official[] = data?.officials ?? [];

//   // --------------------------------------------------
//   // Actions
//   // --------------------------------------------------

//   const handleDelete = (id: string) => {
//     setDeleteOfficialId(id);
//     setShowDeleteModal(true);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: componentRef,
//     documentTitle: "Official-Information-Report",

//     onPrintError: (location, error) => {
//       console.error(`Print error at ${location}:`, error);
//       toast.error("Failed to print official information.");
//     },

//     pageStyle: `
//       @page {
//         size: A4 landscape;
//         margin: 12mm;
//       }

//       @media print {
//         html, body {
//           background: #ffffff !important;
//           color: #1e293b !important;
//           -webkit-print-color-adjust: exact;
//           print-color-adjust: exact;
//         }

//         .no-print {
//           display: none !important;
//         }

//         .official-print-table {
//           width: 100% !important;
//           min-width: 0 !important;
//           table-layout: fixed !important;
//           border-collapse: collapse !important;
//         }

//         .official-print-table th,
//         .official-print-table td {
//           padding: 9px !important;
//           border: 1px solid #e2e8f0 !important;
//           color: #1e293b !important;
//           font-size: 10px !important;
//           overflow-wrap: anywhere !important;
//         }

//         .official-print-table th {
//           background: #f1f5f9 !important;
//           font-weight: 700 !important;
//           -webkit-print-color-adjust: exact;
//           print-color-adjust: exact;
//         }

//         .official-print-table thead {
//           display: table-header-group;
//         }

//         .official-print-table tr {
//           break-inside: avoid;
//           page-break-inside: avoid;
//         }

//         .official-print-table img {
//           max-width: 40px !important;
//           max-height: 40px !important;
//           object-fit: cover !important;
//         }
//       }
//     `,
//   });

//   // --------------------------------------------------
//   // Loading & error states
//   // --------------------------------------------------

//   if (isLoading) {
//     return (
//       <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3">
//         <Loader />
//       </div>
//     );
//   }

//   if (isError) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center px-4">
//         <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
//           <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
//             <AlertCircle size={24} aria-hidden="true" />
//           </div>

//           <h2 className="mt-4 text-base font-semibold text-slate-900">
//             Officials could not be loaded
//           </h2>
//           <p className="mt-1 text-sm text-slate-500">
//             Check your connection and try again.
//           </p>

//           <button
//             type="button"
//             onClick={() => refetch()}
//             className={`mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-700 ${FOCUS_RING}`}
//           >
//             <RefreshCw size={15} aria-hidden="true" />
//             Try again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         {/* HEADER */}

//         <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//               Officials
//             </h1>
//             <p className="mt-1 text-sm text-slate-500">
//               Institute officials and their contact details.
//             </p>
//           </div>

//           <div className="no-print flex items-center gap-2">
//             <PrintButton handlePrint={handlePrint} />

//             <Link
//               href={ADD_OFFICIAL_HREF}
//               className={`inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
//             >
//               <Plus size={16} aria-hidden="true" />
//               Add official
//             </Link>
//           </div>
//         </header>

//         {/* DIRECTORY */}

//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           {/* Toolbar */}

//           <div className="no-print flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
//             <p className="text-sm text-slate-500">
//               {officials.length} {officials.length === 1 ? "official" : "officials"}
//               {searchTerm && ` matching "${searchTerm}"`}
//             </p>

//             <div className="w-full sm:w-72">
//               <SearchBox setQuery={setSearchTerm} />
//             </div>
//           </div>

//           {/* Table or empty state */}

//           {officials.length > 0 ? (
//             <div ref={componentRef} className="w-full overflow-x-auto">
//               <table className="official-print-table w-full min-w-[860px] table-fixed border-collapse text-left">
//                 <caption className="sr-only">Official information</caption>

//                 <colgroup>
//                   <col className="w-[7%]" />
//                   <col className="w-[30%]" />
//                   <col className="w-[25%]" />
//                   <col className="w-[25%]" />
//                   <col className="no-print w-[13%]" />
//                 </colgroup>

//                 <thead>
//                   <tr className="border-b border-slate-200 bg-slate-50">
//                     <TableHead>No.</TableHead>
//                     <TableHead>Official</TableHead>
//                     <TableHead>Contact</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead align="center" className="no-print">
//                       Actions
//                     </TableHead>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-100">
//                   {officials.map((official, index) => {
//                     const displayName = official.name || "Unnamed official";
//                     const isPrincipal =
//                       official.designation === PRINCIPAL_DESIGNATION;

//                     return (
//                       <tr
//                         key={official.id || index}
//                         className="transition-colors duration-150 hover:bg-slate-50"
//                       >
//                         {/* No. */}

//                         <td className="px-4 py-3.5 align-middle text-sm tabular-nums text-slate-400">
//                           {String((PAGE - 1) * PAGE_SIZE + index + 1).padStart(
//                             2,
//                             "0"
//                           )}
//                         </td>

//                         {/* Official */}

//                         <td className="px-4 py-3.5 align-middle">
//                           <div className="flex min-w-0 items-center gap-3">
//                             {official.image?.[0] ? (
//                               <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
//                                 <Image
//                                   width={40}
//                                   height={40}
//                                   src={official.image[0]}
//                                   alt={`${displayName} profile photo`}
//                                   className="h-auto w-full object-cover"
//                                 />
//                               </div>
//                             ) : (
//                               <div
//                                 aria-hidden="true"
//                                 className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
//                               >
//                                 {displayName.charAt(0).toUpperCase()}
//                               </div>
//                             )}

//                             <div className="min-w-0">
//                               <p
//                                 className="truncate text-sm font-medium text-slate-900"
//                                 title={displayName}
//                               >
//                                 {displayName}
//                               </p>

//                               {official.designation && (
//                                 <p
//                                   className={`mt-0.5 inline-flex items-center gap-1 text-xs font-medium ${
//                                     isPrincipal
//                                       ? "text-amber-700"
//                                       : "text-slate-500"
//                                   }`}
//                                 >
//                                   {isPrincipal && (
//                                     <Crown size={12} aria-hidden="true" />
//                                   )}
//                                   {official.designation}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                         </td>

//                         {/* Contact */}

//                         <td className="px-4 py-3.5 align-middle">
//                           {official.contact ? (
//                             <p className="flex items-center gap-2 text-sm text-slate-700">
//                               <Phone
//                                 size={14}
//                                 className="shrink-0 text-slate-400"
//                                 aria-hidden="true"
//                               />
//                               <span className="break-words">
//                                 {official.contact}
//                               </span>
//                             </p>
//                           ) : (
//                             <p className="text-sm text-slate-400">—</p>
//                           )}

//                           {official.address && (
//                             <p className="mt-1 flex items-start gap-2 text-xs leading-5 text-slate-500">
//                               <MapPin
//                                 size={13}
//                                 className="mt-0.5 shrink-0 text-slate-400"
//                                 aria-hidden="true"
//                               />
//                               <span className="break-words">
//                                 {official.address}
//                               </span>
//                             </p>
//                           )}
//                         </td>

//                         {/* Email */}

//                         <td className="px-4 py-3.5 align-middle">
//                           {official.email ? (
//                             <p className="flex items-center gap-2 break-all text-sm text-slate-700">
//                               <Mail
//                                 size={14}
//                                 className="shrink-0 text-slate-400"
//                                 aria-hidden="true"
//                               />
//                               <span>{official.email}</span>
//                             </p>
//                           ) : (
//                             <p className="text-sm text-slate-400">—</p>
//                           )}
//                         </td>

//                         {/* Actions (hidden when printing) */}

//                         <td className="no-print px-4 py-3.5 align-middle">
//                           <div className="flex items-center justify-center gap-1">
//                             <Link
//                               href={`/instituteInfo/officialInfo/edit/${official.id}`}
//                               aria-label={`Edit ${displayName}`}
//                               title="Edit"
//                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-600 transition-all hover:bg-sky-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9">                   
//                               <Pencil size={15} aria-hidden="true" />
//                             </Link>

//                             <button
//                               type="button"
//                               aria-label={`Delete ${displayName}`}
//                               title="Delete"
//                               onClick={() => handleDelete(official.id)}
//                               className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition-all hover:bg-red-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9">
                            
//                               <Trash2 size={15} aria-hidden="true" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
//                 {searchTerm ? (
//                   <Search size={22} aria-hidden="true" />
//                 ) : (
//                   <Users size={22} aria-hidden="true" />
//                 )}
//               </div>

//               <h3 className="mt-4 text-base font-semibold text-slate-900">
//                 {searchTerm ? "No matching officials" : "No officials yet"}
//               </h3>

//               <p className="mt-1 max-w-sm text-sm text-slate-500">
//                 {searchTerm
//                   ? "Try a different name, designation or contact."
//                   : "Add your first official to start the directory."}
//               </p>

//               {searchTerm ? (
//                 <button
//                   type="button"
//                   onClick={() => setSearchTerm("")}
//                   className={`mt-5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
//                 >
//                   Clear search
//                 </button>
//               ) : (
//                 <Link
//                   href={ADD_OFFICIAL_HREF}
//                   className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
//                 >
//                   <Plus size={16} aria-hidden="true" />
//                   Add official
//                 </Link>
//               )}
//             </div>
//           )}
//         </section>
//       </div>

//       <DeleteOfficialConfirmationModal
//         deleteOfficialId={deleteOfficialId}
//         showDeleteModal={showDeleteModal}
//         setShowDeleteModal={setShowDeleteModal}
//       />
//     </div>
//   );
// };

// export default OfficialInfoPage;


"use client";

import { Loader } from "@/components/Loader";
import DeleteOfficialConfirmationModal from "@/components/Modal/DeleteOfficialConfirmationModal";
import PrintButton from "@/components/PrintButton";
import SearchBox from "@/components/SearchBox";
import { useOfficialsQuery } from "@/redux/api/officialApi";
import { useLocale } from "@/components/common/locale-provider";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";
import {
  AlertCircle,
  Crown,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from "lucide-react";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const PAGE = 1;
const PAGE_SIZE = 10;

// Value stored in the data for the head official. Compared as-is.
const PRINCIPAL_DESIGNATION = "Principle";
const ADD_OFFICIAL_HREF = "/instituteInfo/officialInfo/addNewOfficial";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

interface Official {
  id: string;
  name?: string;
  designation?: string;
  contact?: string;
  email?: string;
  address?: string;
  image?: string[];
}

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

const TableHead = ({
  children,
  align = "left",
  className = "",
}: {
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) => (
  <th
    scope="col"
    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
      align === "center" ? "text-center" : "text-left"
    } ${className}`}
  >
    {children}
  </th>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const OfficialInfoPage = () => {
  const { t, language } = useLocale();

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  // The printed area is the table only.
  const componentRef = useRef<HTMLDivElement>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteOfficialId, setDeleteOfficialId] = useState("");

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading, isError, refetch } = useOfficialsQuery({
    limit: PAGE_SIZE,
    page: PAGE,
    sortBy: "",
    sortOrder: "",
    searchTerm,
  });

  const officials: Official[] = data?.officials ?? [];

  // --------------------------------------------------
  // Actions
  // --------------------------------------------------

  const handleDelete = (id: string) => {
    setDeleteOfficialId(id);
    setShowDeleteModal(true);
  };

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: t("officials.title"),

    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
      toast.error(t("officials.printError"));
    },

    pageStyle: `
      @page {
        size: A4 landscape;
        margin: 12mm;
      }

      @media print {
        html, body {
          background: #ffffff !important;
          color: #1e293b !important;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .no-print {
          display: none !important;
        }

        .official-print-table {
          width: 100% !important;
          min-width: 0 !important;
          table-layout: fixed !important;
          border-collapse: collapse !important;
        }

        .official-print-table th,
        .official-print-table td {
          padding: 9px !important;
          border: 1px solid #e2e8f0 !important;
          color: #1e293b !important;
          font-size: 10px !important;
          overflow-wrap: anywhere !important;
        }

        .official-print-table th {
          background: #f1f5f9 !important;
          font-weight: 700 !important;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .official-print-table thead {
          display: table-header-group;
        }

        .official-print-table tr {
          break-inside: avoid;
          page-break-inside: avoid;
        }

        .official-print-table img {
          max-width: 40px !important;
          max-height: 40px !important;
          object-fit: cover !important;
        }
      }
    `,
  });

  // --------------------------------------------------
  // Loading & error states
  // --------------------------------------------------

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <AlertCircle size={24} aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-base font-semibold text-slate-900">
            {t("officials.loadingError")}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {t("officials.connectionError")}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className={`mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-700 ${FOCUS_RING}`}
          >
            <RefreshCw size={15} aria-hidden="true" />
            {t("officials.tryAgain")}
          </button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const countLabel = `${formatNumber(officials.length)} ${t(
    officials.length === 1 ? "officials.count" : "officials.countPlural",
  )}`;

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl md:text-3xl">
              {t("officials.title")}
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {t("officials.description")}
            </p>
          </div>

          <div className="no-print flex items-center gap-2">
            <PrintButton handlePrint={handlePrint} />

            <Link
              href={ADD_OFFICIAL_HREF}
              className={`inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
            >
              <Plus size={16} aria-hidden="true" />
              {t("officials.add")}
            </Link>
          </div>
        </header>

        {/* DIRECTORY */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {/* Toolbar */}

          <div className="no-print flex flex-col gap-3 border-b border-slate-200 px-4 py-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {countLabel}
              {searchTerm && ` · ${t("officials.matching")} "${searchTerm}"`}
            </p>

            <div className="w-full sm:w-72">
              <SearchBox setQuery={setSearchTerm} />
            </div>
          </div>

          {/* Table or empty state */}

          {officials.length > 0 ? (
            <div ref={componentRef} className="w-full overflow-x-auto">
              <table className="official-print-table w-full min-w-[860px] table-fixed border-collapse text-left">
                <caption className="sr-only">
                  {t("officials.information")}
                </caption>

                <colgroup>
                  <col className="w-[7%]" />
                  <col className="w-[30%]" />
                  <col className="w-[25%]" />
                  <col className="w-[25%]" />
                  <col className="no-print w-[13%]" />
                </colgroup>

                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <TableHead>{t("officials.number")}</TableHead>
                    <TableHead>{t("officials.official")}</TableHead>
                    <TableHead>{t("officials.contact")}</TableHead>
                    <TableHead>{t("officials.email")}</TableHead>
                    <TableHead align="center" className="no-print">
                      {t("officials.actions")}
                    </TableHead>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {officials.map((official, index) => {
                    const displayName =
                      official.name || t("officials.unnamed");

                    const isPrincipal =
                      official.designation === PRINCIPAL_DESIGNATION;

                    return (
                      <tr
                        key={official.id || index}
                        className="transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                      >
                        {/* Number */}

                        <td className="px-4 py-3.5 align-middle text-sm tabular-nums text-slate-400">
                          {formatNumber((PAGE - 1) * PAGE_SIZE + index + 1)}
                        </td>

                        {/* Official */}

                        <td className="px-4 py-3.5 align-middle">
                          <div className="flex min-w-0 items-center gap-3">
                            {official.image?.[0] ? (
                              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                                <Image
                                  width={40}
                                  height={40}
                                  src={official.image[0]}
                                  alt={t("officials.photoAlt").replace(
                                    "{name}",
                                    displayName,
                                  )}
                                  className="h-auto w-full object-cover"
                                />
                              </div>
                            ) : (
                              <div
                                aria-hidden="true"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
                              >
                                {displayName.charAt(0).toUpperCase()}
                              </div>
                            )}

                            <div className="min-w-0">
                              <p
                                className="truncate text-sm font-medium text-slate-900 dark:text-white"
                                title={displayName}
                              >
                                {displayName}
                              </p>

                              {official.designation && (
                                <p
                                  className={`mt-0.5 inline-flex items-center gap-1 text-xs font-medium ${
                                    isPrincipal
                                      ? "text-amber-700"
                                      : "text-slate-500"
                                  }`}
                                >
                                  {isPrincipal && (
                                    <Crown size={12} aria-hidden="true" />
                                  )}
                                  {official.designation}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Contact */}

                        <td className="px-4 py-3.5 align-middle">
                          {official.contact ? (
                            <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                              <Phone
                                size={14}
                                className="shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                              <span className="break-words">
                                {official.contact}
                              </span>
                            </p>
                          ) : (
                            <p className="text-sm text-slate-400">—</p>
                          )}

                          {official.address && (
                            <p className="mt-1 flex items-start gap-2 text-xs leading-5 text-slate-500">
                              <MapPin
                                size={13}
                                className="mt-0.5 shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                              <span className="break-words">
                                {official.address}
                              </span>
                            </p>
                          )}
                        </td>

                        {/* Email */}

                        <td className="px-4 py-3.5 align-middle">
                          {official.email ? (
                            <p className="flex items-center gap-2 break-all text-sm text-slate-700 dark:text-slate-300">
                              <Mail
                                size={14}
                                className="shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                              <span>{official.email}</span>
                            </p>
                          ) : (
                            <p className="text-sm text-slate-400">—</p>
                          )}
                        </td>

                        {/* Actions */}

                        <td className="no-print px-4 py-3.5 align-middle">
                          <div className="flex items-center justify-center gap-1">
                            <Link
                              href={`/instituteInfo/officialInfo/edit/${official.id}`}
                              aria-label={t("officials.editOfficial").replace(
                                "{name}",
                                displayName,
                              )}
                              title={t("officials.edit")}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-600 transition-all hover:bg-sky-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9"
                            >
                              <Pencil size={15} aria-hidden="true" />
                            </Link>

                            <button
                              type="button"
                              aria-label={t("officials.deleteOfficial").replace(
                                "{name}",
                                displayName,
                              )}
                              title={t("officials.delete")}
                              onClick={() => handleDelete(official.id)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition-all hover:bg-red-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9"
                            >
                              <Trash2 size={15} aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* EMPTY STATE */

            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                {searchTerm ? (
                  <Search size={22} aria-hidden="true" />
                ) : (
                  <Users size={22} aria-hidden="true" />
                )}
              </div>

              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                {t(searchTerm ? "officials.noMatching" : "officials.empty")}
              </h3>

              <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                {t(
                  searchTerm
                    ? "officials.tryDifferentSearch"
                    : "officials.emptyDescription",
                )}
              </p>

              {searchTerm ? (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className={`mt-5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
                >
                  {t("officials.clearSearch")}
                </button>
              ) : (
                <Link
                  href={ADD_OFFICIAL_HREF}
                  className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
                >
                  <Plus size={16} aria-hidden="true" />
                  {t("officials.add")}
                </Link>
              )}
            </div>
          )}
        </section>
      </div>

      <DeleteOfficialConfirmationModal
        deleteOfficialId={deleteOfficialId}
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
      />
    </div>
  );
};

export default OfficialInfoPage;