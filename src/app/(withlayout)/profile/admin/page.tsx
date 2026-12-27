// "use client";


// import { Loader } from "@/components/Loader";
// import PrintButton from "@/components/PrintButton";
// import { useUsersQuery } from "@/redux/api/userApi";
// import { IUser } from "@/types/common";
// import {
//   BriefcaseBusiness,
//   CalendarDays,
//   Check,
//   Church,
//   CircleUserRound,
//   Copy,
//   Droplets,
//   IdCard,
//   Mail,
//   MapPin,
//   Pencil,
//   Phone,
//   PhoneCall,
//   ShieldCheck,
//   UserRound,
//   VenusAndMars,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import React, { useMemo, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import { toast } from "react-toastify";

// /* =========================================================
//    HELPERS
// ========================================================= */

// const hasValue = (value: unknown) =>
//   value !== null && value !== undefined && String(value).trim() !== "";

// const toTitle = (value?: string | null) =>
//   hasValue(value)
//     ? String(value)
//         .replace(/_/g, " ")
//         .replace(/\b\w/g, (c) => c.toUpperCase())
//     : "";

// // Date-only strings are parsed as local time so the day never shifts.
// const formatDate = (value?: string | null) => {
//   if (!hasValue(value)) return "";
//   const raw = String(value);
//   const isoDay = /^\d{4}-\d{2}-\d{2}/.test(raw) ? raw.slice(0, 10) : null;
//   const date = new Date(isoDay ? `${isoDay}T00:00:00` : raw);
//   if (Number.isNaN(date.getTime())) return raw;

//   return date.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const printStyle = `
//   @page {
//     size: A4 portrait;
//     margin: 14mm;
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

//     a {
//       color: inherit !important;
//       text-decoration: none !important;
//     }

//     .print-hide {
//       display: none !important;
//     }

//     .print-header {
//       display: flex !important;
//       align-items: flex-end !important;
//       justify-content: space-between !important;
//       padding-bottom: 10px !important;
//       margin-bottom: 18px !important;
//       border-bottom: 2px solid #0f172a !important;
//     }

//     .print-stack {
//       display: block !important;
//     }

//     .print-stack > * {
//       margin-bottom: 12px !important;
//     }

//     .print-hero,
//     .print-card {
//       border: 1px solid #cbd5e1 !important;
//       border-radius: 6px !important;
//       box-shadow: none !important;
//       padding: 14px 16px !important;
//     }

//     .print-photo {
//       width: 88px !important;
//       height: 88px !important;
//       border: 1px solid #cbd5e1 !important;
//       border-radius: 8px !important;
//     }

//     .print-name {
//       font-size: 20px !important;
//       color: #0f172a !important;
//     }

//     .print-sub {
//       font-size: 13px !important;
//       color: #334155 !important;
//     }

//     .print-chip {
//       background: transparent !important;
//       color: #0f172a !important;
//       border: 1px solid #94a3b8 !important;
//     }

//     .print-section-title {
//       font-size: 10px !important;
//       font-weight: 700 !important;
//       text-transform: uppercase !important;
//       letter-spacing: 0.08em !important;
//       color: #475569 !important;
//       border-bottom: 1px solid #cbd5e1 !important;
//       padding-bottom: 6px !important;
//       margin-bottom: 10px !important;
//     }

//     .print-grid {
//       display: grid !important;
//       grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
//       gap: 12px 24px !important;
//     }

//     .print-span-2 {
//       grid-column: span 2 / span 2 !important;
//     }

//     .print-label {
//       font-size: 10px !important;
//       text-transform: uppercase !important;
//       letter-spacing: 0.06em !important;
//       color: #475569 !important;
//     }

//     .print-value {
//       font-size: 12px !important;
//       color: #0f172a !important;
//     }

//     .print-no-break {
//       break-inside: avoid !important;
//       page-break-inside: avoid !important;
//     }
//   }
// `;

// /* =========================================================
//    SMALL COMPONENTS
// ========================================================= */

// const Ring = ({ percent }: { percent: number }) => {
//   const radius = 26;
//   const circumference = 2 * Math.PI * radius;
//   const offset = circumference - (percent / 100) * circumference;

//   return (
//     <div className="print-hide relative h-16 w-16 shrink-0">
//       <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
//         <circle
//           cx="32"
//           cy="32"
//           r={radius}
//           fill="none"
//           stroke="#e2e8f0"
//           strokeWidth="6"
//         />
//         <circle
//           cx="32"
//           cy="32"
//           r={radius}
//           fill="none"
//           stroke={percent === 100 ? "#059669" : "#2563eb"}
//           strokeWidth="6"
//           strokeLinecap="round"
//           strokeDasharray={circumference}
//           strokeDashoffset={offset}
//         />
//       </svg>
//       <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-slate-800">
//         {percent}%
//       </span>
//     </div>
//   );
// };

// const CopyButton = ({ value }: { value: string }) => {
//   const [copied, setCopied] = useState(false);

//   const handleCopy = async () => {
//     try {
//       await navigator.clipboard.writeText(value);
//       setCopied(true);
//       window.setTimeout(() => setCopied(false), 1500);
//     } catch {
//       toast.error("Could not copy to clipboard.");
//     }
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleCopy}
//       aria-label="Copy user ID"
//       className="print-hide inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
//     >
//       {copied ? (
//         <Check size={13} className="text-emerald-600" />
//       ) : (
//         <Copy size={13} />
//       )}
//     </button>
//   );
// };

// const QuickAction = ({
//   href,
//   label,
//   icon,
// }: {
//   href: string;
//   label: string;
//   icon: React.ReactNode;
// }) => (
//   <a
//     href={href}
//     aria-label={label}
//     title={label}
//     className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
//   >
//     {icon}
//   </a>
// );

// const InfoCard = ({
//   title,
//   icon,
//   className = "",
//   children,
// }: {
//   title: string;
//   icon: React.ReactNode;
//   className?: string;
//   children: React.ReactNode;
// }) => (
//   <section
//     className={`print-card print-no-break rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
//   >
//     <header className="print-section-title mb-5 flex items-center gap-2.5">
//       <span className="print-hide flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
//         {icon}
//       </span>
//       <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
//     </header>
//     <div className="print-grid grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
//       {children}
//     </div>
//   </section>
// );

// const InfoRow = ({
//   icon,
//   label,
//   value,
//   href,
//   span = "",
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value?: string | null;
//   href?: string;
//   span?: string;
// }) => {
//   const filled = hasValue(value);
//   const text = filled ? String(value) : "Not provided";

//   return (
//     <div className={`flex items-start gap-3 ${span}`}>
//       <span className="print-hide mt-0.5 shrink-0 text-slate-400">{icon}</span>
//       <div className="min-w-0">
//         <p className="print-label text-xs font-medium text-slate-500">
//           {label}
//         </p>
//         {filled && href ? (
//           <a
//             href={href}
//             className="print-value mt-0.5 block break-all text-sm font-medium text-slate-900 transition hover:text-blue-600"
//           >
//             {text}
//           </a>
//         ) : (
//           <p
//             className={`print-value mt-0.5 break-words text-sm font-medium ${
//               filled ? "text-slate-900" : "text-slate-400 italic"
//             }`}
//           >
//             {text}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// /* =========================================================
//    PAGE
// ========================================================= */

// const AdminProfilePage = () => {
//   const printRef = useRef<HTMLDivElement>(null);
//   const [selectedId, setSelectedId] = useState("");

//   const query: Record<string, any> = {
//     limit: 10,
//     page: 1,
//     sortBy: "",
//     sortOrder: "",
//   };

//   const { data, isLoading, isError } = useUsersQuery(query);

//   const admins = useMemo<IUser[]>(
//     () => data?.Users?.filter((u: IUser) => u?.role === "admin") ?? [],
//     [data],
//   );

//   const admin = admins.find((a) => a.id === selectedId) ?? admins[0];

//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: `${admin?.name || "Admin"} - Profile`,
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
//           <h2 className="text-base font-semibold text-slate-900">
//             Unable to load profile
//           </h2>
//           <p className="mt-1.5 text-sm text-slate-500">
//             Something went wrong while loading the administrator information.
//             Please try again later.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (!admin) {
//     return (
//       <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
//           <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
//             <CircleUserRound size={24} />
//           </div>
//           <h2 className="mt-4 text-base font-semibold text-slate-900">
//             No administrator found
//           </h2>
//           <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
//             Create an administrator account to view the profile.
//           </p>
//         </div>
//       </main>
//     );
//   }

//   // Completeness: every detail an admin profile should have.
//   const checks: [string, unknown][] = [
//     ["Full name", admin.name],
//     ["Designation", admin.designation],
//     ["User ID", admin.userId],
//     ["Email", admin.email],
//     ["Contact number", admin.contactNo],
//     ["Emergency contact", admin.emergencyContactNo],
//     ["Address", admin.address],
//     ["Date of birth", admin.dateOfBirth],
//     ["Gender", admin.gender],
//     ["Blood group", admin.bloodGroup],
//     ["Religion", admin.religious],
//     ["Profile photo", admin.profileImage?.[0]],
//   ];
//   const missing = checks.filter(([, v]) => !hasValue(v)).map(([l]) => l);
//   const recorded = checks.length - missing.length;
//   const percent = Math.round((recorded / checks.length) * 100);

//   const photo = admin.profileImage?.[0];
//   const generatedOn = new Date().toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });

//   return (
//     <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-5xl space-y-6">
//         {/* PAGE HEADER (screen only) */}
//         <header className="print-hide flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
//               Admin Profile
//             </h1>
//             <p className="mt-0.5 text-sm text-slate-500">
//               {admins.length > 1
//                 ? `${admins.length} administrator accounts`
//                 : "Account, contact and personal details"}
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <PrintButton handlePrint={handlePrint} />
//             <Link
//               href={`/profile/admin/edit/${admin.id}`}
//               className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
//             >
//               <Pencil size={16} />
//               Edit profile
//             </Link>
//           </div>
//         </header>

//         {/* ADMIN SWITCHER (only when there are several) */}
//         {admins.length > 1 && (
//           <div
//             role="tablist"
//             aria-label="Administrators"
//             className="print-hide flex flex-wrap gap-2"
//           >
//             {admins.map((a) => {
//               const active = a.id === admin.id;
//               return (
//                 <button
//                   key={a.id}
//                   type="button"
//                   role="tab"
//                   aria-selected={active}
//                   onClick={() => setSelectedId(a.id)}
//                   className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
//                     active
//                       ? "bg-slate-900 text-white shadow-sm"
//                       : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
//                   }`}
//                 >
//                   {a.name || "Administrator"}
//                 </button>
//               );
//             })}
//           </div>
//         )}

//         {/* PRINTABLE AREA */}
//         <div ref={printRef} className="space-y-6">
//           {/* Print-only header */}
//           <div className="print-header hidden">
//             <h1 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
//               Admin Profile
//             </h1>
//             <p style={{ fontSize: 11, color: "#475569" }}>
//               Generated {generatedOn}
//             </p>
//           </div>

//           {/* HERO */}
//           <section className="print-hero rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
//               <div className="print-photo flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200">
//                 {photo ? (
//                   <Image
//                     width={96}
//                     height={96}
//                     loading="eager"
//                     src={photo}
//                     alt={"Administrator"}
//                     className="h-auto w-full object-cover"
//                   />
//                 ) : (
//                   <UserRound size={36} className="text-slate-300" />
//                 )}
//               </div>

//               <div className="min-w-0 flex-1">
//                 <h2 className="print-name break-words text-xl font-semibold tracking-tight text-slate-900">
//                   {admin.name || "Administrator"}
//                 </h2>

//                 <p className="print-sub mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
//                   <BriefcaseBusiness size={14} className="print-hide" />
//                   {admin.designation || "Administrator"}
//                 </p>

//                 <div className="mt-3 flex flex-wrap items-center gap-2">
//                   <span className="print-chip inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
//                     <ShieldCheck size={13} className="print-hide" />
//                     {toTitle(admin.role) || "Admin"}
//                   </span>

//                   {hasValue(admin.userId) && (
//                     <span className="print-chip inline-flex items-center gap-1.5 rounded-full bg-slate-100 py-1 pl-2.5 pr-1 font-mono text-xs text-slate-600 ring-1 ring-inset ring-slate-200">
//                       <IdCard size={13} className="print-hide" />
//                       {admin.userId}
//                       <CopyButton value={String(admin.userId)} />
//                     </span>
//                   )}
//                 </div>
//               </div>

//               {/* QUICK ACTIONS (screen only) */}
//               <div className="print-hide flex gap-2">
//                 {hasValue(admin.email) && (
//                   <QuickAction
//                     href={`mailto:${admin.email}`}
//                     label="Send email"
//                     icon={<Mail size={17} />}
//                   />
//                 )}
//                 {hasValue(admin.contactNo) && (
//                   <QuickAction
//                     href={`tel:${String(admin.contactNo).replace(/[^\d+]/g, "")}`}
//                     label="Call"
//                     icon={<Phone size={17} />}
//                   />
//                 )}
//               </div>
//             </div>

//             {/* COMPLETENESS (screen only) */}
//             <div className="print-hide mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
//               <div className="flex items-center gap-4">
//                 <Ring percent={percent} />
//                 <div>
//                   <p className="text-sm font-semibold text-slate-900">
//                     {percent === 100 ? "Profile complete" : "Profile completeness"}
//                   </p>
//                   <p className="text-xs text-slate-500">
//                     {recorded} of {checks.length} details recorded
//                   </p>
//                 </div>
//               </div>

//               {missing.length > 0 && (
//                 <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
//                   <span className="mr-1 text-xs font-medium text-slate-500">
//                     Missing:
//                   </span>
//                   {missing.map((item) => (
//                     <span
//                       key={item}
//                       className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200"
//                     >
//                       {item}
//                     </span>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </section>

//           {/* DETAIL CARDS */}
//           <div className="print-stack grid gap-5 md:grid-cols-2">
//             <InfoCard title="Contact" icon={<Phone size={16} />}>
//               <InfoRow
//                 icon={<Mail size={16} />}
//                 label="Email"
//                 value={admin.email}
//                 href={hasValue(admin.email) ? `mailto:${admin.email}` : undefined}
//               />
//               <InfoRow
//                 icon={<Phone size={16} />}
//                 label="Contact number"
//                 value={admin.contactNo}
//                 href={
//                   hasValue(admin.contactNo)
//                     ? `tel:${String(admin.contactNo).replace(/[^\d+]/g, "")}`
//                     : undefined
//                 }
//               />
//               <InfoRow
//                 icon={<PhoneCall size={16} />}
//                 label="Emergency contact"
//                 value={admin.emergencyContactNo}
//                 href={
//                   hasValue(admin.emergencyContactNo)
//                     ? `tel:${String(admin.emergencyContactNo).replace(/[^\d+]/g, "")}`
//                     : undefined
//                 }
//               />
//             </InfoCard>

//             <InfoCard title="Personal" icon={<UserRound size={16} />}>
//               <InfoRow
//                 icon={<CalendarDays size={16} />}
//                 label="Date of birth"
//                 value={formatDate(admin.dateOfBirth)}
//               />
//               <InfoRow
//                 icon={<VenusAndMars size={16} />}
//                 label="Gender"
//                 value={toTitle(admin.gender)}
//               />
//               <InfoRow
//                 icon={<Droplets size={16} />}
//                 label="Blood group"
//                 value={admin.bloodGroup}
//               />
//               <InfoRow
//                 icon={<Church size={16} />}
//                 label="Religion"
//                 value={toTitle(admin.religious)}
//               />
//             </InfoCard>

//             <InfoCard
//               title="Address"
//               icon={<MapPin size={16} />}
//               className="md:col-span-2"
//             >
//               <InfoRow
//                 icon={<MapPin size={16} />}
//                 label="Residential address"
//                 value={admin.address}
//                 span="sm:col-span-2 print-span-2"
//               />
//             </InfoCard>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default AdminProfilePage;


"use client";

import { Loader } from "@/components/Loader";
import PrintButton from "@/components/PrintButton";
import { useLocale } from "@/components/common/locale-provider";
import { useUsersQuery } from "@/redux/api/userApi";
import { IUser } from "@/types/common";
import {
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Church,
  CircleUserRound,
  Copy,
  Droplets,
  IdCard,
  Mail,
  MapPin,
  Pencil,
  Phone,
  PhoneCall,
  ShieldCheck,
  UserRound,
  VenusAndMars,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";

/* =========================================================
   HELPERS
========================================================= */

const hasValue = (value: unknown) =>
  value !== null && value !== undefined && String(value).trim() !== "";

const toTitle = (value?: string | null) =>
  hasValue(value)
    ? String(value)
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : "";

const translateEnum = (
  value: string | null | undefined,
  t: (key: string) => string,
) => {
  if (!hasValue(value)) return "";

  const normalized = String(value).toLowerCase().trim();

  const translations: Record<string, string> = {
    male: "profile.male",
    female: "profile.female",
    islam: "profile.islam",
    hindu: "profile.hindu",
    buddhist: "profile.buddhist",
    buddist: "profile.buddhist",
    admin: "profile.adminRole",
    super_admin: "profile.superAdminRole",
  };

  const key = translations[normalized];

  return key ? t(key) : toTitle(value);
};

// Date-only strings are parsed as local time so the day never shifts.
const formatDate = (
  value?: string | null,
  locale = "en-GB",
) => {
  if (!hasValue(value)) return "";

  const raw = String(value);
  const isoDay = /^\d{4}-\d{2}-\d{2}/.test(raw)
    ? raw.slice(0, 10)
    : null;

  const date = new Date(isoDay ? `${isoDay}T00:00:00` : raw);

  if (Number.isNaN(date.getTime())) return raw;

  return date.toLocaleDateString(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const printStyle = `
  @page {
    size: A4 portrait;
    margin: 14mm;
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
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
    }

    a {
      color: inherit !important;
      text-decoration: none !important;
    }

    .print-hide {
      display: none !important;
    }

    .print-header {
      display: flex !important;
      align-items: flex-end !important;
      justify-content: space-between !important;
      padding-bottom: 10px !important;
      margin-bottom: 18px !important;
      border-bottom: 2px solid #0f172a !important;
    }

    .print-stack {
      display: block !important;
    }

    .print-stack > * {
      margin-bottom: 12px !important;
    }

    .print-hero,
    .print-card {
      border: 1px solid #cbd5e1 !important;
      border-radius: 6px !important;
      box-shadow: none !important;
      padding: 14px 16px !important;
    }

    .print-photo {
      width: 88px !important;
      height: 88px !important;
      border: 1px solid #cbd5e1 !important;
      border-radius: 8px !important;
    }

    .print-name {
      font-size: 20px !important;
      color: #0f172a !important;
    }

    .print-sub {
      font-size: 13px !important;
      color: #334155 !important;
    }

    .print-chip {
      background: transparent !important;
      color: #0f172a !important;
      border: 1px solid #94a3b8 !important;
    }

    .print-section-title {
      font-size: 10px !important;
      font-weight: 700 !important;
      text-transform: uppercase !important;
      letter-spacing: 0.08em !important;
      color: #475569 !important;
      border-bottom: 1px solid #cbd5e1 !important;
      padding-bottom: 6px !important;
      margin-bottom: 10px !important;
    }

    .print-grid {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 12px 24px !important;
    }

    .print-span-2 {
      grid-column: span 2 / span 2 !important;
    }

    .print-label {
      font-size: 10px !important;
      text-transform: uppercase !important;
      letter-spacing: 0.06em !important;
      color: #475569 !important;
    }

    .print-value {
      font-size: 12px !important;
      color: #0f172a !important;
    }

    .print-no-break {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
  }
`;

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const Ring = ({ percent }: { percent: number }) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="print-hide relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="6"
        />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke={percent === 100 ? "#059669" : "#2563eb"}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-slate-800">
        {percent}%
      </span>
    </div>
  );
};

const CopyButton = ({
  value,
  copyLabel,
  copyFailedMessage,
}: {
  value: string;
  copyLabel: string;
  copyFailedMessage: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error(copyFailedMessage);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copyLabel}
      title={copyLabel}
      className="print-hide inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
    >
      {copied ? (
        <Check size={13} className="text-emerald-600" />
      ) : (
        <Copy size={13} />
      )}
    </button>
  );
};

const QuickAction = ({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) => (
  <a
    href={href}
    aria-label={label}
    title={label}
    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
  >
    {icon}
  </a>
);

const InfoCard = ({
  title,
  icon,
  className = "",
  children,
}: {
  title: string;
  icon: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) => (
  <section
    className={`print-card print-no-break rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
  >
    <header className="print-section-title mb-5 flex items-center gap-2.5">
      <span className="print-hide flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
        {icon}
      </span>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
    </header>

    <div className="print-grid grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
      {children}
    </div>
  </section>
);

const InfoRow = ({
  icon,
  label,
  value,
  href,
  span = "",
  notProvidedLabel,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | null;
  href?: string;
  span?: string;
  notProvidedLabel: string;
}) => {
  const filled = hasValue(value);
  const text = filled ? String(value) : notProvidedLabel;

  return (
    <div className={`flex items-start gap-3 ${span}`}>
      <span className="print-hide mt-0.5 shrink-0 text-slate-400">
        {icon}
      </span>

      <div className="min-w-0">
        <p className="print-label text-xs font-medium text-slate-500">
          {label}
        </p>

        {filled && href ? (
          <a
            href={href}
            className="print-value mt-0.5 block break-all text-sm font-medium text-slate-900 transition hover:text-blue-600"
          >
            {text}
          </a>
        ) : (
          <p
            className={`print-value mt-0.5 break-words text-sm font-medium ${
              filled ? "text-slate-900" : "text-slate-400 italic"
            }`}
          >
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   PAGE
========================================================= */

const AdminProfilePage = () => {
  const { t, language } = useLocale();

  const printRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState("");

  const query: Record<string, any> = {
    limit: 10,
    page: 1,
    sortBy: "",
    sortOrder: "",
  };

  const { data, isLoading, isError } = useUsersQuery(query);

  const admins = useMemo<IUser[]>(
    () => data?.Users?.filter((u: IUser) => u?.role === "admin") ?? [],
    [data],
  );

  const admin = admins.find((a) => a.id === selectedId) ?? admins[0];

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${admin?.name || t("profile.administrator")} - ${t("profile.profile")}`,
    pageStyle: printStyle,
    onPrintError: (errorLocation, error) => {
      console.error("Print error:", errorLocation, error);
    },
  });

  const locale = language === "en" ? "en-GB" : language;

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
          <h2 className="text-base font-semibold text-slate-900">
            {t("profile.unableToLoadProfile")}
          </h2>

          <p className="mt-1.5 text-sm text-slate-500">
            {t("profile.adminLoadError")}
          </p>
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <CircleUserRound size={24} />
          </div>

          <h2 className="mt-4 text-base font-semibold text-slate-900">
            {t("profile.noAdministratorFound")}
          </h2>

          <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
            {t("profile.createAdministratorToView")}
          </p>
        </div>
      </main>
    );
  }

  // Completeness: every detail an admin profile should have.
  const checks: [string, unknown][] = [
    [t("profile.fullName"), admin.name],
    [t("profile.designation"), admin.designation],
    [t("profile.userId"), admin.userId],
    [t("profile.email"), admin.email],
    [t("profile.contactNumber"), admin.contactNo],
    [t("profile.emergencyContact"), admin.emergencyContactNo],
    [t("profile.address"), admin.address],
    [t("profile.dateOfBirth"), admin.dateOfBirth],
    [t("profile.gender"), admin.gender],
    [t("profile.bloodGroup"), admin.bloodGroup],
    [t("profile.religion"), admin.religious],
    [t("profile.profilePhoto"), admin.profileImage?.[0]],
  ];

  const missing = checks
    .filter(([, value]) => !hasValue(value))
    .map(([label]) => label);

  const recorded = checks.length - missing.length;
  const percent = Math.round((recorded / checks.length) * 100);

  const photo = admin.profileImage?.[0];

  const generatedOn = new Date().toLocaleDateString(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const notProvidedLabel = t("profile.notProvided");
  const copyLabel = t("profile.copyUserId");
  const copyFailedMessage = t("profile.copyFailed");

  return (
    <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* PAGE HEADER (screen only) */}
        <header className="print-hide flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {t("profile.adminProfile")}
            </h1>

            <p className="mt-0.5 text-sm text-slate-500">
              {admins.length > 1
                ? `${admins.length} ${t("profile.administratorAccounts")}`
                : t("profile.accountContactPersonalDetails")}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <PrintButton handlePrint={handlePrint} />

            <Link
              href={`/profile/admin/edit/${admin.id}`}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Pencil size={16} />
              {t("profile.editProfile")}
            </Link>
          </div>
        </header>

        {/* ADMIN SWITCHER (only when there are several) */}
        {admins.length > 1 && (
          <div
            role="tablist"
            aria-label={t("profile.administrators")}
            className="print-hide flex flex-wrap gap-2"
          >
            {admins.map((a) => {
              const active = a.id === admin.id;

              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(a.id)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {a.name || t("profile.administrator")}
                </button>
              );
            })}
          </div>
        )}

        {/* PRINTABLE AREA */}
        <div ref={printRef} className="space-y-6">
          {/* Print-only header */}
          <div className="print-header hidden">
            <h1 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
              {t("profile.adminProfile")}
            </h1>

            <p style={{ fontSize: 11, color: "#475569" }}>
              {t("profile.generated")} {generatedOn}
            </p>
          </div>

          {/* HERO */}
          <section className="print-hero rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="print-photo flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200">
                {photo ? (
                  <Image
                    width={96}
                    height={96}
                    loading="eager"
                    src={photo}
                    alt={t("profile.administrator")}
                    className="h-auto w-full object-cover"
                  />
                ) : (
                  <UserRound size={36} className="text-slate-300" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="print-name break-words text-xl font-semibold tracking-tight text-slate-900">
                  {admin.name || t("profile.administrator")}
                </h2>

                <p className="print-sub mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
                  <BriefcaseBusiness size={14} className="print-hide" />
                  {admin.designation || t("profile.administrator")}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="print-chip inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                    <ShieldCheck size={13} className="print-hide" />
                    {translateEnum(admin.role, t) || t("profile.adminRole")}
                  </span>

                  {hasValue(admin.userId) && (
                    <span className="print-chip inline-flex items-center gap-1.5 rounded-full bg-slate-100 py-1 pl-2.5 pr-1 font-mono text-xs text-slate-600 ring-1 ring-inset ring-slate-200">
                      <IdCard size={13} className="print-hide" />
                      {admin.userId}

                      <CopyButton
                        value={String(admin.userId)}
                        copyLabel={copyLabel}
                        copyFailedMessage={copyFailedMessage}
                      />
                    </span>
                  )}
                </div>
              </div>

              {/* QUICK ACTIONS (screen only) */}
              <div className="print-hide flex gap-2">
                {hasValue(admin.email) && (
                  <QuickAction
                    href={`mailto:${admin.email}`}
                    label={t("profile.sendEmail")}
                    icon={<Mail size={17} />}
                  />
                )}

                {hasValue(admin.contactNo) && (
                  <QuickAction
                    href={`tel:${String(admin.contactNo).replace(/[^\d+]/g, "")}`}
                    label={t("profile.call")}
                    icon={<Phone size={17} />}
                  />
                )}
              </div>
            </div>

            {/* COMPLETENESS (screen only) */}
            <div className="print-hide mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <Ring percent={percent} />

                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {percent === 100
                      ? t("profile.profileComplete")
                      : t("profile.completeness")}
                  </p>

                  <p className="text-xs text-slate-500">
                    {recorded} {t("profile.of")} {checks.length}{" "}
                    {t("profile.detailsRecorded")}
                  </p>
                </div>
              </div>

              {missing.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
                  <span className="mr-1 text-xs font-medium text-slate-500">
                    {t("profile.missing")}:
                  </span>

                  {missing.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* DETAIL CARDS */}
          <div className="print-stack grid gap-5 md:grid-cols-2">
            <InfoCard
              title={t("profile.contactSection")}
              icon={<Phone size={16} />}
            >
              <InfoRow
                icon={<Mail size={16} />}
                label={t("profile.email")}
                value={admin.email}
                href={hasValue(admin.email) ? `mailto:${admin.email}` : undefined}
                notProvidedLabel={notProvidedLabel}
              />

              <InfoRow
                icon={<Phone size={16} />}
                label={t("profile.contactNumber")}
                value={admin.contactNo}
                href={
                  hasValue(admin.contactNo)
                    ? `tel:${String(admin.contactNo).replace(/[^\d+]/g, "")}`
                    : undefined
                }
                notProvidedLabel={notProvidedLabel}
              />

              <InfoRow
                icon={<PhoneCall size={16} />}
                label={t("profile.emergencyContact")}
                value={admin.emergencyContactNo}
                href={
                  hasValue(admin.emergencyContactNo)
                    ? `tel:${String(admin.emergencyContactNo).replace(/[^\d+]/g, "")}`
                    : undefined
                }
                notProvidedLabel={notProvidedLabel}
              />
            </InfoCard>

            <InfoCard
              title={t("profile.personalSection")}
              icon={<UserRound size={16} />}
            >
              <InfoRow
                icon={<CalendarDays size={16} />}
                label={t("profile.dateOfBirth")}
                value={formatDate(admin.dateOfBirth, locale)}
                notProvidedLabel={notProvidedLabel}
              />

              <InfoRow
                icon={<VenusAndMars size={16} />}
                label={t("profile.gender")}
                value={translateEnum(admin.gender, t)}
                notProvidedLabel={notProvidedLabel}
              />

              <InfoRow
                icon={<Droplets size={16} />}
                label={t("profile.bloodGroup")}
                value={admin.bloodGroup}
                notProvidedLabel={notProvidedLabel}
              />

              <InfoRow
                icon={<Church size={16} />}
                label={t("profile.religion")}
                value={translateEnum(admin.religious, t)}
                notProvidedLabel={notProvidedLabel}
              />
            </InfoCard>

            <InfoCard
              title={t("profile.address")}
              icon={<MapPin size={16} />}
              className="md:col-span-2"
            >
              <InfoRow
                icon={<MapPin size={16} />}
                label={t("profile.residentialAddress")}
                value={admin.address}
                span="sm:col-span-2 print-span-2"
                notProvidedLabel={notProvidedLabel}
              />
            </InfoCard>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AdminProfilePage;
