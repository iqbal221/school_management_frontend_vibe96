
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
// import { useStudentsQuery } from "@/redux/api/studentApi";
// import { useGetStudentAttendanceQuery } from "@/redux/api/attendance/studentAttendanceApi";

// // --------------------------------------------------
// // Constants
// // --------------------------------------------------

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const CONTROL_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// const CLASS_ORDER = [
//   "One",
//   "Two",
//   "Three",
//   "Four",
//   "Five",
//   "Six",
//   "Seven",
//   "Eight",
//   "Nine",
//   "Ten",
// ];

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

// const extractStudents = (response: any): any[] =>
//   firstArray(response, response?.students, response?.data);

// const extractAttendance = (response: any): any[] =>
//   firstArray(
//     response,
//     response?.data,
//     response?.attendance,
//     response?.attendances,
//   );

// const getStudentName = (student: any) =>
//   student?.name?.trim() ||
//   student?.studentName?.trim() ||
//   `${student?.firstName ?? ""} ${student?.lastName ?? ""}`.trim() ||
//   "Unknown student";

// const getStudentRoll = (student: any) =>
//   String(student?.roll ?? student?.rollNumber ?? "");

// const getStudentClass = (student: any) =>
//   String(student?.admission ?? student?.className ?? student?.class?.name ?? "");

// const normalizeStatus = (status: unknown) =>
//   String(status ?? "").trim().toUpperCase();

// const sortClasses = (classes: string[]) =>
//   [...classes].sort((a, b) => {
//     const ai = CLASS_ORDER.indexOf(a);
//     const bi = CLASS_ORDER.indexOf(b);
//     return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
//   });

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

// const StudentInfoCard = ({
//   name,
//   roll,
//   className,
//   hasStudent,
// }: {
//   name: string;
//   roll: string;
//   className: string;
//   hasStudent: boolean;
// }) => (
//   <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//     <div
//       aria-hidden="true"
//       className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
//     >
//       {hasStudent ? name.charAt(0).toUpperCase() || "?" : "?"}
//     </div>

//     <div className="min-w-0">


//       {hasStudent ? (
//         <>
//           <h2 className="mt-1 truncate text-base font-semibold text-slate-900">
//             {name}
//           </h2>
//           <p className="mt-0.5 text-sm text-slate-500">
//             Roll {roll || "–"}
//             <span className="mx-2 text-slate-300">·</span>
//             Class {className || "–"}
//           </p>
//         </>
//       ) : (
//         <p className="mt-1 text-sm text-slate-400">No student selected</p>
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
//         className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset print:bg-transparent print:px-0 print:py-0 print:font-semibold print:ring-0 ${isPresent
//             ? "bg-emerald-50 text-emerald-700 ring-emerald-200 print:text-emerald-800"
//             : "bg-rose-50 text-rose-700 ring-rose-200 print:text-rose-800"
//           }`}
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

// export default function IndividualStudentReportPage() {
//   const printRef = useRef<HTMLDivElement>(null);

//   const today = useMemo(() => toIsoDate(new Date()), []);
//   const firstDayOfMonth = useMemo(() => {
//     const now = new Date();
//     return toIsoDate(new Date(now.getFullYear(), now.getMonth(), 1));
//   }, []);

//   const [selectedStudent, setSelectedStudent] = useState("");
//   const [selectedRoll, setSelectedRoll] = useState("");
//   const [selectedClass, setSelectedClass] = useState("");
//   const [startDate, setStartDate] = useState(firstDayOfMonth);
//   const [endDate, setEndDate] = useState(today);
//   const [printedAt, setPrintedAt] = useState("");

//   // --------------------------------------------------
//   // Students
//   // --------------------------------------------------

//   const { data: studentsResponse, isLoading: studentsLoading } =
//     useStudentsQuery({});

//   const students: any[] = useMemo(
//     () => extractStudents(studentsResponse),
//     [studentsResponse],
//   );

//   const studentOptions = useMemo<SelectOption[]>(
//     () =>
//       students
//         .map((s) => ({ value: String(s.id), label: getStudentName(s) }))
//         .sort((a, b) => a.label.localeCompare(b.label)),
//     [students],
//   );

//   const rollOptions = useMemo(
//     () =>
//       Array.from(new Set(students.map(getStudentRoll).filter(Boolean))).sort(
//         (a, b) => a.localeCompare(b, undefined, { numeric: true }),
//       ),
//     [students],
//   );

//   const classOptions = useMemo(
//     () =>
//       sortClasses(
//         Array.from(new Set(students.map(getStudentClass).filter(Boolean))),
//       ),
//     [students],
//   );

//   const student = useMemo(
//     () => students.find((s) => String(s.id) === selectedStudent),
//     [students, selectedStudent],
//   );

//   // --------------------------------------------------
//   // Filter synchronisation
//   // Name, roll and class narrow each other, so picking one fills the others.
//   // --------------------------------------------------

//   const handleStudentChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const id = e.target.value;
//     const match = students.find((s) => String(s.id) === id);

//     setSelectedStudent(id);
//     setSelectedRoll(match ? getStudentRoll(match) : "");
//     setSelectedClass(match ? getStudentClass(match) : "");
//   };

//   const handleRollChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const roll = e.target.value;
//     setSelectedRoll(roll);

//     const match = students.find(
//       (s) =>
//         getStudentRoll(s) === roll &&
//         (!selectedClass || getStudentClass(s) === selectedClass),
//     );

//     setSelectedStudent(match ? String(match.id) : "");
//     setSelectedClass(match ? getStudentClass(match) : "");
//   };

//   const handleClassChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const className = e.target.value;
//     setSelectedClass(className);

//     if (!className) {
//       setSelectedStudent("");
//       setSelectedRoll("");
//       return;
//     }

//     const match = students.find(
//       (s) =>
//         getStudentClass(s) === className &&
//         (!selectedRoll || getStudentRoll(s) === selectedRoll),
//     );

//     setSelectedStudent(match ? String(match.id) : "");
//     setSelectedRoll(match ? getStudentRoll(match) : "");
//   };

//   const handleReset = () => {
//     setSelectedStudent("");
//     setSelectedRoll("");
//     setSelectedClass("");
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
//   } = useGetStudentAttendanceQuery(
//     { studentId: selectedStudent, startDate, endDate },
//     { skip: !selectedStudent || !isValidRange },
//   );

//   const attendanceRecords = useMemo(() => {
//     const all = extractAttendance(attendanceResponse);

//     return all
//       .filter((record) => {
//         const recordStudentId = record.studentId ?? record.student?.id;
//         return String(recordStudentId ?? "") === selectedStudent;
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
//   }, [attendanceResponse, selectedStudent, startDate, endDate]);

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

//   const studentName = student ? getStudentName(student) : "";

//   const canPrint =
//     Boolean(selectedStudent) &&
//     isValidRange &&
//     attendanceRecords.length > 0 &&
//     !attendanceLoading &&
//     !isFetching &&
//     !isError;

//   // Waits two frames after the timestamp is set, so the print header
//   // has rendered before the page is captured.
//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: `Student-Attendance-${studentName || "Report"}`,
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

//   const emptyMessage = !selectedStudent
//     ? "Select a student to view their attendance."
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
//             Student report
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
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
//             <SelectField
//               id="report-student"
//               label="Student"
//               value={selectedStudent}
//               onChange={handleStudentChange}
//               disabled={studentsLoading}
//               placeholder={studentsLoading ? "Loading…" : "Select student"}
//               options={studentOptions}
//             />

//             <SelectField
//               id="report-roll"
//               label="Roll number"
//               value={selectedRoll}
//               onChange={handleRollChange}
//               disabled={studentsLoading}
//               placeholder="Select roll"
//               options={rollOptions.map((roll) => ({ value: roll, label: roll }))}
//             />

//             <SelectField
//               id="report-class"
//               label="Class"
//               value={selectedClass}
//               onChange={handleClassChange}
//               disabled={studentsLoading}
//               placeholder="Select class"
//               options={classOptions.map((c) => ({ value: c, label: `Class ${c}` }))}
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
//                   Student attendance
//                 </h2>
//               </div>

//               {printedAt && (
//                 <p className="text-[11px] text-slate-500">
//                   Printed {printedAt}
//                 </p>
//               )}
//             </div>

//             <dl className="mt-4 grid grid-cols-4 gap-4 text-[11px]">
//               <PrintField label="Student" value={studentName || "–"} />
//               <PrintField
//                 label="Roll"
//                 value={student ? getStudentRoll(student) || "–" : "–"}
//               />
//               <PrintField
//                 label="Class"
//                 value={student ? getStudentClass(student) || "–" : "–"}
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
//             <StudentInfoCard
//               name={studentName}
//               roll={student ? getStudentRoll(student) : ""}
//               className={student ? getStudentClass(student) : ""}
//               hasStudent={Boolean(student)}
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

//               {selectedStudent && attendanceRecords.length > 0 && (
//                 <span className="text-sm text-slate-500 tabular-nums">
//                   {attendanceRecords.length}{" "}
//                   {attendanceRecords.length === 1 ? "record" : "records"}
//                 </span>
//               )}
//             </div>

//             <div className="overflow-x-auto print:overflow-visible">
//               <table className="w-full min-w-[800px] border-collapse text-left text-sm print:min-w-0">
//                 <caption className="sr-only">Attendance history for the selected student</caption>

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
//                   {isTableLoading && selectedStudent && isValidRange ? (
//                     <EmptyRow message="Loading attendance…" />
//                   ) : attendanceRecords.length === 0 || !selectedStudent || !isValidRange || isError ? (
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
//               Class teacher
//             </div>
//             <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
//               Principal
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

import { useLocale } from "@/components/common/locale-provider";
import { useStudentsQuery } from "@/redux/api/studentApi";
import { useGetStudentAttendanceQuery } from "@/redux/api/attendance/studentAttendanceApi";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const CLASS_ORDER = [
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
];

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
      padding: 8px !important;
      font-size: 11px !important;
      border-bottom: 1px solid #cbd5e1 !important;
      overflow-wrap: anywhere;
    }

    th {
      background: #f1f5f9 !important;
      font-weight: 700 !important;
    }
  }
`;

// --------------------------------------------------
// Types
// --------------------------------------------------

type SelectOption = {
  value: string;
  label: string;
};

type AttendanceRecord = {
  id?: string | number;
  studentId?: string | number;
  student?: {
    id?: string | number;
  };
  attendanceDate?: string;
  date?: string;
  status?: string;
};

type StudentRecord = {
  id?: string | number;
  name?: string;
  studentName?: string;
  firstName?: string;
  lastName?: string;
  roll?: string | number;
  rollNumber?: string | number;
  className?: string;
  class?: {
    name?: string;
  };
};

// --------------------------------------------------
// General helpers
// --------------------------------------------------

const pad = (value: number) => String(value).padStart(2, "0");

const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const getToday = () => toIsoDate(new Date());

const getFirstDayOfMonth = () => {
  const now = new Date();
  return toIsoDate(new Date(now.getFullYear(), now.getMonth(), 1));
};

const isObject = (value: unknown): value is Record<string, any> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Extract arrays from common RTK Query/API response structures.
 *
 * Supported examples:
 * response
 * response.data
 * response.students
 * response.data.students
 * response.data.data.students
 */
const extractArray = (
  response: unknown,
  keys: string[],
): any[] => {
  const candidates: unknown[] = [response];
  const visited = new Set<unknown>();

  while (candidates.length) {
    const current = candidates.shift();

    if (!isObject(current) || visited.has(current)) continue;

    visited.add(current);

    for (const key of keys) {
      const value = current[key];

      if (Array.isArray(value)) {
        return value;
      }

      if (isObject(value)) {
        candidates.push(value);
      }
    }

    if (isObject(current.data)) {
      candidates.push(current.data);
    }

    if (isObject(current.result)) {
      candidates.push(current.result);
    }
  }

  return [];
};

const extractStudents = (response: unknown): StudentRecord[] =>
  extractArray(response, ["students", "student", "data"]) as StudentRecord[];

const extractAttendance = (response: unknown): AttendanceRecord[] =>
  extractArray(response, [
    "attendances",
    "attendance",
    "records",
    "data",
  ]) as AttendanceRecord[];

const getStudentName = (student?: StudentRecord) => {
  if (!student) return "";

  const fullName =
    `${student.firstName ?? ""} ${student.lastName ?? ""}`.trim();

  return (
    student.name?.trim() ||
    student.studentName?.trim() ||
    fullName ||
    "Unknown student"
  );
};

const getStudentRoll = (student?: StudentRecord) =>
  student
    ? String(student.roll ?? student.rollNumber ?? "")
    : "";

const getStudentClass = (student?: StudentRecord) =>
  student
    ? String(student.className ?? student.class?.name ?? "")
    : "";

const normalizeStatus = (status: unknown) =>
  String(status ?? "").trim().toUpperCase();

const sortClasses = (classes: string[]) =>
  [...classes].sort((a, b) => {
    const ai = CLASS_ORDER.indexOf(a);
    const bi = CLASS_ORDER.indexOf(b);

    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;

    return a.localeCompare(b, undefined, { numeric: true });
  });

const getRecordDate = (record: AttendanceRecord) =>
  String(record.attendanceDate ?? record.date ?? "").slice(0, 10);

/**
 * Parse a date-only value at local noon to avoid timezone date shifts.
 */
const formatDate = (value: string | undefined, language: string) => {
  if (!value) return "–";

  const datePart = String(value).slice(0, 10);
  const parsed = new Date(`${datePart}T12:00:00`);

  if (Number.isNaN(parsed.getTime())) return datePart;

  try {
    return new Intl.DateTimeFormat(language || "en", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsed);
  } catch {
    return new Intl.DateTimeFormat("en", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsed);
  }
};

const formatPrintedDate = (date: Date, language: string) => {
  try {
    return new Intl.DateTimeFormat(language || "en", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  }
};

// --------------------------------------------------
// Small UI components
// --------------------------------------------------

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

const StudentInfoCard = ({
  name,
  roll,
  className,
  hasStudent,
  noStudentLabel,
  rollLabel,
  classLabel,
}: {
  name: string;
  roll: string;
  className: string;
  hasStudent: boolean;
  noStudentLabel: string;
  rollLabel: string;
  classLabel: string;
}) => (
  <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600"
    >
      {hasStudent ? name.charAt(0).toUpperCase() || "?" : "?"}
    </div>

    <div className="min-w-0">
      {hasStudent ? (
        <>
          <h2 className="truncate text-base font-semibold text-slate-900">
            {name}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {rollLabel}: {roll || "–"}
            <span className="mx-2 text-slate-300">·</span>
            {classLabel}: {className || "–"}
          </p>
        </>
      ) : (
        <p className="text-sm text-slate-400">{noStudentLabel}</p>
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
  presentLabel,
  absentLabel,
}: {
  status?: string;
  presentLabel: string;
  absentLabel: string;
}) => {
  const normalized = normalizeStatus(status);

  if (normalized === "PRESENT") {
    return (
      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200 print:bg-transparent print:px-0 print:py-0 print:font-semibold print:text-emerald-800 print:ring-0">
        {presentLabel}
      </span>
    );
  }

  if (normalized === "ABSENT") {
    return (
      <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-200 print:bg-transparent print:px-0 print:py-0 print:font-semibold print:text-rose-800 print:ring-0">
        {absentLabel}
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
  <div className="min-w-0">
    <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
      {label}
    </dt>

    <dd className="mt-0.5 break-words font-semibold text-slate-900">
      {value}
    </dd>
  </div>
);

const EmptyRow = ({ message }: { message: string }) => (
  <tr>
    <td colSpan={3} className="px-6 py-14 text-center">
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

export default function IndividualStudentReportPage() {
  const { t, language } = useLocale();

  const printRef = useRef<HTMLDivElement>(null);

  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedRoll, setSelectedRoll] = useState("");
  const [selectedClass, setSelectedClass] = useState("");

  const [startDate, setStartDate] = useState(getFirstDayOfMonth);
  const [endDate, setEndDate] = useState(getToday);
  const [printedAt, setPrintedAt] = useState("");

  // --------------------------------------------------
  // Translation helper
  // --------------------------------------------------

  const translate = (
    key: string,
    replacements?: Record<string, string | number>,
  ) => {
    let result = t(`studentReport.${key}`);

    if (replacements) {
      Object.entries(replacements).forEach(([placeholder, value]) => {
        result = result.replaceAll(`{${placeholder}}`, String(value));
      });
    }

    return result;
  };

  // --------------------------------------------------
  // Students
  // --------------------------------------------------

  const {
    data: studentsResponse,
    isLoading: studentsLoading,
    isError: studentsError,
  } = useStudentsQuery({});

  const students = useMemo(
    () => extractStudents(studentsResponse),
    [studentsResponse],
  );

  const studentOptions = useMemo<SelectOption[]>(
    () =>
      students
        .filter((student) => student.id != null)
        .map((student) => ({
          value: String(student.id),
          label: getStudentName(student),
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [students],
  );

  const rollOptions = useMemo<SelectOption[]>(
    () =>
      Array.from(
        new Set(students.map(getStudentRoll).filter(Boolean)),
      )
        .sort((a, b) =>
          a.localeCompare(b, undefined, { numeric: true }),
        )
        .map((roll) => ({
          value: roll,
          label: roll,
        })),
    [students],
  );

  const classOptions = useMemo<SelectOption[]>(
    () =>
      sortClasses(
        Array.from(
          new Set(students.map(getStudentClass).filter(Boolean)),
        ),
      ).map((className) => ({
        value: className,
        label: translate("classShort", { name: className }),
      })),
    [students, language],
  );

  const student = useMemo(
    () =>
      students.find(
        (item) => String(item.id) === selectedStudent,
      ),
    [students, selectedStudent],
  );

  // --------------------------------------------------
  // Filter handlers
  // --------------------------------------------------

  const handleStudentChange = (
    e: ChangeEvent<HTMLSelectElement>,
  ) => {
    const id = e.target.value;

    const match = students.find(
      (item) => String(item.id) === id,
    );

    setSelectedStudent(id);
    setSelectedRoll(match ? getStudentRoll(match) : "");
    setSelectedClass(match ? getStudentClass(match) : "");
  };

  const handleRollChange = (
    e: ChangeEvent<HTMLSelectElement>,
  ) => {
    const roll = e.target.value;

    setSelectedRoll(roll);

    if (!roll) {
      setSelectedStudent("");
      return;
    }

    const match = students.find(
      (item) =>
        getStudentRoll(item) === roll &&
        (!selectedClass ||
          getStudentClass(item) === selectedClass),
    );

    setSelectedStudent(match?.id != null ? String(match.id) : "");

    if (match) {
      setSelectedClass(getStudentClass(match));
    }
  };

  const handleClassChange = (
    e: ChangeEvent<HTMLSelectElement>,
  ) => {
    const className = e.target.value;

    setSelectedClass(className);

    if (!className) {
      setSelectedStudent("");
      setSelectedRoll("");
      return;
    }

    const match = students.find(
      (item) =>
        getStudentClass(item) === className &&
        (!selectedRoll ||
          getStudentRoll(item) === selectedRoll),
    );

    setSelectedStudent(match?.id != null ? String(match.id) : "");

    if (match) {
      setSelectedRoll(getStudentRoll(match));
    } else {
      setSelectedRoll("");
    }
  };

  const handleReset = () => {
    setSelectedStudent("");
    setSelectedRoll("");
    setSelectedClass("");
    setStartDate(getFirstDayOfMonth());
    setEndDate(getToday());
    setPrintedAt("");
  };

  // --------------------------------------------------
  // Date validation
  // --------------------------------------------------

  const isValidRange =
    Boolean(startDate && endDate) && startDate <= endDate;

  // --------------------------------------------------
  // Attendance
  // --------------------------------------------------

  const {
    data: attendanceResponse,
    isLoading: attendanceLoading,
    isFetching,
    isError: attendanceError,
  } = useGetStudentAttendanceQuery(
    {
      studentId: selectedStudent,
      startDate,
      endDate,
    },
    {
      skip: !selectedStudent || !isValidRange,
    },
  );

  const attendanceRecords = useMemo(() => {
    if (!selectedStudent || !isValidRange) return [];

    return extractAttendance(attendanceResponse)
      .filter((record) => {
        const recordStudentId =
          record.studentId ?? record.student?.id;

        // The endpoint is already queried for the selected student.
        // Only reject a record when it explicitly belongs to another student.
        return (
          recordStudentId == null ||
          String(recordStudentId) === selectedStudent
        );
      })
      .filter((record) => {
        const day = getRecordDate(record);

        return (
          Boolean(day) &&
          day >= startDate &&
          day <= endDate
        );
      })
      .sort((a, b) =>
        getRecordDate(b).localeCompare(getRecordDate(a)),
      );
  }, [
    attendanceResponse,
    selectedStudent,
    startDate,
    endDate,
    isValidRange,
  ]);

  const summary = useMemo(() => {
    let present = 0;
    let absent = 0;

    attendanceRecords.forEach((record) => {
      const status = normalizeStatus(record.status);

      if (status === "PRESENT") present += 1;
      if (status === "ABSENT") absent += 1;
    });

    return {
      present,
      absent,
      total: attendanceRecords.length,
    };
  }, [attendanceRecords]);

  // --------------------------------------------------
  // Display values
  // --------------------------------------------------

  const studentName = student
    ? getStudentName(student)
    : "";

  const studentRoll = getStudentRoll(student);
  const studentClass = getStudentClass(student);

  const isTableLoading =
    attendanceLoading || isFetching;

  const canPrint =
    Boolean(selectedStudent) &&
    isValidRange &&
    attendanceRecords.length > 0 &&
    !isTableLoading &&
    !attendanceError;

  const emptyMessage = !selectedStudent
    ? translate("selectStudentToView")
    : !isValidRange
      ? translate("chooseValidRange")
      : attendanceError
        ? translate("attendanceLoadError")
        : translate("noRecordsForPeriod");

  // --------------------------------------------------
  // Printing
  // --------------------------------------------------

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Student-Attendance-${studentName || "Report"}`,
    pageStyle: PRINT_PAGE_STYLE,
  });

  const handlePrintReport = async () => {
    if (!canPrint) return;

    setPrintedAt(formatPrintedDate(new Date(), language));

    // Allow React to render the print timestamp before printing.
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve());
      });
    });

    handlePrint();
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
            {translate("title")}
          </h1>

          <button
            type="button"
            onClick={handlePrintReport}
            disabled={!canPrint}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
          >
            <Printer size={16} aria-hidden="true" />
            {translate("printReport")}
          </button>
        </header>

        {/* FILTERS */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 print:hidden">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <SelectField
              id="report-student"
              label={translate("student")}
              value={selectedStudent}
              onChange={handleStudentChange}
              disabled={studentsLoading || studentsError}
              placeholder={
                studentsLoading
                  ? translate("loadingStudents")
                  : translate("selectStudent")
              }
              options={studentOptions}
            />

            <SelectField
              id="report-roll"
              label={translate("roll")}
              value={selectedRoll}
              onChange={handleRollChange}
              disabled={studentsLoading || studentsError}
              placeholder={translate("selectRoll")}
              options={rollOptions}
            />

            <SelectField
              id="report-class"
              label={translate("class")}
              value={selectedClass}
              onChange={handleClassChange}
              disabled={studentsLoading || studentsError}
              placeholder={translate("selectClass")}
              options={classOptions}
            />

            <DateField
              id="report-from"
              label={translate("from")}
              value={startDate}
              max={endDate || getToday()}
              onChange={(e) => setStartDate(e.target.value)}
            />

            <DateField
              id="report-to"
              label={translate("to")}
              value={endDate}
              min={startDate}
              max={getToday()}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {!isValidRange && (
                <p role="alert" className="text-sm text-rose-600">
                  {translate("invalidRange")}
                </p>
              )}

              {studentsError && (
                <p role="alert" className="text-sm text-rose-600">
                  {translate("attendanceLoadError")}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className={`self-start text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline sm:self-auto ${FOCUS_RING}`}
            >
              {translate("resetFilters")}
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
                  {translate("printHeaderLabel")}
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {translate("printHeaderTitle")}
                </h2>
              </div>

              {printedAt && (
                <p className="text-right text-[11px] text-slate-500">
                  {translate("printedAt", { date: printedAt })}
                </p>
              )}
            </div>

            <dl className="mt-4 grid grid-cols-4 gap-4 text-[11px]">
              <PrintField
                label={translate("student")}
                value={studentName || "–"}
              />

              <PrintField
                label={translate("rollShort")}
                value={studentRoll || "–"}
              />

              <PrintField
                label={translate("class")}
                value={
                  studentClass
                    ? translate("classShort", { name: studentClass })
                    : "–"
                }
              />

              <PrintField
                label={translate("period")}
                value={`${formatDate(startDate, language)} – ${formatDate(endDate, language)}`}
              />
            </dl>

            <p className="mt-3 text-[11px] text-slate-700">
              <span className="font-semibold text-emerald-800">
                {translate("present")}: {summary.present}
              </span>

              <span className="mx-2 text-slate-300">|</span>

              <span className="font-semibold text-rose-800">
                {translate("absent")}: {summary.absent}
              </span>

              <span className="mx-2 text-slate-300">|</span>

              <span className="font-semibold text-slate-900">
                {translate("totalRecords", {
                  count: summary.total,
                })}
              </span>
            </p>
          </div>

          {/* SUMMARY CARDS */}

          <section className="grid grid-cols-1 gap-4 md:grid-cols-3 print:hidden">
            <StudentInfoCard
              name={studentName}
              roll={studentRoll}
              className={studentClass}
              hasStudent={Boolean(student)}
              noStudentLabel={translate("noStudentSelected")}
              rollLabel={translate("rollShort")}
              classLabel={translate("class")}
            />

            <StatCard
              label={translate("present")}
              value={summary.present}
              icon={CheckCircle2}
              iconClass="bg-emerald-50 text-emerald-600"
            />

            <StatCard
              label={translate("absent")}
              value={summary.absent}
              icon={XCircle}
              iconClass="bg-rose-50 text-rose-600"
            />
          </section>

          {/* ATTENDANCE HISTORY */}

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm print:overflow-visible print:rounded-none print:border-0 print:shadow-none">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 print:hidden">
              <h2 className="text-sm font-semibold text-slate-900">
                {translate("attendanceHistory")}
              </h2>

              {selectedStudent && attendanceRecords.length > 0 && (
                <span className="text-sm text-slate-500 tabular-nums">
                  {attendanceRecords.length}{" "}
                  {attendanceRecords.length === 1
                    ? translate("record")
                    : translate("records")}
                </span>
              )}
            </div>

            <div className="overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm print:min-w-0">
                <caption className="sr-only">
                  {translate("attendanceHistory")}
                </caption>

                <colgroup>
                  <col className="w-[15%]" />
                  <col className="w-[45%]" />
                  <col className="w-[40%]" />
                </colgroup>

                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 print:border-slate-400 print:bg-slate-100">
                    {[
                      translate("colNo"),
                      translate("colDate"),
                      translate("colStatus"),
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
                  selectedStudent &&
                  isValidRange ? (
                    <EmptyRow
                      message={translate("loadingAttendance")}
                    />
                  ) : attendanceRecords.length === 0 ||
                    !selectedStudent ||
                    !isValidRange ||
                    attendanceError ? (
                    <EmptyRow message={emptyMessage} />
                  ) : (
                    attendanceRecords.map((record, index) => (
                      <tr
                        key={
                          record.id ??
                          `${getRecordDate(record)}-${index}`
                        }
                        className="transition-colors duration-150 hover:bg-slate-50 print:hover:bg-transparent"
                      >
                        <td className="px-5 py-3.5 tabular-nums text-slate-400 print:px-2 print:py-2 print:text-slate-700">
                          {String(index + 1).padStart(2, "0")}
                        </td>

                        <td className="whitespace-nowrap px-5 py-3.5 font-medium text-slate-900 print:whitespace-normal print:px-2 print:py-2">
                          {formatDate(
                            record.attendanceDate ?? record.date,
                            language,
                          )}
                        </td>

                        <td className="px-5 py-3.5 print:px-2 print:py-2">
                          <StatusBadge
                            status={record.status}
                            presentLabel={translate("present")}
                            absentLabel={translate("absent")}
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* PRINT FOOTER */}

          <div className="mt-14 hidden grid-cols-2 gap-16 print:grid">
            <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
              {translate("classTeacher")}
            </div>

            <div className="border-t border-slate-700 pt-2 text-center text-[11px] text-slate-700">
              {translate("principal")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
