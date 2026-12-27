
// "use client";

// import { Loader } from "@/components/Loader";
// import DeleteTeacherConfirmationModal from "@/components/Modal/DeleteTeacherConfirmationModal";
// import PrintButton from "@/components/PrintButton";
// import SearchBox from "@/components/SearchBox";
// import { useTeachersQuery } from "@/redux/api/teacherApi";
// import Image from "next/image";
// import Link from "next/link";
// import { useMemo, useRef, useState } from "react";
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
//   type LucideIcon,
// } from "lucide-react";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const PAGE = 1;
// const PAGE_SIZE = 10;
// const PRINCIPAL_DESIGNATION = "Principle";
// const ADD_TEACHER_HREF = "/instituteInfo/teacherInfo/addNewTeacher";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// interface Teacher {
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

// type StatCardProps = {
//   label: string;
//   value: number;
//   icon: LucideIcon;
//   iconClass: string;
// };

// const StatCard = ({ label, value, icon: Icon, iconClass }: StatCardProps) => (
//   <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//     <div>
//       <p className="text-sm font-medium text-slate-500">{label}</p>
//       <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
//         {value.toLocaleString("en-US")}
//       </p>
//     </div>

//     <div
//       className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
//     >
//       <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
//     </div>
//   </div>
// );

// const TableHead = ({
//   children,
//   align = "left",
// }: {
//   children: React.ReactNode;
//   align?: "left" | "center";
// }) => (
//   <th
//     scope="col"
//     className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
//       align === "center" ? "text-center" : "text-left"
//     }`}
//   >
//     {children}
//   </th>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const TeacherInfoPage = () => {
//   const componentRef = useRef<HTMLTableElement>(null);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [isPrinting, setIsPrinting] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteTeacherId, setDeleteTeacherId] = useState("");

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading, isError, refetch } = useTeachersQuery({
//     limit: PAGE_SIZE,
//     page: PAGE,
//     sortBy: "",
//     sortOrder: "",
//     searchTerm,
//   });

//   const teachers: Teacher[] = useMemo(() => data?.teachers ?? [], [data]);

//   // Principal first; other teachers keep their original order.
//   const sortedTeachers = useMemo(
//     () =>
//       [...teachers].sort(
//         (a, b) =>
//           Number(b.designation === PRINCIPAL_DESIGNATION) -
//           Number(a.designation === PRINCIPAL_DESIGNATION)
//       ),
//     [teachers]
//   );

//   const principalCount = teachers.filter(
//     (t) => t.designation === PRINCIPAL_DESIGNATION
//   ).length;
//   const phoneCount = teachers.filter((t) => t.contact).length;
//   const emailCount = teachers.filter((t) => t.email).length;

//   // --------------------------------------------------
//   // Actions
//   // --------------------------------------------------

//   const handleDelete = (id: string) => {
//     setDeleteTeacherId(id);
//     setShowDeleteModal(true);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: componentRef,
//     documentTitle: "SchoolERP-Teacher-Information",

//     onBeforePrint: async () => {
//       setIsPrinting(true);

//       // Wait for React to remove the Actions column before printing.
//       await new Promise<void>((resolve) => {
//         requestAnimationFrame(() => {
//           requestAnimationFrame(() => resolve());
//         });
//       });
//     },

//     onAfterPrint: () => setIsPrinting(false),

//     onPrintError: (location, error) => {
//       console.error(`Print error at ${location}:`, error);
//       setIsPrinting(false);
//       toast.error("Failed to print teacher information.");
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

//         table {
//           width: 100% !important;
//           min-width: 0 !important;
//           table-layout: fixed !important;
//           border-collapse: collapse !important;
//         }

//         caption {
//           display: table-caption !important;
//           text-align: left !important;
//           padding: 0 0 18px !important;
//         }

//         thead { display: table-header-group; }

//         tr {
//           break-inside: avoid;
//           page-break-inside: avoid;
//         }

//         th, td {
//           padding: 9px !important;
//           border: 1px solid #e2e8f0 !important;
//           color: #1e293b !important;
//           font-size: 10px !important;
//           overflow-wrap: anywhere !important;
//         }

//         th {
//           background: #f1f5f9 !important;
//           font-weight: 700 !important;
//           -webkit-print-color-adjust: exact;
//           print-color-adjust: exact;
//         }

//         img {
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
//             Teachers could not be loaded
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
//               Teachers
//             </h1>
//             <p className="mt-1 text-sm text-slate-500">
//               Manage teacher profiles and contact details.
//             </p>
//           </div>

//           <div className="flex items-center gap-2">
//             <PrintButton handlePrint={handlePrint} />

//             <Link
//               href={ADD_TEACHER_HREF}
//               className={`inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
//             >
//               <Plus size={16} aria-hidden="true" />
//               Add teacher
//             </Link>
//           </div>
//         </header>

//         {/* DIRECTORY */}

//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           {/* Toolbar */}

//           <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
//               <p className="text-sm text-slate-500">
//               {teachers.length} {teachers.length === 1 ? "teacher" : "teachers"}
//               {searchTerm && ` matching "${searchTerm}"`}
//             </p>

//             <div className="w-full sm:w-72">
//               <SearchBox setQuery={setSearchTerm} />
//             </div>
//           </div>

//           {/* Table or empty state */}

//           {sortedTeachers.length > 0 ? (
//             <div className="w-full overflow-x-auto">
//               <table
//                 ref={componentRef}
//                 className={`w-full border-collapse text-left ${
//                   isPrinting ? "min-w-0" : "min-w-[860px]"
//                 }`}
//               >
//                 <caption className="sr-only">Teacher directory</caption>

//                 <colgroup>
//                   <col className="w-[7%]" />
//                   <col className="w-[30%]" />
//                   <col className="w-[23%]" />
//                   <col className="w-[25%]" />
//                   {!isPrinting && <col className="w-[15%]" />}
//                 </colgroup>

//                 <thead>
//                   <tr className="border-b border-slate-200 bg-slate-50">
//                     <TableHead>No.</TableHead>
//                     <TableHead>Teacher</TableHead>
//                     <TableHead>Contact</TableHead>
//                     <TableHead>Email</TableHead>
//                     {!isPrinting && <TableHead align="center">Actions</TableHead>}
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-100">
//                   {sortedTeachers.map((teacher, index) => {
//                     const displayName = teacher.name || "Unnamed teacher";
//                     const isPrincipal =
//                       teacher.designation === PRINCIPAL_DESIGNATION;

//                     return (
//                       <tr
//                         key={teacher.id}
//                         className="transition-colors duration-150 hover:bg-slate-50"
//                       >
//                         {/* No. */}

//                         <td className="px-4 py-3.5 align-middle text-sm tabular-nums text-slate-400">
//                           {String((PAGE - 1) * PAGE_SIZE + index + 1).padStart(
//                             2,
//                             "0"
//                           )}
//                         </td>

//                         {/* Teacher */}

//                         <td className="px-4 py-3.5 align-middle">
//                           <div className="flex min-w-0 items-center gap-3">
//                             {teacher.image?.[0] ? (
//                               <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
//                                 <Image
//                                   width={40}
//                                   height={40}
//                                   src={teacher.image[0]}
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
//                               <p className="truncate text-sm font-medium text-slate-900">
//                                 {displayName}
//                               </p>

//                               {teacher.designation && (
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
//                                   {teacher.designation}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                         </td>

//                         {/* Contact */}

//                         <td className="px-4 py-3.5 align-middle">
//                           {teacher.contact ? (
//                             <p className="flex items-center gap-2 text-sm text-slate-700">
//                               <Phone
//                                 size={14}
//                                 className="shrink-0 text-slate-400"
//                                 aria-hidden="true"
//                               />
//                               <span className="break-words">
//                                 {teacher.contact}
//                               </span>
//                             </p>
//                           ) : (
//                             <p className="text-sm text-slate-400">—</p>
//                           )}

//                           {teacher.address && (
//                             <p className="mt-1 flex items-start gap-2 text-xs leading-5 text-slate-500">
//                               <MapPin
//                                 size={13}
//                                 className="mt-0.5 shrink-0 text-slate-400"
//                                 aria-hidden="true"
//                               />
//                               <span className="break-words">
//                                 {teacher.address}
//                               </span>
//                             </p>
//                           )}
//                         </td>

//                         {/* Email */}

//                         <td className="px-4 py-3.5 align-middle">
//                           {teacher.email ? (
//                             <p className="break-all text-sm text-slate-700">
//                               {teacher.email}
//                             </p>
//                           ) : (
//                             <p className="text-sm text-slate-400">—</p>
//                           )}
//                         </td>

//                         {/* Actions */}

//                         {!isPrinting && (
//                           <td className="px-4 py-3.5 align-middle">
//                             <div className="flex items-center justify-center gap-1">
//                               <Link
//                                 href={`/instituteInfo/teacherInfo/edit/${teacher.id}`}
//                                 aria-label={`Edit ${displayName}`}
//                                 title="Edit"
//                                 className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-600 transition-all hover:bg-sky-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9"
//                               >
//                                 <Pencil size={15} aria-hidden="true" />
//                               </Link>

//                               <button
//                                 type="button"
//                                 aria-label={`Delete ${displayName}`}
//                                 title="Delete"
//                                 onClick={() => handleDelete(teacher.id)}
//                                 className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition-all hover:bg-red-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9"
//                               >
//                                 <Trash2 size={15} aria-hidden="true" />
//                               </button>
//                             </div>
//                           </td>
//                         )}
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
//                 {searchTerm ? "No matching teachers" : "No teachers yet"}
//               </h3>

//               <p className="mt-1 max-w-sm text-sm text-slate-500">
//                 {searchTerm
//                   ? "Try a different name, designation or contact."
//                   : "Add your first teacher to start building the directory."}
//               </p>
//             </div>
//           )}
//         </section>
//       </div>

//       <DeleteTeacherConfirmationModal
//         deleteTeacherId={deleteTeacherId}
//         showDeleteModal={showDeleteModal}
//         setShowDeleteModal={setShowDeleteModal}
//       />
//     </div>
//   );
// };

// export default TeacherInfoPage;



"use client";

import { Loader } from "@/components/Loader";
import DeleteTeacherConfirmationModal from "@/components/Modal/DeleteTeacherConfirmationModal";
import PrintButton from "@/components/PrintButton";
import SearchBox from "@/components/SearchBox";
import { useTeachersQuery } from "@/redux/api/teacherApi";
import { useLocale } from "@/components/common/locale-provider";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";
import {
  AlertCircle,
  Crown,
  MapPin,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const PAGE = 1;
const PAGE_SIZE = 10;

// Value stored in the data for the head teacher. Compared as-is.
const PRINCIPAL_DESIGNATION = "Principle";
const ADD_TEACHER_HREF = "/instituteInfo/teacherInfo/addNewTeacher";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

interface Teacher {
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

type StatCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  iconClass: string;
};

const StatCard = ({ label, value, icon: Icon, iconClass }: StatCardProps) => (
  <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <div className="min-w-0">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
        {value}
      </p>
    </div>

    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
    >
      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
    </div>
  </div>
);

const TableHead = ({
  children,
  align = "left",
}: {
  children: ReactNode;
  align?: "left" | "center";
}) => (
  <th
    scope="col"
    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${
      align === "center" ? "text-center" : "text-left"
    }`}
  >
    {children}
  </th>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const TeacherInfoPage = () => {
  const { t, language } = useLocale();

  const componentRef = useRef<HTMLTableElement>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [isPrinting, setIsPrinting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTeacherId, setDeleteTeacherId] = useState("");

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading, isError, refetch } = useTeachersQuery({
    limit: PAGE_SIZE,
    page: PAGE,
    sortBy: "",
    sortOrder: "",
    searchTerm,
  });

  const teachers: Teacher[] = useMemo(() => data?.teachers ?? [], [data]);

  // Principal first; other teachers keep their original order.
  const sortedTeachers = useMemo(
    () =>
      [...teachers].sort(
        (a, b) =>
          Number(b.designation === PRINCIPAL_DESIGNATION) -
          Number(a.designation === PRINCIPAL_DESIGNATION),
      ),
    [teachers],
  );

  const principalCount = teachers.filter(
    (teacher) => teacher.designation === PRINCIPAL_DESIGNATION,
  ).length;

  const contactCount = teachers.filter((teacher) => teacher.contact).length;

  // --------------------------------------------------
  // Actions
  // --------------------------------------------------

  const handleDelete = (id: string) => {
    setDeleteTeacherId(id);
    setShowDeleteModal(true);
  };

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: t("teacherInfo.schoolErpTeacherInformation"),

    onBeforePrint: async () => {
      setIsPrinting(true);

      // Wait for React to remove the Actions column before printing.
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });
    },

    onAfterPrint: () => setIsPrinting(false),

    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
      setIsPrinting(false);
      toast.error(t("teacherInfo.failedToPrintTeacherInformation"));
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

        table {
          width: 100% !important;
          min-width: 0 !important;
          table-layout: fixed !important;
          border-collapse: collapse !important;
        }

        caption {
          display: table-caption !important;
          text-align: left !important;
          padding: 0 0 18px !important;
        }

        thead { display: table-header-group; }

        tr {
          break-inside: avoid;
          page-break-inside: avoid;
        }

        th, td {
          padding: 9px !important;
          border: 1px solid #e2e8f0 !important;
          color: #1e293b !important;
          font-size: 10px !important;
          overflow-wrap: anywhere !important;
        }

        th {
          background: #f1f5f9 !important;
          font-weight: 700 !important;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        img {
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
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <AlertCircle size={24} aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
            {t("teacherInfo.teachersCouldNotBeLoaded")}
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t("teacherInfo.checkConnectionAndTryAgain")}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className={`mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-700 ${FOCUS_RING}`}
          >
            <RefreshCw size={15} aria-hidden="true" />
            {t("teacherInfo.tryAgain")}
          </button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const countLabel = `${formatNumber(teachers.length)} ${t(
    teachers.length === 1 ? "teacherInfo.teacherCount" : "teacherInfo.teachersCount",
  )}`;

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl md:text-3xl">
              {t("teacherInfo.teachers")}
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {t("teacherInfo.manageTeacherProfiles")}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <PrintButton handlePrint={handlePrint} />

            <Link
              href={ADD_TEACHER_HREF}
              className={`inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
            >
              <Plus size={16} aria-hidden="true" />
              {t("teacherInfo.addTeacher")}
            </Link>
          </div>
        </header>

        {/* STATISTICS */}

        {/* <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            label={t("teacherInfo.totalTeachers")}
            value={formatNumber(data?.meta?.total ?? teachers.length)}
            icon={Users}
            iconClass="bg-blue-50 text-blue-600"
          />

          <StatCard
            label={t("teacherInfo.principals")}
            value={formatNumber(principalCount)}
            icon={Crown}
            iconClass="bg-amber-50 text-amber-600"
          />

          <StatCard
            label={t("teacherInfo.withContact")}
            value={formatNumber(contactCount)}
            icon={Phone}
            iconClass="bg-emerald-50 text-emerald-600"
          />
        </div> */}

        {/* DIRECTORY */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {/* Toolbar */}

          <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {countLabel}
              {searchTerm && ` · ${t("teacherInfo.matching")} "${searchTerm}"`}
            </p>

            <div className="w-full sm:w-72">
              <SearchBox setQuery={setSearchTerm} />
            </div>
          </div>

          {/* Table or empty state */}

          {sortedTeachers.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table
                ref={componentRef}
                className={`w-full border-collapse text-left ${
                  isPrinting ? "min-w-0" : "min-w-[860px]"
                }`}
              >
                <caption className="sr-only">
                  {t("teacherInfo.teacherDirectory")}
                </caption>

                <colgroup>
                  <col className="w-[7%]" />
                  <col className="w-[30%]" />
                  <col className="w-[23%]" />
                  <col className="w-[25%]" />
                  {!isPrinting && <col className="w-[15%]" />}
                </colgroup>

                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60">
                    <TableHead>{t("teacherInfo.no")}</TableHead>
                    <TableHead>{t("teacherInfo.teacher")}</TableHead>
                    <TableHead>{t("teacherInfo.contact")}</TableHead>
                    <TableHead>{t("teacherInfo.email")}</TableHead>

                    {!isPrinting && (
                      <TableHead align="center">
                        {t("teacherInfo.actions")}
                      </TableHead>
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {sortedTeachers.map((teacher, index) => {
                    const displayName =
                      teacher.name || t("teacherInfo.unnamedTeacher");

                    const isPrincipal =
                      teacher.designation === PRINCIPAL_DESIGNATION;

                    return (
                      <tr
                        key={teacher.id}
                        className="transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                      >
                        {/* Number */}

                        <td className="px-4 py-3.5 align-middle text-sm tabular-nums text-slate-400">
                          {formatNumber((PAGE - 1) * PAGE_SIZE + index + 1)}
                        </td>

                        {/* Teacher */}

                        <td className="px-4 py-3.5 align-middle">
                          <div className="flex min-w-0 items-center gap-3">
                            {teacher.image?.[0] ? (
                              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                                <Image
                                  width={40}
                                  height={40}
                                  src={teacher.image[0]}
                                  alt={t("teacherInfo.teacherProfilePhoto")}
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
                              <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                                {displayName}
                              </p>

                              {teacher.designation && (
                                <p
                                  className={`mt-0.5 inline-flex items-center gap-1 text-xs font-medium ${
                                    isPrincipal
                                      ? "text-amber-700"
                                      : "text-slate-500 dark:text-slate-400"
                                  }`}
                                >
                                  {isPrincipal && (
                                    <Crown size={12} aria-hidden="true" />
                                  )}

                                  {isPrincipal
                                    ? t("teacherInfo.principal")
                                    : teacher.designation}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Contact */}

                        <td className="px-4 py-3.5 align-middle">
                          {teacher.contact ? (
                            <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                              <Phone
                                size={14}
                                className="shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                              <span className="break-words">
                                {teacher.contact}
                              </span>
                            </p>
                          ) : (
                            <p className="text-sm text-slate-400">—</p>
                          )}

                          {teacher.address && (
                            <p className="mt-1 flex items-start gap-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                              <MapPin
                                size={13}
                                className="mt-0.5 shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                              <span className="break-words">
                                {teacher.address}
                              </span>
                            </p>
                          )}
                        </td>

                        {/* Email */}

                        <td className="px-4 py-3.5 align-middle">
                          {teacher.email ? (
                            <p className="break-all text-sm text-slate-700 dark:text-slate-300">
                              {teacher.email}
                            </p>
                          ) : (
                            <p className="text-sm text-slate-400">—</p>
                          )}
                        </td>

                        {/* Actions */}

                        {!isPrinting && (
                          <td className="px-4 py-3.5 align-middle">
                            <div className="flex items-center justify-center gap-1">
                              <Link
                                href={`/instituteInfo/teacherInfo/edit/${teacher.id}`}
                                aria-label={t("teacherInfo.editTeacher")}
                                title={t("teacherInfo.edit")}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-600 transition-all hover:bg-sky-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9"
                              >
                                <Pencil size={15} aria-hidden="true" />
                              </Link>

                              <button
                                type="button"
                                aria-label={t("teacherInfo.delete")}
                                title={t("teacherInfo.delete")}
                                onClick={() => handleDelete(teacher.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition-all hover:bg-red-500 hover:text-white hover:shadow-md sm:h-9 sm:w-9"
                              >
                                <Trash2 size={15} aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                {searchTerm ? (
                  <Search size={22} aria-hidden="true" />
                ) : (
                  <Users size={22} aria-hidden="true" />
                )}
              </div>

              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                {t(
                  searchTerm
                    ? "teacherInfo.noMatchingTeachers"
                    : "teacherInfo.noTeachersYet",
                )}
              </h3>

              <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                {t(
                  searchTerm
                    ? "teacherInfo.tryDifferentTeacherSearch"
                    : "teacherInfo.addFirstTeacherDescription",
                )}
              </p>
            </div>
          )}
        </section>
      </div>

      <DeleteTeacherConfirmationModal
        deleteTeacherId={deleteTeacherId}
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
      />
    </div>
  );
};

export default TeacherInfoPage;