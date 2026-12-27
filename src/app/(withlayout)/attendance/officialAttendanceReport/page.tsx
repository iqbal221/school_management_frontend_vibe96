// "use client";

// import {
//   useMemo,
//   useRef,
//   useState,
//   type ChangeEvent,
//   type ElementType,
// } from "react";
// import { CheckCircle2, ClipboardList, Printer, XCircle } from "lucide-react";
// import { useReactToPrint } from "react-to-print";
// import { useOfficialsQuery } from "@/redux/api/officialApi";
// import { useGetOfficialAttendanceQuery } from "@/redux/api/attendance/officialAttendanceApi";

// // --------------------------------------------------
// // Constants
// // --------------------------------------------------

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const CONTROL_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// const METHOD_LABELS: Record<string, string> = {
//   WEB: "Web",
//   MANUAL: "Manual",
//   FACE: "Face recognition",
//   BIOMETRIC: "Biometric",
//   MOBILE: "Mobile",
// };

// // Controls the paper itself. Applied only when printing.
// const PRINT_PAGE_STYLE = `
//   @page {
//     size: A4 portrait;
//     margin: 14mm 14mm 16mm 14mm;
//   }

//   @media print {
//     html, body {
//       background: #ffffff !important;
//       color: #0f172a !important;
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }

//     table {
//       width: 100% !important;
//       min-width: 0 !important;
//       table-layout: fixed !important;
//       border-collapse: collapse !important;
//     }

//     thead {
//       display: table-header-group;
//     }

//     tr {
//       break-inside: avoid;
//       page-break-inside: avoid;
//     }

//     th,
//     td {
//       padding: 7px 8px !important;
//       font-size: 11px !important;
//       border-bottom: 1px solid #cbd5e1 !important;
//       overflow-wrap: anywhere;
//     }

//     th {
//       background: #f1f5f9 !important;
//       font-weight: 700 !important;
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
// `;

// // --------------------------------------------------
// // Helpers
// // --------------------------------------------------

// const pad = (value: number) => String(value).padStart(2, "0");

// const toIsoDate = (date: Date) =>
//   `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// // Returns the first candidate that is an array, otherwise an empty array.
// const firstArray = (...candidates: unknown[]): any[] =>
//   (candidates.find((candidate) => Array.isArray(candidate)) as
//     | any[]
//     | undefined) ?? [];

// const extractOfficials = (response: any): any[] =>
//   firstArray(
//     response,
//     response?.officials,
//     response?.Data?.officials,
//     response?.data?.officials,
//     response?.data,
//   );

// const extractAttendance = (response: any): any[] =>
//   firstArray(
//     response,
//     response?.data,
//     response?.attendences,
//     response?.attendance,
//     response?.data?.attendences,
//     response?.data?.attendance,
//   );

// const getOfficialName = (item: any) =>
//   item?.name?.trim() ||
//   item?.officialName?.trim() ||
//   `${item?.firstName ?? ""} ${item?.lastName ?? ""}`.trim() ||
//   "Unknown official";

// const getOfficialDesignation = (item: any) =>
//   String(item?.designation?.name ?? item?.designation ?? item?.position ?? "");

// const getOfficialId = (item: any) =>
//   String(item?.id ?? item?.officialId ?? "");

// const getOfficialImage = (item: any): string => {
//   const image =
//     item?.profileImage ??
//     item?.profilePhoto ??
//     item?.profilePicture ??
//     item?.photo ??
//     item?.image ??
//     item?.avatar ??
//     item?.imageUrl ??
//     item?.picture;

//   if (typeof image === "string") return image;

//   if (image && typeof image === "object") {
//     return image.url ?? image.secure_url ?? image.imageUrl ?? image.path ?? "";
//   }

//   return "";
// };

// const normalizeStatus = (status: unknown) =>
//   String(status ?? "").trim().toUpperCase();

// // Date only, read without timezone shifting.
// const formatDate = (value?: string) => {
//   if (!value) return "–";

//   const datePart = String(value).slice(0, 10);
//   const parsed = new Date(`${datePart}T00:00:00`);

//   if (Number.isNaN(parsed.getTime())) return datePart;

//   return parsed.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const formatTime = (value?: string) => {
//   if (!value) return "–";

//   const parsed = new Date(value);
//   if (Number.isNaN(parsed.getTime())) return String(value);

//   return parsed.toLocaleTimeString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// };

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// type SelectOption = { value: string; label: string };

// type SelectFieldProps = {
//   id: string;
//   label: string;
//   value: string;
//   onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
//   options: SelectOption[];
//   placeholder: string;
//   disabled?: boolean;
// };

// const SelectField = ({
//   id,
//   label,
//   value,
//   onChange,
//   options,
//   placeholder,
//   disabled = false,
// }: SelectFieldProps) => (
//   <div className="min-w-0">
//     <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//     </label>

//     <div className="relative">
//       <select
//         id={id}
//         value={value}
//         onChange={onChange}
//         disabled={disabled}
//         className={`${CONTROL_CLASS} appearance-none pr-9`}
//       >
//         <option value="">{placeholder}</option>
//         {options.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>

//       <svg
//         aria-hidden="true"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth={2}
//         className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
//       >
//         <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
//       </svg>
//     </div>
//   </div>
// );

// type DateFieldProps = {
//   id: string;
//   label: string;
//   value: string;
//   min?: string;
//   max?: string;
//   onChange: (e: ChangeEvent<HTMLInputElement>) => void;
// };

// const DateField = ({ id, label, value, min, max, onChange }: DateFieldProps) => (
//   <div className="min-w-0">
//     <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//     </label>
//     <input
//       id={id}
//       type="date"
//       value={value}
//       min={min}
//       max={max}
//       onChange={onChange}
//       className={CONTROL_CLASS}
//     />
//   </div>
// );

// // Shows the photo when it loads, otherwise the first letter of the name.
// // Keyed by official in the parent, so a failed image does not carry over.
// const Avatar = ({ src, name }: { src: string; name: string }) => {
//   const [failed, setFailed] = useState(false);

//   if (src && !failed) {
//     return (
//       <img
//         src={src}
//         alt={name}
//         onError={() => setFailed(true)}
//         className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
//       />
//     );
//   }

//   return (
//     <div
//       aria-hidden="true"
//       className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
//     >
//       {name.charAt(0).toUpperCase() || "?"}
//     </div>
//   );
// };

// const OfficialInfoCard = ({
//   name,
//   designation,
//   image,
//   hasOfficial,
//   officialId,
// }: {
//   name: string;
//   designation: string;
//   image: string;
//   hasOfficial: boolean;
//   officialId: string;
// }) => (
//   <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//     {hasOfficial ? (
//       <Avatar key={officialId} src={image} name={name} />
//     ) : (
//       <div
//         aria-hidden="true"
//         className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
//       >
//         ?
//       </div>
//     )}

//     <div className="min-w-0">
     

//       {hasOfficial ? (
//         <>
//           <h2 className="mt-1 truncate text-base font-semibold text-slate-900">
//             {name}
//           </h2>
//           <p className="mt-0.5 text-sm text-slate-500">
//             {designation || "No designation"}
//           </p>
//         </>
//       ) : (
//         <p className="mt-1 text-sm text-slate-400">No official selected</p>
//       )}
//     </div>
//   </div>
// );

// type StatCardProps = {
//   label: string;
//   value: number;
//   icon: ElementType;
//   iconClass: string;
// };

// const StatCard = ({ label, value, icon: Icon, iconClass }: StatCardProps) => (
//   <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//     <div>
//       <p className="text-sm font-medium text-slate-500">{label}</p>
//       <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
//         {value}
//       </p>
//     </div>

//     <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>
//       <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
//     </div>
//   </div>
// );

// // On paper the badge is plain coloured text, not a filled pill.
// const StatusBadge = ({ status }: { status?: string }) => {
//   const normalized = normalizeStatus(status);

//   if (normalized === "PRESENT" || normalized === "ABSENT") {
//     const isPresent = normalized === "PRESENT";

//     return (
//       <span
//         className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset print:bg-transparent print:px-0 print:py-0 print:font-semibold print:ring-0 ${
//           isPresent
//             ? "bg-emerald-50 text-emerald-700 ring-emerald-200 print:text-emerald-800"
//             : "bg-rose-50 text-rose-700 ring-rose-200 print:text-rose-800"
//         }`}
//       >
//         {isPresent ? "Present" : "Absent"}
//       </span>
//     );
//   }

//   return <span className="text-slate-400">{normalized || "–"}</span>;
// };

// const PrintField = ({ label, value }: { label: string; value: string }) => (
//   <div>
//     <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
//       {label}
//     </dt>
//     <dd className="mt-0.5 font-semibold text-slate-900">{value}</dd>
//   </div>
// );

// const EmptyRow = ({ message }: { message: string }) => (
//   <tr>
//     <td colSpan={7} className="px-6 py-14 text-center">
//       <div className="flex flex-col items-center gap-2 text-sm text-slate-500">
//         <ClipboardList size={24} className="text-slate-300" aria-hidden="true" />
//         <span>{message}</span>
//       </div>
//     </td>
//   </tr>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// export default function IndividualOfficialReportPage() {
//   const printRef = useRef<HTMLDivElement>(null);

//   const today = useMemo(() => toIsoDate(new Date()), []);
//   const firstDayOfMonth = useMemo(() => {
//     const now = new Date();
//     return toIsoDate(new Date(now.getFullYear(), now.getMonth(), 1));
//   }, []);

//   const [selectedOfficial, setSelectedOfficial] = useState("");
//   const [selectedDesignation, setSelectedDesignation] = useState("");
//   const [startDate, setStartDate] = useState(firstDayOfMonth);
//   const [endDate, setEndDate] = useState(today);
//   const [printedAt, setPrintedAt] = useState("");

//   // --------------------------------------------------
//   // Officials
//   // --------------------------------------------------

//   const { data: officialsResponse, isLoading: officialsLoading } =
//     useOfficialsQuery({});

//   const officials: any[] = useMemo(
//     () => extractOfficials(officialsResponse),
//     [officialsResponse],
//   );

//   const designationOptions = useMemo<SelectOption[]>(
//     () =>
//       Array.from(new Set(officials.map(getOfficialDesignation).filter(Boolean)))
//         .sort((a, b) => a.localeCompare(b))
//         .map((d) => ({ value: d, label: d })),
//     [officials],
//   );

//   const officialOptions = useMemo<SelectOption[]>(
//     () =>
//       officials
//         .filter((o) => !selectedDesignation || getOfficialDesignation(o) === selectedDesignation)
//         .map((o) => ({ value: getOfficialId(o), label: getOfficialName(o) }))
//         .sort((a, b) => a.label.localeCompare(b.label)),
//     [officials, selectedDesignation],
//   );

//   const official = useMemo(
//     () => officials.find((o) => getOfficialId(o) === selectedOfficial),
//     [officials, selectedOfficial],
//   );

//   // --------------------------------------------------
//   // Filter synchronisation
//   // Picking an official sets the designation, and picking a designation
//   // selects the first matching official.
//   // --------------------------------------------------

//   const handleOfficialChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const id = e.target.value;
//     const match = officials.find((o) => getOfficialId(o) === id);

//     setSelectedOfficial(id);
//     setSelectedDesignation(match ? getOfficialDesignation(match) : "");
//   };

//   const handleDesignationChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const designation = e.target.value;
//     const match = designation
//       ? officials.find((o) => getOfficialDesignation(o) === designation)
//       : undefined;

//     setSelectedDesignation(designation);
//     setSelectedOfficial(match ? getOfficialId(match) : "");
//   };

//   const handleReset = () => {
//     setSelectedOfficial("");
//     setSelectedDesignation("");
//     setStartDate(firstDayOfMonth);
//     setEndDate(today);
//   };

//   // --------------------------------------------------
//   // Attendance
//   // --------------------------------------------------

//   const isValidRange = Boolean(startDate && endDate) && startDate <= endDate;

//   const {
//     data: attendanceResponse,
//     isLoading: attendanceLoading,
//     isFetching,
//     isError,
//   } = useGetOfficialAttendanceQuery(
//     { officialId: selectedOfficial, startDate, endDate },
//     { skip: !selectedOfficial || !isValidRange },
//   );

//   const attendanceRecords = useMemo(() => {
//     const all = extractAttendance(attendanceResponse);

//     return all
//       .filter((record) => {
//         const recordOfficialId =
//           record.officialId ?? record.official?.id ?? record.official?._id;
//         return String(recordOfficialId ?? "") === selectedOfficial;
//       })
//       .filter((record) => {
//         const day = String(record.attendanceDate ?? record.date ?? "").slice(0, 10);
//         return day >= startDate && day <= endDate;
//       })
//       .sort((a, b) => {
//         const dateA = new Date(a.attendanceDate ?? a.date).getTime();
//         const dateB = new Date(b.attendanceDate ?? b.date).getTime();
//         return dateB - dateA;
//       });
//   }, [attendanceResponse, selectedOfficial, startDate, endDate]);

//   const summary = useMemo(() => {
//     let present = 0;
//     let absent = 0;

//     attendanceRecords.forEach((record) => {
//       const status = normalizeStatus(record.status);
//       if (status === "PRESENT") present++;
//       else if (status === "ABSENT") absent++;
//     });

//     return { present, absent };
//   }, [attendanceRecords]);

//   const officialName = official ? getOfficialName(official) : "";
//   const officialDesignation = official ? getOfficialDesignation(official) : "";
//   const officialImage = official ? getOfficialImage(official) : "";
//   const employeeId = official ? String(official.employeeId ?? "") : "";

//   const canPrint =
//     Boolean(selectedOfficial) &&
//     isValidRange &&
//     attendanceRecords.length > 0 &&
//     !attendanceLoading &&
//     !isFetching &&
//     !isError;

//   // Waits two frames after the timestamp is set, so the print header
//   // has rendered before the page is captured.
//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: `Official-Attendance-${officialName || "Report"}`,
//     pageStyle: PRINT_PAGE_STYLE,
//     onBeforePrint: async () => {
//       setPrintedAt(
//         new Date().toLocaleString("en-GB", {
//           dateStyle: "medium",
//           timeStyle: "short",
//         }),
//       );

//       await new Promise<void>((resolve) => {
//         requestAnimationFrame(() => {
//           requestAnimationFrame(() => resolve());
//         });
//       });
//     },
//   });

//   const emptyMessage = !selectedOfficial
//     ? "Select an official to view their attendance."
//     : !isValidRange
//       ? "Choose a valid date range."
//       : isError
//         ? "Attendance could not be loaded."
//         : "No attendance records for this period.";

//   const isTableLoading = attendanceLoading || isFetching;

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         {/* HEADER */}

//         <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Official report
//           </h1>

//           <button
//             type="button"
//             onClick={() => handlePrint()}
//             disabled={!canPrint}
//             className={`inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//           >
//             <Printer size={16} aria-hidden="true" />
//             Print report
//           </button>
//         </header>

//         {/* FILTERS (not printed) */}

//         <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 print:hidden">
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//             <SelectField
//               id="report-designation"
//               label="Designation"
//               value={selectedDesignation}
//               onChange={handleDesignationChange}
//               disabled={officialsLoading}
//               placeholder="All designations"
//               options={designationOptions}
//             />

//             <SelectField
//               id="report-official"
//               label="Official"
//               value={selectedOfficial}
//               onChange={handleOfficialChange}
//               disabled={officialsLoading}
//               placeholder={officialsLoading ? "Loading…" : "Select official"}
//               options={officialOptions}
//             />

//             <DateField
//               id="report-from"
//               label="From"
//               value={startDate}
//               max={endDate || today}
//               onChange={(e) => setStartDate(e.target.value)}
//             />

//             <DateField
//               id="report-to"
//               label="To"
//               value={endDate}
//               min={startDate}
//               max={today}
//               onChange={(e) => setEndDate(e.target.value)}
//             />
//           </div>

//           <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             {!isValidRange ? (
//               <p role="alert" className="text-sm text-rose-600">
//                 The start date must be on or before the end date.
//               </p>
//             ) : (
//               <span />
//             )}

//             <button
//               type="button"
//               onClick={handleReset}
//               className={`self-start text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline sm:self-auto ${FOCUS_RING}`}
//             >
//               Reset filters
//             </button>
//           </div>
//         </section>

//         {/* PRINTABLE REPORT */}

//         <div ref={printRef} className="space-y-6 print:space-y-4">
//           {/* PRINT HEADER (paper only) */}

//           <div className="hidden print:block">
//             <div className="flex items-end justify-between gap-4 border-b-2 border-slate-900 pb-3">
//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
//                   Attendance report
//                 </p>
//                 <h2 className="mt-1 text-lg font-bold text-slate-900">
//                   Official attendance
//                 </h2>
//               </div>

//               {printedAt && (
//                 <p className="text-[11px] text-slate-500">
//                   Printed {printedAt}
//                 </p>
//               )}
//             </div>

//             <dl className="mt-4 grid grid-cols-4 gap-4 text-[11px]">
//               <PrintField label="Official" value={officialName || "–"} />
//               <PrintField
//                 label="Designation"
//                 value={officialDesignation || "–"}
//               />
//               <PrintField label="Employee ID" value={employeeId || "–"} />
//               <PrintField
//                 label="Period"
//                 value={`${formatDate(startDate)} – ${formatDate(endDate)}`}
//               />
//             </dl>

//             <p className="mt-3 text-[11px] text-slate-700">
//               <span className="font-semibold text-slate-900">
//                 Present: {summary.present}
//               </span>
//               <span className="mx-2 text-slate-300">|</span>
//               <span className="font-semibold text-slate-900">
//                 Absent: {summary.absent}
//               </span>
//               <span className="mx-2 text-slate-300">|</span>
//               <span className="font-semibold text-slate-900">
//                 Total records: {attendanceRecords.length}
//               </span>
//             </p>
//           </div>

//           {/* SUMMARY CARDS (screen only) */}

//           <section className="grid grid-cols-1 gap-4 md:grid-cols-3 print:hidden">
//             <OfficialInfoCard
//               name={officialName}
//               designation={officialDesignation}
//               image={officialImage}
//               hasOfficial={Boolean(official)}
//               officialId={selectedOfficial}
//             />

//             <StatCard
//               label="Present"
//               value={summary.present}
//               icon={CheckCircle2}
//               iconClass="bg-emerald-50 text-emerald-600"
//             />

//             <StatCard
//               label="Absent"
//               value={summary.absent}
//               icon={XCircle}
//               iconClass="bg-rose-50 text-rose-600"
//             />
//           </section>

//           {/* ATTENDANCE HISTORY */}

//           <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none">
//             <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 print:hidden">
//               <h2 className="text-sm font-semibold text-slate-900">
//                 Attendance history
//               </h2>

//               {selectedOfficial && attendanceRecords.length > 0 && (
//                 <span className="text-sm text-slate-500 tabular-nums">
//                   {attendanceRecords.length}{" "}
//                   {attendanceRecords.length === 1 ? "record" : "records"}
//                 </span>
//               )}
//             </div>

//             <div className="overflow-x-auto print:overflow-visible">
//               <table className="w-full min-w-[800px] border-collapse text-left text-sm print:min-w-0">
//                 <caption className="sr-only">Attendance history for the selected official</caption>

//                 <colgroup>
//                   <col className="w-[7%]" />
//                   <col className="w-[17%]" />
//                   <col className="w-[14%]" />
//                   <col className="w-[14%]" />
//                   <col className="w-[14%]" />
//                   <col className="w-[18%]" />
//                   <col className="w-[16%]" />
//                 </colgroup>

//                 <thead>
//                   <tr className="border-b border-slate-200 bg-slate-50 print:border-slate-400 print:bg-slate-100">
//                     {["No.", "Date", "Check in", "Check out", "Status", "Method", "Confidence"].map(
//                       (heading) => (
//                         <th
//                           key={heading}
//                           scope="col"
//                           className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 print:px-2 print:py-2 print:text-[10px] print:text-slate-700"
//                         >
//                           {heading}
//                         </th>
//                       ),
//                     )}
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-slate-100 print:divide-slate-200">
//                   {isTableLoading && selectedOfficial && isValidRange ? (
//                     <EmptyRow message="Loading attendance…" />
//                   ) : attendanceRecords.length === 0 || !selectedOfficial || !isValidRange || isError ? (
//                     <EmptyRow message={emptyMessage} />
//                   ) : (
//                     attendanceRecords.map((record, index) => {
//                       const method = String(record.method ?? "").toUpperCase();

//                       return (
//                         <tr
//                           key={record.id ?? `${record.attendanceDate ?? record.date}-${index}`}
//                           className="transition-colors duration-150 hover:bg-slate-50 print:hover:bg-transparent"
//                         >
//                           <td className="px-5 py-3.5 tabular-nums text-slate-400 print:px-2 print:py-2 print:text-slate-700">
//                             {String(index + 1).padStart(2, "0")}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900 print:whitespace-normal print:px-2 print:py-2">
//                             {formatDate(record.attendanceDate ?? record.date)}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 tabular-nums print:whitespace-normal print:px-2 print:py-2 print:text-slate-900">
//                             {formatTime(record.checkInTime)}
//                           </td>

//                           <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 tabular-nums print:whitespace-normal print:px-2 print:py-2 print:text-slate-900">
//                             {formatTime(record.checkOutTime)}
//                           </td>

//                           <td className="px-5 py-3.5 print:px-2 print:py-2">
//                             <StatusBadge status={record.status} />
//                           </td>

//                           <td className="px-5 py-3.5 text-slate-600 print:px-2 print:py-2 print:text-slate-900">
//                             {METHOD_LABELS[method] ?? (method || "–")}
//                           </td>

//                           <td className="px-5 py-3.5 tabular-nums text-slate-700 print:px-2 print:py-2 print:text-slate-900">
//                             {record.confidence != null
//                               ? `${(Number(record.confidence) * 100).toFixed(1)}%`
//                               : "–"}
//                           </td>
//                         </tr>
//                       );
//                     })
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </section>

//           {/* PRINT FOOTER (paper only) */}

//           <div className="hidden print:grid mt-14 grid-cols-2 gap-16">
//             <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
//               Head teacher
//             </div>
//             <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
//               Authorised signature
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ElementType,
} from "react";
import { CheckCircle2, ClipboardList, Printer, XCircle } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { useOfficialsQuery } from "@/redux/api/officialApi";
import { useGetOfficialAttendanceQuery } from "@/redux/api/attendance/officialAttendanceApi";
import { useLocale } from "@/components/common/locale-provider";


// --------------------------------------------------
// Constants
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// Controls the paper itself. Applied only when printing.
const PRINT_PAGE_STYLE = `
  @page {
    size: A4 portrait;
    margin: 14mm 14mm 16mm 14mm;
  }

  @media print {
    html, body {
      background: #ffffff !important;
      color: #0f172a !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    table {
      width: 100% !important;
      min-width: 0 !important;
      table-layout: fixed !important;
      border-collapse: collapse !important;
    }

    thead {
      display: table-header-group;
    }

    tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }

    th,
    td {
      padding: 7px 8px !important;
      font-size: 11px !important;
      border-bottom: 1px solid #cbd5e1 !important;
      overflow-wrap: anywhere;
    }

    th {
      background: #f1f5f9 !important;
      font-weight: 700 !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
`;

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const pad = (value: number) => String(value).padStart(2, "0");

const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const firstArray = (...candidates: unknown[]): any[] =>
  (candidates.find((candidate) => Array.isArray(candidate)) as
    | any[]
    | undefined) ?? [];

const extractOfficials = (response: any): any[] =>
  firstArray(
    response,
    response?.officials,
    response?.Data?.officials,
    response?.data?.officials,
    response?.data,
  );

const extractAttendance = (response: any): any[] =>
  firstArray(
    response,
    response?.data,
    response?.attendences,
    response?.attendance,
    response?.data?.attendences,
    response?.data?.attendance,
  );

const getOfficialName = (item: any, fallback: string) =>
  item?.name?.trim() ||
  item?.officialName?.trim() ||
  `${item?.firstName ?? ""} ${item?.lastName ?? ""}`.trim() ||
  fallback;

const getOfficialDesignation = (item: any) =>
  String(item?.designation?.name ?? item?.designation ?? item?.position ?? "");

const getOfficialId = (item: any) =>
  String(item?.id ?? item?.officialId ?? "");

const getOfficialImage = (item: any): string => {
  const image =
    item?.profileImage ??
    item?.profilePhoto ??
    item?.profilePicture ??
    item?.photo ??
    item?.image ??
    item?.avatar ??
    item?.imageUrl ??
    item?.picture;

  if (typeof image === "string") return image;

  if (image && typeof image === "object") {
    return image.url ?? image.secure_url ?? image.imageUrl ?? image.path ?? "";
  }

  return "";
};

const normalizeStatus = (status: unknown) =>
  String(status ?? "").trim().toUpperCase();

// Date only, read without timezone shifting.
const formatDate = (value?: string, locale = "en-GB") => {
  if (!value) return "–";

  const datePart = String(value).slice(0, 10);
  const parsed = new Date(`${datePart}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return datePart;

  return parsed.toLocaleDateString(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (value?: string, locale = "en-US") => {
  if (!value) return "–";

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);

  return parsed.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

type SelectOption = {
  value: string;
  label: string;
};

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  placeholder: string;
  disabled?: boolean;
};

const SelectField = ({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
}: SelectFieldProps) => (
  <div className="min-w-0">
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
    </label>

    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${CONTROL_CLASS} appearance-none pr-9`}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
      </svg>
    </div>
  </div>
);

type DateFieldProps = {
  id: string;
  label: string;
  value: string;
  min?: string;
  max?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

const DateField = ({
  id,
  label,
  value,
  min,
  max,
  onChange,
}: DateFieldProps) => (
  <div className="min-w-0">
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
    </label>

    <input
      id={id}
      type="date"
      value={value}
      min={min}
      max={max}
      onChange={onChange}
      className={CONTROL_CLASS}
    />
  </div>
);

// --------------------------------------------------
// Avatar
// --------------------------------------------------

const Avatar = ({ src, name }: { src: string; name: string }) => {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setFailed(true)}
        className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
    >
      {name.charAt(0).toUpperCase() || "?"}
    </div>
  );
};

// --------------------------------------------------
// Official Info Card
// --------------------------------------------------

const OfficialInfoCard = ({
  name,
  designation,
  image,
  hasOfficial,
  officialId,
  noDesignation,
  noOfficialSelected,
}: {
  name: string;
  designation: string;
  image: string;
  hasOfficial: boolean;
  officialId: string;
  noDesignation: string;
  noOfficialSelected: string;
}) => (
  <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    {hasOfficial ? (
      <Avatar key={officialId} src={image} name={name} />
    ) : (
      <div
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
      >
        ?
      </div>
    )}

    <div className="min-w-0">
      {hasOfficial ? (
        <>
          <h2 className="mt-1 truncate text-base font-semibold text-slate-900">
            {name}
          </h2>

          <p className="mt-0.5 text-sm text-slate-500">
            {designation || noDesignation}
          </p>
        </>
      ) : (
        <p className="mt-1 text-sm text-slate-400">
          {noOfficialSelected}
        </p>
      )}
    </div>
  </div>
);

// --------------------------------------------------
// Statistics Card
// --------------------------------------------------

type StatCardProps = {
  label: string;
  value: number;
  icon: ElementType;
  iconClass: string;
};

const StatCard = ({
  label,
  value,
  icon: Icon,
  iconClass,
}: StatCardProps) => (
  <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div>
      <p className="text-sm font-medium text-slate-500">{label}</p>

      <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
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

// --------------------------------------------------
// Status Badge
// --------------------------------------------------

const StatusBadge = ({
  status,
  presentLabel,
  absentLabel,
}: {
  status?: string;
  presentLabel: string;
  absentLabel: string;
}) => {
  const normalized = normalizeStatus(status);

  if (normalized === "PRESENT" || normalized === "ABSENT") {
    const isPresent = normalized === "PRESENT";

    return (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset print:bg-transparent print:px-0 print:py-0 print:font-semibold print:ring-0 ${
          isPresent
            ? "bg-emerald-50 text-emerald-700 ring-emerald-200 print:text-emerald-800"
            : "bg-rose-50 text-rose-700 ring-rose-200 print:text-rose-800"
        }`}
      >
        {isPresent ? presentLabel : absentLabel}
      </span>
    );
  }

  return <span className="text-slate-400">{normalized || "–"}</span>;
};

// --------------------------------------------------
// Print Field
// --------------------------------------------------

const PrintField = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <div>
    <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
      {label}
    </dt>

    <dd className="mt-0.5 font-semibold text-slate-900">{value}</dd>
  </div>
);

// --------------------------------------------------
// Empty Table Row
// --------------------------------------------------

const EmptyRow = ({ message }: { message: string }) => (
  <tr>
    <td colSpan={7} className="px-6 py-14 text-center">
      <div className="flex flex-col items-center gap-2 text-sm text-slate-500">
        <ClipboardList
          size={24}
          className="text-slate-300"
          aria-hidden="true"
        />

        <span>{message}</span>
      </div>
    </td>
  </tr>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

export default function IndividualOfficialReportPage() {
  const { t, locale } = useLocale();

  const printRef = useRef<HTMLDivElement>(null);

  const dateLocale =
    locale === "bn"
      ? "bn-BD"
      : locale === "ar"
        ? "ar-SA"
        : locale === "hi"
          ? "hi-IN"
          : locale === "zh"
            ? "zh-CN"
            : "en-GB";

  const today = useMemo(() => toIsoDate(new Date()), []);

  const firstDayOfMonth = useMemo(() => {
    const now = new Date();

    return toIsoDate(
      new Date(now.getFullYear(), now.getMonth(), 1),
    );
  }, []);

  const [selectedOfficial, setSelectedOfficial] = useState("");
  const [selectedDesignation, setSelectedDesignation] = useState("");
  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);
  const [printedAt, setPrintedAt] = useState("");

  // --------------------------------------------------
  // Officials
  // --------------------------------------------------

  const {
    data: officialsResponse,
    isLoading: officialsLoading,
  } = useOfficialsQuery({});

  const officials: any[] = useMemo(
    () => extractOfficials(officialsResponse),
    [officialsResponse],
  );

  const designationOptions = useMemo<SelectOption[]>(
    () =>
      Array.from(
        new Set(
          officials
            .map(getOfficialDesignation)
            .filter(Boolean),
        ),
      )
        .sort((a, b) => a.localeCompare(b))
        .map((designation) => ({
          value: designation,
          label: designation,
        })),
    [officials],
  );

  const officialOptions = useMemo<SelectOption[]>(
    () =>
      officials
        .filter(
          (official) =>
            !selectedDesignation ||
            getOfficialDesignation(official) === selectedDesignation,
        )
        .map((official) => ({
          value: getOfficialId(official),
          label: getOfficialName(
            official,
            t("officialReport.unknownOfficial"),
          ),
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [officials, selectedDesignation, t],
  );

  const official = useMemo(
    () =>
      officials.find(
        (item) => getOfficialId(item) === selectedOfficial,
      ),
    [officials, selectedOfficial],
  );

  // --------------------------------------------------
  // Filter Synchronisation
  // --------------------------------------------------

  const handleOfficialChange = (
    e: ChangeEvent<HTMLSelectElement>,
  ) => {
    const id = e.target.value;

    const match = officials.find(
      (item) => getOfficialId(item) === id,
    );

    setSelectedOfficial(id);
    setSelectedDesignation(
      match ? getOfficialDesignation(match) : "",
    );
  };

  const handleDesignationChange = (
    e: ChangeEvent<HTMLSelectElement>,
  ) => {
    const designation = e.target.value;

    const match = designation
      ? officials.find(
          (item) =>
            getOfficialDesignation(item) === designation,
        )
      : undefined;

    setSelectedDesignation(designation);
    setSelectedOfficial(
      match ? getOfficialId(match) : "",
    );
  };

  const handleReset = () => {
    setSelectedOfficial("");
    setSelectedDesignation("");
    setStartDate(firstDayOfMonth);
    setEndDate(today);
  };

  // --------------------------------------------------
  // Attendance
  // --------------------------------------------------

  const isValidRange =
    Boolean(startDate && endDate) &&
    startDate <= endDate;

  const {
    data: attendanceResponse,
    isLoading: attendanceLoading,
    isFetching,
    isError,
  } = useGetOfficialAttendanceQuery(
    {
      officialId: selectedOfficial,
      startDate,
      endDate,
    },
    {
      skip: !selectedOfficial || !isValidRange,
    },
  );

  const attendanceRecords = useMemo(() => {
    const all = extractAttendance(attendanceResponse);

    return all
      .filter((record) => {
        const recordOfficialId =
          record.officialId ??
          record.official?.id ??
          record.official?._id;

        return (
          String(recordOfficialId ?? "") === selectedOfficial
        );
      })
      .filter((record) => {
        const day = String(
          record.attendanceDate ?? record.date ?? "",
        ).slice(0, 10);

        return day >= startDate && day <= endDate;
      })
      .sort((a, b) => {
        const dateA = new Date(
          a.attendanceDate ?? a.date,
        ).getTime();

        const dateB = new Date(
          b.attendanceDate ?? b.date,
        ).getTime();

        return dateB - dateA;
      });
  }, [
    attendanceResponse,
    selectedOfficial,
    startDate,
    endDate,
  ]);

  const summary = useMemo(() => {
    let present = 0;
    let absent = 0;

    attendanceRecords.forEach((record) => {
      const status = normalizeStatus(record.status);

      if (status === "PRESENT") present++;
      else if (status === "ABSENT") absent++;
    });

    return { present, absent };
  }, [attendanceRecords]);

  // --------------------------------------------------
  // Official Information
  // --------------------------------------------------

  const officialName = official
    ? getOfficialName(
        official,
        t("officialReport.unknownOfficial"),
      )
    : "";

  const officialDesignation = official
    ? getOfficialDesignation(official)
    : "";

  const officialImage = official
    ? getOfficialImage(official)
    : "";

  const employeeId = official
    ? String(official.employeeId ?? "")
    : "";

  // --------------------------------------------------
  // Print
  // --------------------------------------------------

  const canPrint =
    Boolean(selectedOfficial) &&
    isValidRange &&
    attendanceRecords.length > 0 &&
    !attendanceLoading &&
    !isFetching &&
    !isError;

  const handlePrint = useReactToPrint({
    contentRef: printRef,

    documentTitle: `Official-Attendance-${officialName || "Report"}`,

    pageStyle: PRINT_PAGE_STYLE,

    onBeforePrint: async () => {
      setPrintedAt(
        new Date().toLocaleString(dateLocale, {
          dateStyle: "medium",
          timeStyle: "short",
        }),
      );

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });
    },
  });

  // --------------------------------------------------
  // Empty State
  // --------------------------------------------------

  const emptyMessage = !selectedOfficial
    ? t("officialReport.selectToView")
    : !isValidRange
      ? t("officialReport.invalidRange")
      : isError
        ? t("officialReport.loadError")
        : t("officialReport.noData");

  const isTableLoading =
    attendanceLoading || isFetching;

  // --------------------------------------------------
  // Attendance Methods
  // --------------------------------------------------

  const getMethodLabel = (method: string) => {
    const normalized = method.toUpperCase();

    const methodKeys: Record<string, string> = {
      WEB: "officialReport.method.web",
      MANUAL: "officialReport.method.manual",
      FACE: "officialReport.method.face",
      BIOMETRIC: "officialReport.method.biometric",
      MOBILE: "officialReport.method.mobile",
    };

    const key = methodKeys[normalized];

    return key ? t(key) : normalized || "–";
  };

  // --------------------------------------------------
  // Page UI
  // --------------------------------------------------

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">

        {/* HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("officialReport.title")}
          </h1>

          <button
            type="button"
            onClick={() => handlePrint()}
            disabled={!canPrint}
            className={`inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
          >
            <Printer size={16} aria-hidden="true" />

            {t("officialReport.print")}
          </button>
        </header>

        {/* FILTERS (NOT PRINTED) */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 print:hidden">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <SelectField
              id="report-designation"
              label={t("officialReport.designation")}
              value={selectedDesignation}
              onChange={handleDesignationChange}
              disabled={officialsLoading}
              placeholder={t("officialReport.allDesignations")}
              options={designationOptions}
            />

            <SelectField
              id="report-official"
              label={t("officialReport.official")}
              value={selectedOfficial}
              onChange={handleOfficialChange}
              disabled={officialsLoading}
              placeholder={
                officialsLoading
                  ? t("officialReport.loadingOfficials")
                  : t("officialReport.selectOfficial")
              }
              options={officialOptions}
            />

            <DateField
              id="report-from"
              label={t("officialReport.from")}
              value={startDate}
              max={endDate || today}
              onChange={(e) => setStartDate(e.target.value)}
            />

            <DateField
              id="report-to"
              label={t("officialReport.to")}
              value={endDate}
              min={startDate}
              max={today}
              onChange={(e) => setEndDate(e.target.value)}
            />

          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {!isValidRange ? (
              <p role="alert" className="text-sm text-rose-600">
                {t("officialReport.invalidRange")}
              </p>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={handleReset}
              className={`self-start text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline sm:self-auto ${FOCUS_RING}`}
            >
              {t("officialReport.resetFilters")}
            </button>
          </div>
        </section>

        {/* PRINTABLE REPORT */}

        <div
          ref={printRef}
          className="space-y-6 print:space-y-4"
        >

          {/* PRINT HEADER */}

          <div className="hidden print:block">
            <div className="flex items-end justify-between gap-4 border-b-2 border-slate-900 pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {t("officialReport.attendanceReport")}
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {t("officialReport.officialAttendance")}
                </h2>
              </div>

              {printedAt && (
                <p className="text-[11px] text-slate-500">
                  {t("officialReport.printedAt", {
                    time: printedAt,
                  })}
                </p>
              )}
            </div>

            <dl className="mt-4 grid grid-cols-4 gap-4 text-[11px]">
              <PrintField
                label={t("officialReport.official")}
                value={officialName || "–"}
              />

              <PrintField
                label={t("officialReport.designation")}
                value={officialDesignation || "–"}
              />

              <PrintField
                label={t("officialReport.employeeId")}
                value={employeeId || "–"}
              />

              <PrintField
                label={t("officialReport.period")}
                value={`${formatDate(startDate, dateLocale)} – ${formatDate(endDate, dateLocale)}`}
              />
            </dl>

            <p className="mt-3 text-[11px] text-slate-700">
              <span className="font-semibold text-slate-900">
                {t("officialReport.present")}: {summary.present}
              </span>

              <span className="mx-2 text-slate-300">|</span>

              <span className="font-semibold text-slate-900">
                {t("officialReport.absent")}: {summary.absent}
              </span>

              <span className="mx-2 text-slate-300">|</span>

              <span className="font-semibold text-slate-900">
                {t("officialReport.totalRecords", {
                  count: attendanceRecords.length,
                })}
              </span>
            </p>
          </div>

          {/* SUMMARY CARDS (SCREEN ONLY) */}

          <section className="grid grid-cols-1 gap-4 md:grid-cols-3 print:hidden">

            <OfficialInfoCard
              name={officialName}
              designation={officialDesignation}
              image={officialImage}
              hasOfficial={Boolean(official)}
              officialId={selectedOfficial}
              noDesignation={t("officialReport.noDesignation")}
              noOfficialSelected={t("officialReport.noOfficialSelected")}
            />

            <StatCard
              label={t("officialReport.present")}
              value={summary.present}
              icon={CheckCircle2}
              iconClass="bg-emerald-50 text-emerald-600"
            />

            <StatCard
              label={t("officialReport.absent")}
              value={summary.absent}
              icon={XCircle}
              iconClass="bg-rose-50 text-rose-600"
            />

          </section>

          {/* ATTENDANCE HISTORY */}

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none">

            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 print:hidden">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("officialReport.attendanceHistory")}
              </h2>

              {selectedOfficial && attendanceRecords.length > 0 && (
                <span className="text-sm text-slate-500 tabular-nums">
                  {attendanceRecords.length}{" "}
                  {attendanceRecords.length === 1
                    ? t("officialReport.record")
                    : t("officialReport.records")}
                </span>
              )}
            </div>

            <div className="overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[800px] border-collapse text-left text-sm print:min-w-0">

                <caption className="sr-only">
                  {t("officialReport.attendanceHistory")} -{" "}
                  {officialName || t("officialReport.official")}
                </caption>

                <colgroup>
                  <col className="w-[7%]" />
                  <col className="w-[17%]" />
                  <col className="w-[14%]" />
                  <col className="w-[14%]" />
                  <col className="w-[14%]" />
                  <col className="w-[18%]" />
                  <col className="w-[16%]" />
                </colgroup>

                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 print:border-slate-400 print:bg-slate-100">

                    {[
                      t("officialReport.colNo"),
                      t("officialReport.colDate"),
                      t("officialReport.colCheckIn"),
                      t("officialReport.colCheckOut"),
                      t("officialReport.colStatus"),
                      t("officialReport.colMethod"),
                      t("officialReport.colConfidence"),
                    ].map((heading, index) => (
                      <th
                        key={index}
                        scope="col"
                        className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 print:px-2 print:py-2 print:text-[10px] print:text-slate-700"
                      >
                        {heading}
                      </th>
                    ))}

                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 print:divide-slate-200">

                  {isTableLoading &&
                  selectedOfficial &&
                  isValidRange ? (
                    <EmptyRow
                      message={t("officialReport.loading")}
                    />
                  ) : attendanceRecords.length === 0 ||
                    !selectedOfficial ||
                    !isValidRange ||
                    isError ? (
                    <EmptyRow message={emptyMessage} />
                  ) : (
                    attendanceRecords.map((record, index) => {
                      const method = String(
                        record.method ?? "",
                      ).toUpperCase();

                      return (
                        <tr
                          key={
                            record.id ??
                            `${record.attendanceDate ?? record.date}-${index}`
                          }
                          className="transition-colors duration-150 hover:bg-slate-50 print:hover:bg-transparent"
                        >

                          <td className="px-5 py-3.5 tabular-nums text-slate-400 print:px-2 print:py-2 print:text-slate-700">
                            {String(index + 1).padStart(2, "0")}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900 print:whitespace-normal print:px-2 print:py-2">
                            {formatDate(
                              record.attendanceDate ?? record.date,
                              dateLocale,
                            )}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 tabular-nums print:whitespace-normal print:px-2 print:py-2 print:text-slate-900">
                            {formatTime(
                              record.checkInTime,
                              locale === "bn"
                                ? "bn-BD"
                                : locale === "ar"
                                  ? "ar-SA"
                                  : "en-US",
                            )}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 tabular-nums print:whitespace-normal print:px-2 print:py-2 print:text-slate-900">
                            {formatTime(
                              record.checkOutTime,
                              locale === "bn"
                                ? "bn-BD"
                                : locale === "ar"
                                  ? "ar-SA"
                                  : "en-US",
                            )}
                          </td>

                          <td className="px-5 py-3.5 print:px-2 print:py-2">
                            <StatusBadge
                              status={record.status}
                              presentLabel={t("officialReport.present")}
                              absentLabel={t("officialReport.absent")}
                            />
                          </td>

                          <td className="px-5 py-3.5 text-slate-600 print:px-2 print:py-2 print:text-slate-900">
                            {getMethodLabel(method)}
                          </td>

                          <td className="px-5 py-3.5 tabular-nums text-slate-700 print:px-2 print:py-2 print:text-slate-900">
                            {record.confidence != null
                              ? `${(
                                  Number(record.confidence) * 100
                                ).toFixed(1)}%`
                              : "–"}
                          </td>

                        </tr>
                      );
                    })
                  )}

                </tbody>
              </table>
            </div>
          </section>

          {/* PRINT FOOTER */}

          <div className="hidden print:mt-14 print:grid grid-cols-2 gap-16">
            <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
              {t("officialReport.headTeacher")}
            </div>

            <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
              {t("officialReport.authorisedSignature")}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
