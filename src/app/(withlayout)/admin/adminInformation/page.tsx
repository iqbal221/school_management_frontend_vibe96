

// "use client";


// import { Loader } from "@/components/Loader";
// import DeleteAdminConfirmationModal from "@/components/Modal/DeleteAdminConfirmationModal";
// import PrintButton from "@/components/PrintButton";
// import { useUsersQuery } from "@/redux/api/userApi";
// import { IUser } from "@/types/common";
// import {
//   BriefcaseBusiness,
//   Mail,
//   MapPin,
//   Phone,
//   Search,
//   Trash2,
//   UserRound,
//   Users,
//   X,
// } from "lucide-react";
// import Image from "next/image";
// import React, { useMemo, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";

// interface Admin {
//   id: string;
//   name?: string;
//   email?: string;
//   contactNo?: string;
//   designation?: string;
//   userId?: string;
//   address?: string;
//   role?: string;
//   profileImage?: string[];
// }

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
//     }

//     .print-report {
//       width: 100% !important;
//       max-width: none !important;
//       margin: 0 !important;
//       padding: 0 !important;
//       border: none !important;
//       box-shadow: none !important;
//       border-radius: 0 !important;
//       overflow: visible !important;
//     }

//     .print-hidden {
//       display: none !important;
//     }

//     .print-table {
//       width: 100% !important;
//       table-layout: auto !important;
//     }

//     .print-table thead {
//       display: table-header-group !important;
//     }

//     .print-table tr {
//       break-inside: avoid !important;
//       page-break-inside: avoid !important;
//     }

//     .print-table th,
//     .print-table td {
//       font-size: 11px !important;
//       padding: 8px 10px !important;
//       vertical-align: middle !important;
//     }

//     .print-avatar {
//       width: 40px !important;
//       height: 40px !important;
//     }
//   }
// `;

// const Avatar = ({
//   src,
//   name,
//   size = "md",
// }: {
//   src?: string;
//   name?: string;
//   size?: "md" | "lg";
// }) => {
//   const dimension = size === "lg" ? "h-14 w-14" : "h-11 w-11";

//   if (src) {
//     return (
//       <Image
//         src={src}
//         width={56}
//         height={56}
//         loading="eager"
//         alt={name || "Administrator"}
//         className={`print-avatar ${dimension} shrink-0 rounded-xl object-cover ring-1 ring-slate-200`}
//       />
//     );
//   }

//   return (
//     <div
//       className={`print-avatar ${dimension} flex shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400`}
//     >
//       <UserRound size={20} />
//     </div>
//   );
// };

// const InfoRow = ({
//   icon,
//   children,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
// }) => (
//   <div className="flex items-start gap-2 text-sm text-slate-600">
//     <span className="mt-0.5 shrink-0 text-slate-400">{icon}</span>
//     <span className="min-w-0 break-words">{children}</span>
//   </div>
// );

// const AdminDetailsInformation = () => {
//   const [page] = useState<number>(1);
//   const [size] = useState<number>(100);
//   const [sortBy] = useState<string>("");
//   const [sortOrder] = useState<string>("");
//   const [searchTerm, setSearchTerm] = useState<string>("");

//   const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
//   const [deleteAdminId, setDeleteAdminId] = useState<string>("");

//   const componentRef = useRef<HTMLElement>(null);

//   const query: Record<string, any> = {
//     limit: size,
//     page,
//     sortBy,
//     sortOrder,
//   };

//   const { data, isLoading, isError } = useUsersQuery(query);

//   const users: IUser[] = data?.Users || [];

//   const adminData = useMemo(() => {
//     const admins = users.filter(
//       (item) => item?.role?.toLowerCase() === "admin",
//     );

//     const search = searchTerm.trim().toLowerCase();
//     if (!search) return admins;

//     return admins.filter((admin) =>
//       [admin.name, admin.email, admin.contactNo, admin.designation, admin.userId]
//         .some((value) => value?.toLowerCase().includes(search)),
//     );
//   }, [users, searchTerm]);

//   const handleDelete = (id: string) => {
//     setDeleteAdminId(id);
//     setShowDeleteModal(true);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: componentRef,
//     documentTitle: "Admin Information",
//     pageStyle: printStyle,
//     onPrintError: (errorLocation, error) => {
//       console.error("Print error:", errorLocation, error);
//     },
//   });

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
//             <Users className="text-rose-500" size={22} />
//           </div>
//           <h2 className="text-base font-semibold text-slate-900">
//             Unable to load administrators
//           </h2>
//           <p className="mt-1.5 text-sm text-slate-500">
//             Something went wrong while loading administrator information.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   const generatedOn = new Date().toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });

//   return (
//     <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl space-y-6">
//         {/* HEADER (screen only) */}
//         <div className="print-hidden flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
//               Administrators
//             </h1>
//             <p className="mt-0.5 text-sm text-slate-500">
//               {adminData.length} {adminData.length === 1 ? "account" : "accounts"} with admin access
//             </p>
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
//             <div className="relative">
//               <Search
//                 size={16}
//                 className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//               />
//               <input
//                 type="search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 placeholder="Search name, email, phone..."
//                 aria-label="Search administrators"
//                 className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 sm:w-72"
//               />
//               {searchTerm && (
//                 <button
//                   type="button"
//                   onClick={() => setSearchTerm("")}
//                   aria-label="Clear search"
//                   className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//                 >
//                   <X size={15} />
//                 </button>
//               )}
//             </div>

//             <PrintButton handlePrint={handlePrint} />
//           </div>
//         </div>

//         {/* PRINTABLE REPORT */}
//         <section
//           ref={componentRef}
//           className="print-report overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none"
//         >
//           {/* Print-only header */}
//           <div className="hidden items-end justify-between border-b border-slate-300 px-6 py-4 print:flex">
//             <div>
//               <h2 className="text-lg font-semibold text-slate-900">
//                 Administrator Information
//               </h2>
//               <p className="mt-0.5 text-xs text-slate-500">
//                 Generated on {generatedOn}
//               </p>
//             </div>
//             <p className="text-sm text-slate-500">
//               Total administrators:{" "}
//               <span className="font-semibold text-slate-900">
//                 {adminData.length}
//               </span>
//             </p>
//           </div>

//           {adminData.length > 0 ? (
//             <>
//               {/* DESKTOP TABLE (screen md+ and always in print) */}
//               <div className="hidden overflow-x-auto md:block print:block print:overflow-visible">
//                 <table className="print-table min-w-full divide-y divide-slate-200">
//                   <thead className="bg-slate-50">
//                     <tr>
//                       <th className="w-14 px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
//                         No.
//                       </th>
//                       <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Administrator
//                       </th>
//                       <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Contact
//                       </th>
//                       <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Address
//                       </th>
//                       <th className="print-hidden w-28 px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100 bg-white">
//                     {adminData.map((admin, index) => (
//                       <tr
//                         key={admin.id || index}
//                         className="transition hover:bg-slate-50/70 print:break-inside-avoid"
//                       >
//                         <td className="px-6 py-4 align-middle text-sm tabular-nums text-slate-400">
//                           {String(index + 1).padStart(2, "0")}
//                         </td>

//                         <td className="px-6 py-4 align-middle">
//                           <div className="flex items-center gap-3">
//                             <Avatar src={admin.profileImage?.[0]} name={admin.name} />
//                             <div className="min-w-0">
//                               <p className="font-medium text-slate-900">
//                                 {admin.name || "—"}
//                               </p>
//                               <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
//                                 <BriefcaseBusiness size={12} className="text-slate-400" />
//                                 {admin.designation || "Administrator"}
//                               </p>
//                               {admin.userId && (
//                                 <p className="mt-0.5 text-xs text-slate-400">
//                                   ID {admin.userId}
//                                 </p>
//                               )}
//                             </div>
//                           </div>
//                         </td>

//                         <td className="px-6 py-4 align-middle">
//                           <div className="space-y-1.5">
//                             {admin.email && (
//                               <InfoRow icon={<Mail size={14} />}>{admin.email}</InfoRow>
//                             )}
//                             {admin.contactNo && (
//                               <InfoRow icon={<Phone size={14} />}>{admin.contactNo}</InfoRow>
//                             )}
//                           </div>
//                         </td>

//                         <td className="px-6 py-4 align-middle">
//                           <div className="flex items-start gap-2 text-sm leading-5 text-slate-600">
//                             <MapPin size={14} className="mt-0.5 shrink-0 text-slate-400" />
//                             <span className="break-words">
//                               {admin.address || "Not provided"}
//                             </span>
//                           </div>
//                         </td>

//                         <td className="print-hidden px-6 py-4 text-right align-middle">
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(admin.id)}
//                             className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 hover:text-rose-700"
//                           >
//                             <Trash2 size={15} />
//                             Delete
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* MOBILE CARDS (screen only) */}
//               <ul className="divide-y divide-slate-100 md:hidden print:hidden">
//                 {adminData.map((admin, index) => (
//                   <li key={admin.id || index} className="p-5">
//                     <div className="flex items-start gap-3">
//                       <Avatar src={admin.profileImage?.[0]} name={admin.name} size="lg" />
//                       <div className="min-w-0 flex-1">
//                         <h3 className="truncate font-medium text-slate-900">
//                           {admin.name || "—"}
//                         </h3>
//                         <p className="mt-0.5 text-xs text-slate-500">
//                           {admin.designation || "Administrator"}
//                           {admin.userId && (
//                             <span className="text-slate-400"> · ID {admin.userId}</span>
//                           )}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="mt-4 space-y-2">
//                       {admin.email && (
//                         <InfoRow icon={<Mail size={14} />}>{admin.email}</InfoRow>
//                       )}
//                       {admin.contactNo && (
//                         <InfoRow icon={<Phone size={14} />}>{admin.contactNo}</InfoRow>
//                       )}
//                       {admin.address && (
//                         <InfoRow icon={<MapPin size={14} />}>{admin.address}</InfoRow>
//                       )}
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => handleDelete(admin.id)}
//                       className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-white py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
//                     >
//                       <Trash2 size={15} />
//                       Delete administrator
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             </>
//           ) : (
//             <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
//               <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
//                 <Users size={24} />
//               </div>
//               <h2 className="mt-4 text-base font-semibold text-slate-900">
//                 No administrators found
//               </h2>
//               <p className="mt-1 max-w-sm text-sm text-slate-500">
//                 {searchTerm
//                   ? "No administrator matches your search."
//                   : "There are no administrator accounts yet."}
//               </p>
//               {searchTerm && (
//                 <button
//                   type="button"
//                   onClick={() => setSearchTerm("")}
//                   className="print-hidden mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
//                 >
//                   Clear search
//                 </button>
//               )}
//             </div>
//           )}
//         </section>

//         <DeleteAdminConfirmationModal
//           deleteAdminId={deleteAdminId}
//           showDeleteModal={showDeleteModal}
//           setShowDeleteModal={setShowDeleteModal}
//         />
//       </div>
//     </main>
//   );
// };

// export default AdminDetailsInformation;

"use client";

import { Loader } from "@/components/Loader";
import DeleteAdminConfirmationModal from "@/components/Modal/DeleteAdminConfirmationModal";
import PrintButton from "@/components/PrintButton";
import { useUsersQuery } from "@/redux/api/userApi";
import { IUser } from "@/types/common";
import { useLocale } from "@/components/common/locale-provider";
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
  UserRound,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import React, { useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";

interface Admin {
  id: string;
  name?: string;
  email?: string;
  contactNo?: string;
  designation?: string;
  userId?: string;
  address?: string;
  role?: string;
  profileImage?: string[];
}

// Replaces {name} placeholders, e.g. fill("ID {id}", { id: 7 })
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

    .print-report {
      width: 100% !important;
      max-width: none !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
      box-shadow: none !important;
      border-radius: 0 !important;
      overflow: visible !important;
    }

    .print-hidden {
      display: none !important;
    }

    .print-table {
      width: 100% !important;
      table-layout: auto !important;
    }

    .print-table thead {
      display: table-header-group !important;
    }

    .print-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }

    .print-table th,
    .print-table td {
      font-size: 11px !important;
      padding: 8px 10px !important;
      vertical-align: middle !important;
    }

    .print-avatar {
      width: 40px !important;
      height: 40px !important;
    }
  }
`;

const Avatar = ({
  src,
  name,
  alt,
  size = "md",
}: {
  src?: string;
  name?: string;
  alt: string;
  size?: "md" | "lg";
}) => {
  const dimension = size === "lg" ? "h-14 w-14" : "h-11 w-11";

  if (src) {
    return (
      <Image
        src={src}
        width={56}
        height={56}
        loading="eager"
        alt={name || alt}
        className={`print-avatar ${dimension} shrink-0 rounded-xl object-cover ring-1 ring-slate-200`}
      />
    );
  }

  return (
    <div
      className={`print-avatar ${dimension} flex shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400`}
    >
      <UserRound size={20} aria-hidden="true" />
    </div>
  );
};

const InfoRow = ({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="flex items-start gap-2 text-sm text-slate-600">
    <span className="mt-0.5 shrink-0 text-slate-400">{icon}</span>
    <span className="min-w-0 break-words">{children}</span>
  </div>
);

const AdminDetailsInformation = () => {
  const { t, language, date } = useLocale();

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  const [page] = useState<number>(1);
  const [size] = useState<number>(100);
  const [sortBy] = useState<string>("");
  const [sortOrder] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [deleteAdminId, setDeleteAdminId] = useState<string>("");

  const componentRef = useRef<HTMLElement>(null);

  const query: Record<string, any> = {
    limit: size,
    page,
    sortBy,
    sortOrder,
  };

  const { data, isLoading, isError } = useUsersQuery(query);

  const users: IUser[] = data?.Users || [];

  const adminData = useMemo(() => {
    const admins = users.filter(
      (item) => item?.role?.toLowerCase() === "admin",
    );

    const search = searchTerm.trim().toLowerCase();
    if (!search) return admins;

    return admins.filter((admin) =>
      [admin.name, admin.email, admin.contactNo, admin.designation, admin.userId]
        .some((value) => value?.toLowerCase().includes(search)),
    );
  }, [users, searchTerm]);

  const countLabel = fill(
    t(adminData.length === 1 ? "admins.countSingle" : "admins.countPlural"),
    { count: formatNumber(adminData.length) },
  );

  const handleDelete = (id: string) => {
    setDeleteAdminId(id);
    setShowDeleteModal(true);
  };

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: t("admins.printTitle"),
    pageStyle: printStyle,
    onPrintError: (errorLocation, error) => {
      console.error("Print error:", errorLocation, error);
    },
  });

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
            <Users className="text-rose-500" size={22} aria-hidden="true" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            {t("admins.errorTitle")}
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            {t("admins.errorMessage")}
          </p>
        </div>
      </div>
    );
  }

  const generatedOn = date(new Date().toISOString().slice(0, 10));

  return (
    <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* HEADER (screen only) */}
        <div className="print-hidden flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {t("admins.title")}
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">{countLabel}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t("admins.searchPlaceholder")}
                aria-label={t("admins.searchLabel")}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 sm:w-72"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label={t("admins.clearSearch")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            <PrintButton handlePrint={handlePrint} />
          </div>
        </div>

        {/* PRINTABLE REPORT */}
        <section
          ref={componentRef}
          className="print-report overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none"
        >
          {/* Print-only header */}
          <div className="hidden items-end justify-between border-b border-slate-300 px-6 py-4 print:flex">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {t("admins.printTitle")}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {fill(t("admins.generatedOn"), { date: generatedOn })}
              </p>
            </div>
            <p className="text-sm text-slate-500">
              {t("admins.totalLabel")}{" "}
              <span className="font-semibold text-slate-900">
                {formatNumber(adminData.length)}
              </span>
            </p>
          </div>

          {adminData.length > 0 ? (
            <>
              {/* DESKTOP TABLE (screen md+ and always in print) */}
              <div className="hidden overflow-x-auto md:block print:block print:overflow-visible">
                <table className="print-table min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="w-14 px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("admins.colNo")}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("admins.colAdministrator")}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("admins.colContact")}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("admins.colAddress")}
                      </th>
                      <th className="print-hidden w-28 px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
                        {t("admins.colActions")}
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100 bg-white">
                    {adminData.map((admin, index) => (
                      <tr
                        key={admin.id || index}
                        className="transition hover:bg-slate-50/70 print:break-inside-avoid"
                      >
                        <td className="px-6 py-4 align-middle text-sm tabular-nums text-slate-400">
                          {formatNumber(index + 1).padStart(2, "0")}
                        </td>

                        <td className="px-6 py-4 align-middle">
                          <div className="flex items-center gap-3">
                            <Avatar
                              src={admin.profileImage?.[0]}
                              name={admin.name}
                              alt={t("admins.avatarAlt")}
                            />
                            <div className="min-w-0">
                              <p className="font-medium text-slate-900">
                                {admin.name || t("admins.noName")}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                                <BriefcaseBusiness
                                  size={12}
                                  className="text-slate-400"
                                  aria-hidden="true"
                                />
                                {admin.designation || t("admins.defaultDesignation")}
                              </p>
                              {admin.userId && (
                                <p className="mt-0.5 text-xs text-slate-400">
                                  {fill(t("admins.userIdLabel"), {
                                    id: admin.userId,
                                  })}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 align-middle">
                          <div className="space-y-1.5">
                            {admin.email && (
                              <InfoRow icon={<Mail size={14} aria-hidden="true" />}>
                                {admin.email}
                              </InfoRow>
                            )}
                            {admin.contactNo && (
                              <InfoRow icon={<Phone size={14} aria-hidden="true" />}>
                                {admin.contactNo}
                              </InfoRow>
                            )}
                          </div>
                        </td>

                        <td className="px-6 py-4 align-middle">
                          <div className="flex items-start gap-2 text-sm leading-5 text-slate-600">
                            <MapPin
                              size={14}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-slate-400"
                            />
                            <span className="break-words">
                              {admin.address || t("admins.noAddress")}
                            </span>
                          </div>
                        </td>

                        <td className="print-hidden px-6 py-4 text-right align-middle">
                          <button
                            type="button"
                            onClick={() => handleDelete(admin.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 hover:text-rose-700"
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            {t("admins.delete")}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARDS (screen only) */}
              <ul className="divide-y divide-slate-100 md:hidden print:hidden">
                {adminData.map((admin, index) => (
                  <li key={admin.id || index} className="p-5">
                    <div className="flex items-start gap-3">
                      <Avatar
                        src={admin.profileImage?.[0]}
                        name={admin.name}
                        alt={t("admins.avatarAlt")}
                        size="lg"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-medium text-slate-900">
                          {admin.name || t("admins.noName")}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {admin.designation || t("admins.defaultDesignation")}
                          {admin.userId && (
                            <span className="text-slate-400">
                              {" · "}
                              {fill(t("admins.userIdLabel"), { id: admin.userId })}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      {admin.email && (
                        <InfoRow icon={<Mail size={14} aria-hidden="true" />}>
                          {admin.email}
                        </InfoRow>
                      )}
                      {admin.contactNo && (
                        <InfoRow icon={<Phone size={14} aria-hidden="true" />}>
                          {admin.contactNo}
                        </InfoRow>
                      )}
                      {admin.address && (
                        <InfoRow icon={<MapPin size={14} aria-hidden="true" />}>
                          {admin.address}
                        </InfoRow>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(admin.id)}
                      aria-label={t("admins.deleteAdministrator")}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-white py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      {t("admins.deleteAdministrator")}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Users size={24} aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-slate-900">
                {t("admins.emptyTitle")}
              </h2>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                {searchTerm ? t("admins.emptySearch") : t("admins.emptyDefault")}
              </p>
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="print-hidden mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  {t("admins.clearSearch")}
                </button>
              )}
            </div>
          )}
        </section>

        <DeleteAdminConfirmationModal
          deleteAdminId={deleteAdminId}
          showDeleteModal={showDeleteModal}
          setShowDeleteModal={setShowDeleteModal}
        />
      </div>
    </main>
  );
};

export default AdminDetailsInformation;