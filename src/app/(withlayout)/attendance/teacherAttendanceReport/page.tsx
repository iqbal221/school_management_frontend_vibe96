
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
// import { useTeachersQuery } from "@/redux/api/teacherApi";
// import { useGetTeacherAttendanceQuery } from "@/redux/api/attendance/teacherAttendanceApi";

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

// const extractTeachers = (response: any): any[] =>
//   firstArray(
//     response,
//     response?.teachers,
//     response?.data?.teachers,
//     response?.data,
//   );

// const extractAttendance = (response: any): any[] =>
//   firstArray(
//     response,
//     response?.data,
//     response?.attendance,
//     response?.teacherAttendance,
//     response?.data?.attendance,
//     response?.data?.teacherAttendance,
//   );

// const getTeacherName = (teacher: any) =>
//   teacher?.name?.trim() ||
//   teacher?.teacherName?.trim() ||
//   `${teacher?.firstName ?? ""} ${teacher?.lastName ?? ""}`.trim() ||
//   "Unknown teacher";

// const getTeacherDesignation = (teacher: any) =>
//   String(teacher?.designation ?? teacher?.position ?? "");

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

// const TeacherInfoCard = ({
//   name,
//   designation,
//   hasTeacher,
// }: {
//   name: string;
//   designation: string;
//   hasTeacher: boolean;
// }) => (
//   <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//     <div
//       aria-hidden="true"
//       className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
//     >
//       {hasTeacher ? name.charAt(0).toUpperCase() || "?" : "?"}
//     </div>

//     <div className="min-w-0">
      
//       {hasTeacher ? (
//         <>
//           <h2 className="mt-1 truncate text-base font-semibold text-slate-900">
//             {name}
//           </h2>
//           <p className="mt-0.5 text-sm text-slate-500">
//             {designation || "No designation"}
//           </p>
//         </>
//       ) : (
//         <p className="mt-1 text-sm text-slate-400">No teacher selected</p>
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

// export default function IndividualTeacherReportPage() {
//   const printRef = useRef<HTMLDivElement>(null);

//   const today = useMemo(() => toIsoDate(new Date()), []);
//   const firstDayOfMonth = useMemo(() => {
//     const now = new Date();
//     return toIsoDate(new Date(now.getFullYear(), now.getMonth(), 1));
//   }, []);

//   const [selectedTeacher, setSelectedTeacher] = useState("");
//   const [selectedDesignation, setSelectedDesignation] = useState("");
//   const [startDate, setStartDate] = useState(firstDayOfMonth);
//   const [endDate, setEndDate] = useState(today);
//   const [printedAt, setPrintedAt] = useState("");

//   // --------------------------------------------------
//   // Teachers
//   // --------------------------------------------------

//   const { data: teachersResponse, isLoading: teachersLoading } =
//     useTeachersQuery({});

//   const teachers: any[] = useMemo(
//     () => extractTeachers(teachersResponse),
//     [teachersResponse],
//   );

//   const teacherOptions = useMemo<SelectOption[]>(
//     () =>
//       teachers
//         .filter((t) => !selectedDesignation || getTeacherDesignation(t) === selectedDesignation)
//         .map((t) => ({ value: String(t.id), label: getTeacherName(t) }))
//         .sort((a, b) => a.label.localeCompare(b.label)),
//     [teachers, selectedDesignation],
//   );

//   const designationOptions = useMemo<SelectOption[]>(
//     () =>
//       Array.from(new Set(teachers.map(getTeacherDesignation).filter(Boolean)))
//         .sort((a, b) => a.localeCompare(b))
//         .map((d) => ({ value: d, label: d })),
//     [teachers],
//   );

//   const teacher = useMemo(
//     () => teachers.find((t) => String(t.id) === selectedTeacher),
//     [teachers, selectedTeacher],
//   );

//   // --------------------------------------------------
//   // Filter synchronisation
//   // Picking a teacher sets the designation, and picking a designation
//   // selects the first matching teacher.
//   // --------------------------------------------------

//   const handleTeacherChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const id = e.target.value;
//     const match = teachers.find((t) => String(t.id) === id);

//     setSelectedTeacher(id);
//     setSelectedDesignation(match ? getTeacherDesignation(match) : "");
//   };

//   const handleDesignationChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const designation = e.target.value;
//     const match = designation
//       ? teachers.find((t) => getTeacherDesignation(t) === designation)
//       : undefined;

//     setSelectedDesignation(designation);
//     setSelectedTeacher(match ? String(match.id) : "");
//   };

//   const handleReset = () => {
//     setSelectedTeacher("");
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
//   } = useGetTeacherAttendanceQuery(
//     { teacherId: selectedTeacher, startDate, endDate },
//     { skip: !selectedTeacher || !isValidRange },
//   );

//   const attendanceRecords = useMemo(() => {
//     const all = extractAttendance(attendanceResponse);

//     return all
//       .filter((record) => {
//         const recordTeacherId = record.teacherId ?? record.teacher?.id;
//         return String(recordTeacherId ?? "") === selectedTeacher;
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
//   }, [attendanceResponse, selectedTeacher, startDate, endDate]);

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

//   const teacherName = teacher ? getTeacherName(teacher) : "";
//   const teacherDesignation = teacher ? getTeacherDesignation(teacher) : "";

//   const canPrint =
//     Boolean(selectedTeacher) &&
//     isValidRange &&
//     attendanceRecords.length > 0 &&
//     !attendanceLoading &&
//     !isFetching &&
//     !isError;

//   // Waits two frames after the timestamp is set, so the print header
//   // has rendered before the page is captured.
//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: `Teacher-Attendance-${teacherName || "Report"}`,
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

//   const emptyMessage = !selectedTeacher
//     ? "Select a teacher to view their attendance."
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
//             Teacher report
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
//               disabled={teachersLoading}
//               placeholder="All designations"
//               options={designationOptions}
//             />

//             <SelectField
//               id="report-teacher"
//               label="Teacher"
//               value={selectedTeacher}
//               onChange={handleTeacherChange}
//               disabled={teachersLoading}
//               placeholder={teachersLoading ? "Loading…" : "Select teacher"}
//               options={teacherOptions}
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
//                   Teacher attendance
//                 </h2>
//               </div>

//               {printedAt && (
//                 <p className="text-[11px] text-slate-500">
//                   Printed {printedAt}
//                 </p>
//               )}
//             </div>

//             <dl className="mt-4 grid grid-cols-3 gap-4 text-[11px]">
//               <PrintField label="Teacher" value={teacherName || "–"} />
//               <PrintField
//                 label="Designation"
//                 value={teacherDesignation || "–"}
//               />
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
//             <TeacherInfoCard
//               name={teacherName}
//               designation={teacherDesignation}
//               hasTeacher={Boolean(teacher)}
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

//               {selectedTeacher && attendanceRecords.length > 0 && (
//                 <span className="text-sm text-slate-500 tabular-nums">
//                   {attendanceRecords.length}{" "}
//                   {attendanceRecords.length === 1 ? "record" : "records"}
//                 </span>
//               )}
//             </div>

//             <div className="overflow-x-auto print:overflow-visible">
//               <table className="w-full min-w-[800px] border-collapse text-left text-sm print:min-w-0">
//                 <caption className="sr-only">Attendance history for the selected teacher</caption>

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
//                   {isTableLoading && selectedTeacher && isValidRange ? (
//                     <EmptyRow message="Loading attendance…" />
//                   ) : attendanceRecords.length === 0 || !selectedTeacher || !isValidRange || isError ? (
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
import {
  CheckCircle2,
  ClipboardList,
  Printer,
  XCircle,
} from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { useTeachersQuery } from "@/redux/api/teacherApi";
import { useGetTeacherAttendanceQuery } from "@/redux/api/attendance/teacherAttendanceApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Types
// --------------------------------------------------

type SelectOption = {
  value: string;
  label: string;
};

type Translate = (
  key: string,
  replacements?: Record<string, string | number>,
) => string;

type TeacherReportRecord = {
  id?: string | number;
  teacherId?: string | number;
  teacher?: {
    id?: string | number;
  };
  attendanceDate?: string;
  date?: string;
  checkInTime?: string;
  checkOutTime?: string;
  status?: string;
  method?: string;
  confidence?: number | string | null;
  [key: string]: unknown;
};

type TeacherRecord = {
  id: string | number;
  name?: string;
  teacherName?: string;
  firstName?: string;
  lastName?: string;
  designation?: string;
  position?: string;
  [key: string]: unknown;
};

// --------------------------------------------------
// Constants
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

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

    th, td {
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

const getToday = () => toIsoDate(new Date());

const getFirstDayOfMonth = () => {
  const now = new Date();
  return toIsoDate(new Date(now.getFullYear(), now.getMonth(), 1));
};

/**
 * Supports common API response structures:
 * [ ... ]
 * { teachers: [...] }
 * { data: [...] }
 * { data: { teachers: [...] } }
 * { data: { data: { teachers: [...] } } }
 */
const extractArray = (
  response: unknown,
  keys: string[],
  depth = 0,
): unknown[] => {
  if (Array.isArray(response)) return response;
  if (!response || typeof response !== "object" || depth > 4) return [];

  const object = response as Record<string, unknown>;

  for (const key of keys) {
    if (Array.isArray(object[key])) {
      return object[key] as unknown[];
    }
  }

  for (const key of ["data", "result", "results"]) {
    const nested = object[key];

    if (nested && typeof nested === "object") {
      const result = extractArray(nested, keys, depth + 1);
      if (result.length > 0) return result;
    }
  }

  return [];
};

const extractTeachers = (response: unknown): TeacherRecord[] =>
  extractArray(response, ["teachers", "data"]).filter(
    (item): item is TeacherRecord =>
      Boolean(item && typeof item === "object"),
  );

const extractAttendance = (response: unknown): TeacherReportRecord[] =>
  extractArray(response, [
    "attendance",
    "attendances",
    "teacherAttendance",
    "teacherAttendances",
    "records",
    "data",
  ]).filter(
    (item): item is TeacherReportRecord =>
      Boolean(item && typeof item === "object"),
  );

const getTeacherName = (
  teacher?: TeacherRecord,
  unknownLabel = "Unknown teacher",
) => {
  if (!teacher) return unknownLabel;

  const directName =
    typeof teacher.name === "string" ? teacher.name.trim() : "";

  const teacherName =
    typeof teacher.teacherName === "string"
      ? teacher.teacherName.trim()
      : "";

  const fullName =
    `${teacher.firstName ?? ""} ${teacher.lastName ?? ""}`.trim();

  return directName || teacherName || fullName || unknownLabel;
};

const getTeacherDesignation = (teacher?: TeacherRecord) =>
  String(teacher?.designation ?? teacher?.position ?? "").trim();

const normalizeStatus = (status: unknown) =>
  String(status ?? "").trim().toUpperCase();

const formatDate = (value: unknown, language: string) => {
  if (!value) return "–";

  // Use the date portion to avoid timezone-related date changes.
  const datePart = String(value).slice(0, 10);
  const parsed = new Date(`${datePart}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return datePart;

  return new Intl.DateTimeFormat(language || "en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
};

const formatTime = (value: unknown, language: string) => {
  if (!value) return "–";

  const parsed = new Date(String(value));

  if (Number.isNaN(parsed.getTime())) return String(value);

  return new Intl.DateTimeFormat(language || "en", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(parsed);
};

const formatPrintedAt = (language: string) =>
  new Intl.DateTimeFormat(language || "en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

const getConfidence = (value: unknown) => {
  if (value === null || value === undefined || value === "") return "–";

  const number = Number(value);
  if (!Number.isFinite(number)) return "–";

  // Supports APIs returning either 0–1 or 0–100.
  const percentage = number <= 1 ? number * 100 : number;

  return `${percentage.toFixed(1)}%`;
};

// --------------------------------------------------
// Small UI components
// --------------------------------------------------

type SelectFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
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
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m6 9 6 6 6-6"
        />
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
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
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

const TeacherInfoCard = ({
  name,
  designation,
  hasTeacher,
  t,
}: {
  name: string;
  designation: string;
  hasTeacher: boolean;
  t: Translate;
}) => (
  <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
    >
      {hasTeacher ? name.charAt(0).toUpperCase() || "?" : "?"}
    </div>

    <div className="min-w-0">
      {hasTeacher ? (
        <>
          <h2 className="mt-1 truncate text-base font-semibold text-slate-900">
            {name}
          </h2>

          <p className="mt-0.5 text-sm text-slate-500">
            {designation || t("teacherReport.noDesignation")}
          </p>
        </>
      ) : (
        <p className="mt-1 text-sm text-slate-400">
          {t("teacherReport.noTeacherSelected")}
        </p>
      )}
    </div>
  </div>
);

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

const StatusBadge = ({
  status,
  t,
}: {
  status?: string;
  t: Translate;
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
        {isPresent
          ? t("teacherReport.statusPresent")
          : t("teacherReport.statusAbsent")}
      </span>
    );
  }

  return <span className="text-slate-400">{normalized || "–"}</span>;
};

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

export default function IndividualTeacherReportPage() {
  const printRef = useRef<HTMLDivElement>(null);

  const { t: translate, language } = useLocale();

  // Supports dictionary placeholders such as {date}.
  const t: Translate = (key, replacements = {}) => {
    let result = String(translate(key));

    Object.entries(replacements).forEach(([placeholder, value]) => {
      result = result.replaceAll(`{${placeholder}}`, String(value));
    });

    return result;
  };

  const today = useMemo(() => getToday(), []);
  const firstDayOfMonth = useMemo(() => getFirstDayOfMonth(), []);

  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [selectedDesignation, setSelectedDesignation] = useState("");
  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);
  const [printedAt, setPrintedAt] = useState("");

  // --------------------------------------------------
  // Teachers
  // --------------------------------------------------

  const {
    data: teachersResponse,
    isLoading: teachersLoading,
    isError: teachersError,
  } = useTeachersQuery({});

  const teachers = useMemo(
    () => extractTeachers(teachersResponse),
    [teachersResponse],
  );

  const teacherOptions = useMemo<SelectOption[]>(() => {
    return teachers
      .filter(
        (teacher) =>
          !selectedDesignation ||
          getTeacherDesignation(teacher) === selectedDesignation,
      )
      .map((teacher) => ({
        value: String(teacher.id),
        label: getTeacherName(
          teacher,
          t("teacherReport.unknownTeacher"),
        ),
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [teachers, selectedDesignation, language]);

  const designationOptions = useMemo<SelectOption[]>(() => {
    return Array.from(
      new Set(
        teachers
          .map(getTeacherDesignation)
          .filter((designation) => Boolean(designation)),
      ),
    )
      .sort((a, b) => a.localeCompare(b))
      .map((designation) => ({
        value: designation,
        label: designation,
      }));
  }, [teachers]);

  const teacher = useMemo(
    () => teachers.find((item) => String(item.id) === selectedTeacher),
    [teachers, selectedTeacher],
  );

  // --------------------------------------------------
  // Filter handlers
  // --------------------------------------------------

  const handleTeacherChange = (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    const id = event.target.value;
    const match = teachers.find((item) => String(item.id) === id);

    setSelectedTeacher(id);
    setSelectedDesignation(
      match ? getTeacherDesignation(match) : "",
    );
  };

  const handleDesignationChange = (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    const designation = event.target.value;

    const match = designation
      ? teachers.find(
          (item) => getTeacherDesignation(item) === designation,
        )
      : undefined;

    setSelectedDesignation(designation);
    setSelectedTeacher(match ? String(match.id) : "");
  };

  const handleReset = () => {
    setSelectedTeacher("");
    setSelectedDesignation("");
    setStartDate(firstDayOfMonth);
    setEndDate(today);
    setPrintedAt("");
  };

  // --------------------------------------------------
  // Attendance
  // --------------------------------------------------

  const isValidRange =
    Boolean(startDate && endDate) && startDate <= endDate;

  const {
    data: attendanceResponse,
    isLoading: attendanceLoading,
    isFetching,
    isError,
  } = useGetTeacherAttendanceQuery(
    {
      teacherId: selectedTeacher,
      startDate,
      endDate,
    },
    {
      skip: !selectedTeacher || !isValidRange,
    },
  );

  const attendanceRecords = useMemo(() => {
    const all = extractAttendance(attendanceResponse);

    return all
      .filter((record) => {
        const recordTeacherId =
          record.teacherId ?? record.teacher?.id;

        // Some teacher-specific endpoints omit teacherId in each row.
        // In that case, trust the selected-teacher API response.
        if (recordTeacherId === undefined || recordTeacherId === null) {
          return true;
        }

        return String(recordTeacherId) === selectedTeacher;
      })
      .filter((record) => {
        const day = String(
          record.attendanceDate ?? record.date ?? "",
        ).slice(0, 10);

        return Boolean(day) && day >= startDate && day <= endDate;
      })
      .sort((a, b) => {
        const dateA = String(
          a.attendanceDate ?? a.date ?? "",
        ).slice(0, 10);

        const dateB = String(
          b.attendanceDate ?? b.date ?? "",
        ).slice(0, 10);

        return dateB.localeCompare(dateA);
      });
  }, [
    attendanceResponse,
    selectedTeacher,
    startDate,
    endDate,
  ]);

  const summary = useMemo(() => {
    let present = 0;
    let absent = 0;

    attendanceRecords.forEach((record) => {
      const status = normalizeStatus(record.status);

      if (status === "PRESENT") present += 1;
      if (status === "ABSENT") absent += 1;
    });

    return { present, absent };
  }, [attendanceRecords]);

  // --------------------------------------------------
  // Display values
  // --------------------------------------------------

  const teacherName = teacher
    ? getTeacherName(teacher, t("teacherReport.unknownTeacher"))
    : "";

  const teacherDesignation = teacher
    ? getTeacherDesignation(teacher)
    : "";

  const canPrint =
    Boolean(selectedTeacher) &&
    isValidRange &&
    attendanceRecords.length > 0 &&
    !attendanceLoading &&
    !isFetching &&
    !isError;

  const isTableLoading = attendanceLoading || isFetching;

  const emptyMessage = !selectedTeacher
    ? t("teacherReport.emptySelectTeacher")
    : !isValidRange
      ? t("teacherReport.emptyInvalidRange")
      : isError
        ? t("teacherReport.emptyError")
        : t("teacherReport.emptyNoRecords");

  // --------------------------------------------------
  // Print
  // --------------------------------------------------

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${t("teacherReport.documentTitlePrefix")}-${teacherName || "Report"}`,
    pageStyle: PRINT_PAGE_STYLE,
  });

  const handlePrintReport = async () => {
    if (!canPrint) return;

    setPrintedAt(formatPrintedAt(language || "en"));

    // Wait for React to render the updated print timestamp.
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve());
      });
    });

    handlePrint();
  };

  // --------------------------------------------------
  // Method translations
  // --------------------------------------------------

  const getMethodLabel = (methodValue: unknown) => {
    const method = String(methodValue ?? "").toUpperCase();

    const methodKeys: Record<string, string> = {
      WEB: "teacherReport.methodWeb",
      MANUAL: "teacherReport.methodManual",
      FACE: "teacherReport.methodFace",
      BIOMETRIC: "teacherReport.methodBiometric",
      MOBILE: "teacherReport.methodMobile",
    };

    return methodKeys[method]
      ? t(methodKeys[method])
      : method || "–";
  };

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* PAGE HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("teacherReport.title")}
          </h1>

          <button
            type="button"
            onClick={handlePrintReport}
            disabled={!canPrint}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
          >
            <Printer size={16} aria-hidden="true" />
            {t("teacherReport.print")}
          </button>
        </header>

        {/* FILTERS */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 print:hidden">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SelectField
              id="report-designation"
              label={t("teacherReport.designation")}
              value={selectedDesignation}
              onChange={handleDesignationChange}
              disabled={teachersLoading || teachersError}
              placeholder={t("teacherReport.allDesignations")}
              options={designationOptions}
            />

            <SelectField
              id="report-teacher"
              label={t("teacherReport.teacher")}
              value={selectedTeacher}
              onChange={handleTeacherChange}
              disabled={teachersLoading || teachersError}
              placeholder={
                teachersLoading
                  ? t("teacherReport.loadingTeachers")
                  : t("teacherReport.selectTeacher")
              }
              options={teacherOptions}
            />

            <DateField
              id="report-from"
              label={t("teacherReport.from")}
              value={startDate}
              max={endDate || today}
              onChange={(event) => setStartDate(event.target.value)}
            />

            <DateField
              id="report-to"
              label={t("teacherReport.to")}
              value={endDate}
              min={startDate}
              max={today}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </div>

          {teachersError && (
            <p role="alert" className="mt-3 text-sm text-rose-600">
              {t("teacherReport.emptyError")}
            </p>
          )}

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {!isValidRange ? (
              <p role="alert" className="text-sm text-rose-600">
                {t("teacherReport.invalidRange")}
              </p>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={handleReset}
              className={`self-start text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline sm:self-auto ${FOCUS_RING}`}
            >
              {t("teacherReport.resetFilters")}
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
                  {t("teacherReport.printHeaderLabel")}
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {t("teacherReport.printHeaderTitle")}
                </h2>
              </div>

              {printedAt && (
                <p className="text-[11px] text-slate-500">
                  {t("teacherReport.printed", {
                    date: printedAt,
                  })}
                </p>
              )}
            </div>

            <dl className="mt-4 grid grid-cols-3 gap-4 text-[11px]">
              <PrintField
                label={t("teacherReport.teacher")}
                value={teacherName || "–"}
              />

              <PrintField
                label={t("teacherReport.designation")}
                value={
                  teacherDesignation ||
                  t("teacherReport.noDesignation")
                }
              />

              <PrintField
                label={t("teacherReport.period")}
                value={`${formatDate(startDate, language || "en")} – ${formatDate(endDate, language || "en")}`}
              />
            </dl>

            <p className="mt-3 text-[11px] text-slate-700">
              <span className="font-semibold text-slate-900">
                {t("teacherReport.present")}: {summary.present}
              </span>

              <span className="mx-2 text-slate-300">|</span>

              <span className="font-semibold text-slate-900">
                {t("teacherReport.absent")}: {summary.absent}
              </span>

              <span className="mx-2 text-slate-300">|</span>

              <span className="font-semibold text-slate-900">
                {t("teacherReport.totalRecords")}:{" "}
                {attendanceRecords.length}
              </span>
            </p>
          </div>

          {/* SUMMARY CARDS */}

          <section className="grid grid-cols-1 gap-4 md:grid-cols-3 print:hidden">
            <TeacherInfoCard
              name={teacherName}
              designation={teacherDesignation}
              hasTeacher={Boolean(teacher)}
              t={t}
            />

            <StatCard
              label={t("teacherReport.present")}
              value={summary.present}
              icon={CheckCircle2}
              iconClass="bg-emerald-50 text-emerald-600"
            />

            <StatCard
              label={t("teacherReport.absent")}
              value={summary.absent}
              icon={XCircle}
              iconClass="bg-rose-50 text-rose-600"
            />
          </section>

          {/* ATTENDANCE HISTORY */}

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 print:hidden">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("teacherReport.attendanceHistory")}
              </h2>

              {selectedTeacher && attendanceRecords.length > 0 && (
                <span className="text-sm text-slate-500 tabular-nums">
                  {attendanceRecords.length}{" "}
                  {attendanceRecords.length === 1
                    ? t("teacherReport.record")
                    : t("teacherReport.records")}
                </span>
              )}
            </div>

            <div className="overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[800px] border-collapse text-left text-sm print:min-w-0">
                <caption className="sr-only">
                  {t("teacherReport.caption")}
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
                      "colNo",
                      "colDate",
                      "colCheckIn",
                      "colCheckOut",
                      "colStatus",
                      "colMethod",
                      "colConfidence",
                    ].map((key) => (
                      <th
                        key={key}
                        scope="col"
                        className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 print:px-2 print:py-2 print:text-[10px] print:text-slate-700"
                      >
                        {t(`teacherReport.${key}`)}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 print:divide-slate-200">
                  {isTableLoading &&
                  selectedTeacher &&
                  isValidRange ? (
                    <EmptyRow
                      message={t("teacherReport.loadingAttendance")}
                    />
                  ) : attendanceRecords.length === 0 ||
                    !selectedTeacher ||
                    !isValidRange ||
                    isError ? (
                    <EmptyRow message={emptyMessage} />
                  ) : (
                    attendanceRecords.map((record, index) => {
                      const recordDate =
                        record.attendanceDate ?? record.date;

                      return (
                        <tr
                          key={
                            record.id ??
                            `${recordDate ?? "attendance"}-${index}`
                          }
                          className="transition-colors duration-150 hover:bg-slate-50 print:hover:bg-transparent"
                        >
                          <td className="px-5 py-3.5 tabular-nums text-slate-400 print:px-2 print:py-2 print:text-slate-700">
                            {String(index + 1).padStart(2, "0")}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900 print:whitespace-normal print:px-2 print:py-2">
                            {formatDate(recordDate, language || "en")}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 tabular-nums print:whitespace-normal print:px-2 print:py-2 print:text-slate-900">
                            {formatTime(
                              record.checkInTime,
                              language || "en",
                            )}
                          </td>

                          <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 tabular-nums print:whitespace-normal print:px-2 print:py-2 print:text-slate-900">
                            {formatTime(
                              record.checkOutTime,
                              language || "en",
                            )}
                          </td>

                          <td className="px-5 py-3.5 print:px-2 print:py-2">
                            <StatusBadge
                              status={record.status}
                              t={t}
                            />
                          </td>

                          <td className="px-5 py-3.5 text-slate-600 print:px-2 print:py-2 print:text-slate-900">
                            {getMethodLabel(record.method)}
                          </td>

                          <td className="px-5 py-3.5 tabular-nums text-slate-700 print:px-2 print:py-2 print:text-slate-900">
                            {getConfidence(record.confidence)}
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

          <div className="mt-14 hidden grid-cols-2 gap-16 print:grid">
            <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
              {t("teacherReport.headTeacher")}
            </div>

            <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
              {t("teacherReport.authorisedSignature")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
