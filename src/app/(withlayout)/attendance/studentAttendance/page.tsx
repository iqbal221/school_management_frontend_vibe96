// // "use client";

// // import { useMemo, useState, type ChangeEvent } from "react";
// // import { Check, RefreshCw, Save } from "lucide-react";
// // import { toast } from "react-toastify";
// // import {
// //   useCreateStudentAttendanceMutation,
// //   useGetStudentAttendanceQuery,
// // } from "@/redux/api/attendance/studentAttendanceApi";
// // import { useStudentsQuery } from "@/redux/api/studentApi";

// // /* =========================================================
// //    TYPES
// // ========================================================= */

// // type ManualStatus = "PRESENT" | "ABSENT";

// // // Derived from the mutation itself, so `method` and the other fields are
// // // checked against the API's own types.
// // type CreateAttendancePayload = Parameters<
// //   ReturnType<typeof useCreateStudentAttendanceMutation>[0]
// // >[0];

// // type StudentRecord = {
// //   id: string;
// //   admission?: string | number | null;
// //   name?: string | null;
// //   studentName?: string | null;
// //   firstName?: string | null;
// //   lastName?: string | null;
// //   roll?: string | number | null;
// //   rollNumber?: string | number | null;
// // };

// // type AttendanceRecord = {
// //   studentId: string | number;
// //   status: string;
// //   method?: string | null;
// // };

// // /* =========================================================
// //    CONSTANTS
// // ========================================================= */

// // const CLASS_ORDER = [
// //   "One",
// //   "Two",
// //   "Three",
// //   "Four",
// //   "Five",
// //   "Six",
// //   "Seven",
// //   "Eight",
// //   "Nine",
// //   "Ten",
// // ];

// // const STUDENTS_QUERY = { limit: 10000, page: 1, sortBy: "", sortOrder: "" };

// // const FOCUS_RING =
// //   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// // const CONTROL_CLASS =
// //   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// // const ROW_SELECT_CLASS =
// //   "h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// // // The method sent with every attendance entry from this page.
// // // If TypeScript reports an error on this line, replace it with one of the
// // // exact values listed in AttendanceMethodType.
// // const ATTENDANCE_METHOD = "MANUAL";

// // /* =========================================================
// //    HELPERS
// // ========================================================= */

// // const pad = (value: number) => String(value).padStart(2, "0");

// // // Local calendar date. toISOString() returns UTC, which can be the previous
// // // day for early-morning hours in Bangladesh.
// // const getLocalToday = () => {
// //   const now = new Date();
// //   return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
// // };

// // const isManualStatus = (value: string): value is ManualStatus =>
// //   value === "PRESENT" || value === "ABSENT";

// // const getStudentName = (student: StudentRecord) =>
// //   student.name ||
// //   student.studentName ||
// //   `${student.firstName ?? ""} ${student.lastName ?? ""}`.trim() ||
// //   "Unknown student";

// // const getRoll = (student: StudentRecord) => student.roll ?? student.rollNumber;

// // const formatMethod = (method?: string | null) =>
// //   method ? method.charAt(0) + method.slice(1).toLowerCase() : "";

// // const sortClasses = (classes: string[]) =>
// //   [...classes].sort((a, b) => {
// //     const ai = CLASS_ORDER.indexOf(a);
// //     const bi = CLASS_ORDER.indexOf(b);
// //     return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
// //   });

// // /* =========================================================
// //    SMALL COMPONENTS
// // ========================================================= */

// // const StatusBadge = ({ status }: { status: string }) => {
// //   const isPresent = status === "PRESENT";

// //   return (
// //     <span
// //       className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
// //         isPresent
// //           ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
// //           : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200"
// //       }`}
// //     >
// //       {isPresent ? "Present" : "Absent"}
// //     </span>
// //   );
// // };

// // /* =========================================================
// //    PAGE
// // ========================================================= */

// // export default function StudentAttendancePage() {
// //   const today = getLocalToday();

// //   const [date, setDate] = useState(today);
// //   const [selectedClass, setSelectedClass] = useState("");
// //   // Unsaved status changes, keyed by student id.
// //   const [pendingStatus, setPendingStatus] = useState<
// //     Record<string, ManualStatus>
// //   >({});

// //   /* ---------- Data ---------- */

// //   const {
// //     data: attendanceData,
// //     isFetching,
// //     refetch,
// //   } = useGetStudentAttendanceQuery({ date });

// //   const { data: studentsData, isLoading: studentsLoading } =
// //     useStudentsQuery(STUDENTS_QUERY);

// //   const [createStudentAttendance, { isLoading: saving }] =
// //     useCreateStudentAttendanceMutation();

// //   const attendance = useMemo<AttendanceRecord[]>(
// //     () => (attendanceData ?? []) as AttendanceRecord[],
// //     [attendanceData],
// //   );

// //   const students = useMemo<StudentRecord[]>(
// //     () => (studentsData?.students ?? []) as StudentRecord[],
// //     [studentsData],
// //   );

// //   const classes = useMemo(
// //     () =>
// //       sortClasses(
// //         Array.from(
// //           new Set(
// //             students
// //               .map((student) => student.admission)
// //               .filter((value) => value !== null && value !== undefined && value !== "")
// //               .map(String),
// //           ),
// //         ),
// //       ),
// //     [students],
// //   );

// //   const classStudents = useMemo(
// //     () =>
// //       selectedClass
// //         ? students.filter(
// //             (student) => String(student.admission) === selectedClass,
// //           )
// //         : [],
// //     [students, selectedClass],
// //   );

// //   const attendanceByStudent = useMemo(() => {
// //     const map: Record<string, AttendanceRecord> = {};
// //     attendance.forEach((record) => {
// //       map[String(record.studentId)] = record;
// //     });
// //     return map;
// //   }, [attendance]);

// //   const summary = useMemo(() => {
// //     let present = 0;
// //     let absent = 0;

// //     classStudents.forEach((student) => {
// //       const status = attendanceByStudent[String(student.id)]?.status;
// //       if (status === "PRESENT") present++;
// //       else if (status === "ABSENT") absent++;
// //     });

// //     return { present, absent };
// //   }, [classStudents, attendanceByStudent]);

// //   // Pending change, else saved status, else Present by default.
// //   const statusFor = (student: StudentRecord): ManualStatus => {
// //     const pending = pendingStatus[String(student.id)];
// //     if (pending) return pending;

// //     const saved = attendanceByStudent[String(student.id)]?.status;
// //     return saved && isManualStatus(saved) ? saved : "PRESENT";
// //   };

// //   /* ---------- Actions ---------- */

// //   const buildPayload = (
// //     student: StudentRecord,
// //     status: ManualStatus,
// //   ): CreateAttendancePayload => ({
// //     studentId: student.id,
// //     attendanceDate: date,
// //     status,
// //     method: ATTENDANCE_METHOD,
// //   });

// //   const clearPendingFor = (ids: string[]) => {
// //     setPendingStatus((prev) => {
// //       const next = { ...prev };
// //       ids.forEach((id) => delete next[id]);
// //       return next;
// //     });
// //   };

// //   const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
// //     setDate(e.target.value);
// //     setPendingStatus({});
// //   };

// //   const handleClassChange = (e: ChangeEvent<HTMLSelectElement>) => {
// //     setSelectedClass(e.target.value);
// //     setPendingStatus({});
// //   };

// //   const handleStatusChange = (studentId: string, status: ManualStatus) => {
// //     setPendingStatus((prev) => ({ ...prev, [studentId]: status }));
// //   };

// //   const saveOne = async (student: StudentRecord) => {
// //     try {
// //       await createStudentAttendance(
// //         buildPayload(student, statusFor(student)),
// //       ).unwrap();

// //       toast.success(`Saved attendance for ${getStudentName(student)}.`);
// //       clearPendingFor([String(student.id)]);
// //       await refetch();
// //     } catch (error) {
// //       console.error("Failed to save attendance:", error);
// //       toast.error("Could not save attendance.");
// //     }
// //   };

// //   const saveAll = async () => {
// //     if (classStudents.length === 0) return;

// //     try {
// //       await Promise.all(
// //         classStudents.map((student) =>
// //           createStudentAttendance(
// //             buildPayload(student, statusFor(student)),
// //           ).unwrap(),
// //         ),
// //       );

// //       toast.success(`Attendance saved for ${classStudents.length} students.`);
// //       setPendingStatus({});
// //       await refetch();
// //     } catch (error) {
// //       console.error("Failed to save attendance:", error);
// //       toast.error("Could not save all attendance.");
// //     }
// //   };

// //   /* ---------- UI ---------- */

// //   const hasPendingChanges = Object.keys(pendingStatus).length > 0;

// //   return (
// //     <main className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
// //       <div className="mx-auto w-full max-w-7xl space-y-6">
// //         {/* HEADER */}
// //         <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
// //           <div>
// //             <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
// //               Student attendance
// //             </h1>
// //             <p className="mt-1 text-sm text-slate-500">
// //               Record daily attendance by class.
// //             </p>
// //           </div>

// //           <button
// //             type="button"
// //             onClick={() => refetch()}
// //             disabled={isFetching}
// //             className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
// //           >
// //             <RefreshCw
// //               size={15}
// //               aria-hidden="true"
// //               className={isFetching ? "animate-spin" : ""}
// //             />
// //             Refresh
// //           </button>
// //         </header>

// //         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
// //           {/* FILTERS */}
// //           <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
// //             <div>
// //               <label
// //                 htmlFor="attendance-date"
// //                 className="mb-1.5 block text-sm font-medium text-slate-700"
// //               >
// //                 Date
// //               </label>
// //               <input
// //                 id="attendance-date"
// //                 type="date"
// //                 value={date}
// //                 max={today}
// //                 onChange={handleDateChange}
// //                 className={CONTROL_CLASS}
// //               />
// //             </div>

// //             <div>
// //               <label
// //                 htmlFor="attendance-class"
// //                 className="mb-1.5 block text-sm font-medium text-slate-700"
// //               >
// //                 Class
// //               </label>
// //               <select
// //                 id="attendance-class"
// //                 value={selectedClass}
// //                 onChange={handleClassChange}
// //                 disabled={studentsLoading}
// //                 className={CONTROL_CLASS}
// //               >
// //                 <option value="">Select class</option>
// //                 {classes.map((item) => (
// //                   <option key={item} value={item}>
// //                     Class {item}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>
// //           </div>

// //           {/* TOOLBAR */}
// //           <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
// //             <p className="text-sm text-slate-500">
// //               {selectedClass && (
// //                 <>
// //                   <span className="font-medium text-slate-900">
// //                     {classStudents.length}{" "}
// //                     {classStudents.length === 1 ? "student" : "students"}
// //                   </span>
// //                   <span className="mx-2 text-slate-300">·</span>
// //                   <span className="text-emerald-700">
// //                     {summary.present} present
// //                   </span>
// //                   <span className="mx-2 text-slate-300">·</span>
// //                   <span className="text-rose-700">{summary.absent} absent</span>
// //                   {hasPendingChanges && (
// //                     <>
// //                       <span className="mx-2 text-slate-300">·</span>
// //                       <span className="text-amber-700">Unsaved changes</span>
// //                     </>
// //                   )}
// //                 </>
// //               )}
// //             </p>

// //             <button
// //               type="button"
// //               onClick={saveAll}
// //               disabled={
// //                 saving ||
// //                 studentsLoading ||
// //                 !selectedClass ||
// //                 classStudents.length === 0
// //               }
// //               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
// //             >
// //               <Save size={16} aria-hidden="true" />
// //               {saving ? "Saving…" : "Save all"}
// //             </button>
// //           </div>

// //           {/* TABLE */}
// //           <div className="overflow-x-auto border-t border-slate-200">
// //             <table className="w-full min-w-[640px] border-collapse text-left text-sm">
// //               <caption className="sr-only">
// //                 Attendance for the selected class and date
// //               </caption>

// //               <thead className="bg-slate-50">
// //                 <tr className="border-b border-slate-200">
// //                   <th
// //                     scope="col"
// //                     className="w-16 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
// //                   >
// //                     No.
// //                   </th>
// //                   <th
// //                     scope="col"
// //                     className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
// //                   >
// //                     Student
// //                   </th>
// //                   <th
// //                     scope="col"
// //                     className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
// //                   >
// //                     Saved status
// //                   </th>
// //                   <th
// //                     scope="col"
// //                     className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
// //                   >
// //                     Mark as
// //                   </th>
// //                   <th scope="col" className="px-5 py-3 text-right">
// //                     <span className="sr-only">Actions</span>
// //                   </th>
// //                 </tr>
// //               </thead>

// //               <tbody className="divide-y divide-slate-100">
// //                 {!selectedClass ? (
// //                   <tr>
// //                     <td
// //                       colSpan={5}
// //                       className="px-6 py-14 text-center text-sm text-slate-500"
// //                     >
// //                       Select a class to see its students.
// //                     </td>
// //                   </tr>
// //                 ) : studentsLoading ? (
// //                   <tr>
// //                     <td
// //                       colSpan={5}
// //                       className="px-6 py-14 text-center text-sm text-slate-500"
// //                     >
// //                       Loading students…
// //                     </td>
// //                   </tr>
// //                 ) : classStudents.length === 0 ? (
// //                   <tr>
// //                     <td
// //                       colSpan={5}
// //                       className="px-6 py-14 text-center text-sm text-slate-500"
// //                     >
// //                       No students in this class.
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   classStudents.map((student, index) => {
// //                     const saved = attendanceByStudent[String(student.id)];
// //                     const roll = getRoll(student);
// //                     const name = getStudentName(student);
// //                     const isPending = String(student.id) in pendingStatus;

// //                     return (
// //                       <tr
// //                         key={student.id}
// //                         className="transition-colors duration-150 hover:bg-slate-50"
// //                       >
// //                         <td className="px-5 py-3.5 tabular-nums text-slate-400">
// //                           {String(index + 1).padStart(2, "0")}
// //                         </td>

// //                         <td className="px-5 py-3.5">
// //                           <p className="font-medium text-slate-900">{name}</p>
// //                           {roll && (
// //                             <p className="text-xs text-slate-500">Roll {roll}</p>
// //                           )}
// //                         </td>

// //                         <td className="px-5 py-3.5">
// //                           {saved ? (
// //                             <div className="space-y-1">
// //                               <StatusBadge status={saved.status} />
// //                               {saved.method && (
// //                                 <p className="text-xs text-slate-400">
// //                                   {formatMethod(saved.method)}
// //                                 </p>
// //                               )}
// //                             </div>
// //                           ) : (
// //                             <span className="text-slate-400">Not marked</span>
// //                           )}
// //                         </td>

// //                         <td className="px-5 py-3.5">
// //                           <div className="flex items-center gap-2">
// //                             <select
// //                               value={statusFor(student)}
// //                               onChange={(e) => {
// //                                 if (isManualStatus(e.target.value)) {
// //                                   handleStatusChange(
// //                                     String(student.id),
// //                                     e.target.value,
// //                                   );
// //                                 }
// //                               }}
// //                               aria-label={`Attendance for ${name}`}
// //                               className={ROW_SELECT_CLASS}
// //                             >
// //                               <option value="PRESENT">Present</option>
// //                               <option value="ABSENT">Absent</option>
// //                             </select>
// //                             {isPending && (
// //                               <span
// //                                 className="h-2 w-2 rounded-full bg-amber-500"
// //                                 title="Unsaved change"
// //                                 aria-label="Unsaved change"
// //                               />
// //                             )}
// //                           </div>
// //                         </td>

// //                         <td className="px-5 py-3.5 text-right">
// //                           <button
// //                             type="button"
// //                             onClick={() => saveOne(student)}
// //                             disabled={saving}
// //                             className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
// //                           >
// //                             <Check size={14} aria-hidden="true" />
// //                             Save
// //                           </button>
// //                         </td>
// //                       </tr>
// //                     );
// //                   })
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </section>
// //       </div>
// //     </main>
// //   );
// // }

// "use client";

// import { useMemo, useState, type ChangeEvent } from "react";
// import { Check, RefreshCw, Save } from "lucide-react";
// import { toast } from "react-toastify";
// import {
//   useCreateStudentAttendanceMutation,
//   useGetStudentAttendanceQuery,
// } from "@/redux/api/attendance/studentAttendanceApi";
// import { useStudentsQuery } from "@/redux/api/studentApi";
// import { useLocale } from "@/components/common/locale-provider";

// /* =========================================================
//    TYPES
// ========================================================= */

// type ManualStatus = "PRESENT" | "ABSENT";

// type CreateAttendancePayload = Parameters<
//   ReturnType<typeof useCreateStudentAttendanceMutation>[0]
// >[0];

// type StudentRecord = {
//   id: string;
//   admission?: string | number | null;
//   name?: string | null;
//   studentName?: string | null;
//   firstName?: string | null;
//   lastName?: string | null;
//   roll?: string | number | null;
//   rollNumber?: string | number | null;
// };

// type AttendanceRecord = {
//   studentId: string | number;
//   status: string;
//   method?: string | null;
// };

// /* =========================================================
//    CONSTANTS
// ========================================================= */

// const CLASS_ORDER = [
//   "One", "Two", "Three", "Four", "Five",
//   "Six", "Seven", "Eight", "Nine", "Ten",
// ];

// const STUDENTS_QUERY = { limit: 10000, page: 1, sortBy: "", sortOrder: "" };

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const CONTROL_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// const ROW_SELECT_CLASS =
//   "h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// // The method sent with every attendance entry from this page.
// // If TypeScript reports an error here, use a value from AttendanceMethodType.
// const ATTENDANCE_METHOD = "MANUAL";

// /* =========================================================
//    HELPERS
// ========================================================= */

// const pad = (value: number) => String(value).padStart(2, "0");

// // Local calendar date. toISOString() returns UTC, which can be the previous day.
// const getLocalToday = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
// };

// // Replaces {name} placeholders, e.g. fill("Roll {roll}", { roll: 4 })
// const fill = (template: string, values: Record<string, string | number>) =>
//   Object.entries(values).reduce(
//     (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
//     template,
//   );

// const isManualStatus = (value: string): value is ManualStatus =>
//   value === "PRESENT" || value === "ABSENT";

// const getRoll = (student: StudentRecord) => student.roll ?? student.rollNumber;

// const formatMethod = (method?: string | null) =>
//   method ? method.charAt(0) + method.slice(1).toLowerCase() : "";

// const sortClasses = (classes: string[]) =>
//   [...classes].sort((a, b) => {
//     const ai = CLASS_ORDER.indexOf(a);
//     const bi = CLASS_ORDER.indexOf(b);
//     return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
//   });

// /* =========================================================
//    SMALL COMPONENTS
// ========================================================= */

// const StatusBadge = ({ status }: { status: string }) => {
//   const { t } = useLocale();
//   const isPresent = status === "PRESENT";

//   return (
//     <span
//       className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
//         isPresent
//           ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
//           : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200"
//       }`}
//     >
//       {isPresent ? t("studentAttendance.present") : t("studentAttendance.absent")}
//     </span>
//   );
// };

// /* =========================================================
//    PAGE
// ========================================================= */

// export default function StudentAttendancePage() {
//   const { t, language } = useLocale();

//   // Number formatting follows the language in use.
//   const formatNumber = (value: number) => {
//     try {
//       return new Intl.NumberFormat(language).format(value);
//     } catch {
//       return new Intl.NumberFormat("en-US").format(value);
//     }
//   };

//   const today = getLocalToday();

//   const [date, setDate] = useState(today);
//   const [selectedClass, setSelectedClass] = useState("");
//   // Unsaved status changes, keyed by student id.
//   const [pendingStatus, setPendingStatus] = useState<
//     Record<string, ManualStatus>
//   >({});

//   /* ---------- Data ---------- */

//   const {
//     data: attendanceData,
//     isFetching,
//     refetch,
//   } = useGetStudentAttendanceQuery({ date });

//   const { data: studentsData, isLoading: studentsLoading } =
//     useStudentsQuery(STUDENTS_QUERY);

//   const [createStudentAttendance, { isLoading: saving }] =
//     useCreateStudentAttendanceMutation();

//   const attendance = useMemo<AttendanceRecord[]>(
//     () => (attendanceData ?? []) as AttendanceRecord[],
//     [attendanceData],
//   );

//   const students = useMemo<StudentRecord[]>(
//     () => (studentsData?.students ?? []) as StudentRecord[],
//     [studentsData],
//   );

//   const getStudentName = (student: StudentRecord) =>
//     student.name ||
//     student.studentName ||
//     `${student.firstName ?? ""} ${student.lastName ?? ""}`.trim() ||
//     t("studentAttendance.unknownStudent");

//   const classes = useMemo(
//     () =>
//       sortClasses(
//         Array.from(
//           new Set(
//             students
//               .map((student) => student.admission)
//               .filter(
//                 (value) => value !== null && value !== undefined && value !== "",
//               )
//               .map(String),
//           ),
//         ),
//       ),
//     [students],
//   );

//   const classStudents = useMemo(
//     () =>
//       selectedClass
//         ? students.filter(
//             (student) => String(student.admission) === selectedClass,
//           )
//         : [],
//     [students, selectedClass],
//   );

//   const attendanceByStudent = useMemo(() => {
//     const map: Record<string, AttendanceRecord> = {};
//     attendance.forEach((record) => {
//       map[String(record.studentId)] = record;
//     });
//     return map;
//   }, [attendance]);

//   const summary = useMemo(() => {
//     let present = 0;
//     let absent = 0;

//     classStudents.forEach((student) => {
//       const status = attendanceByStudent[String(student.id)]?.status;
//       if (status === "PRESENT") present++;
//       else if (status === "ABSENT") absent++;
//     });

//     return { present, absent };
//   }, [classStudents, attendanceByStudent]);

//   // Pending change, else saved status, else Present by default.
//   const statusFor = (student: StudentRecord): ManualStatus => {
//     const pending = pendingStatus[String(student.id)];
//     if (pending) return pending;

//     const saved = attendanceByStudent[String(student.id)]?.status;
//     return saved && isManualStatus(saved) ? saved : "PRESENT";
//   };

//   /* ---------- Actions ---------- */

//   const buildPayload = (
//     student: StudentRecord,
//     status: ManualStatus,
//   ): CreateAttendancePayload => ({
//     studentId: student.id,
//     attendanceDate: date,
//     status,
//     method: ATTENDANCE_METHOD,
//   });

//   const clearPendingFor = (ids: string[]) => {
//     setPendingStatus((prev) => {
//       const next = { ...prev };
//       ids.forEach((id) => delete next[id]);
//       return next;
//     });
//   };

//   const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setDate(e.target.value);
//     setPendingStatus({});
//   };

//   const handleClassChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     setSelectedClass(e.target.value);
//     setPendingStatus({});
//   };

//   const handleStatusChange = (studentId: string, status: ManualStatus) => {
//     setPendingStatus((prev) => ({ ...prev, [studentId]: status }));
//   };

//   const saveOne = async (student: StudentRecord) => {
//     try {
//       await createStudentAttendance(
//         buildPayload(student, statusFor(student)),
//       ).unwrap();

//       toast.success(
//         fill(t("studentAttendance.savedFor"), {
//           name: getStudentName(student),
//         }),
//       );
//       clearPendingFor([String(student.id)]);
//       await refetch();
//     } catch (error) {
//       console.error("Failed to save attendance:", error);
//       toast.error(t("studentAttendance.saveFailed"));
//     }
//   };

//   const saveAll = async () => {
//     if (classStudents.length === 0) return;

//     try {
//       await Promise.all(
//         classStudents.map((student) =>
//           createStudentAttendance(
//             buildPayload(student, statusFor(student)),
//           ).unwrap(),
//         ),
//       );

//       toast.success(
//         fill(t("studentAttendance.savedForCount"), {
//           count: formatNumber(classStudents.length),
//         }),
//       );
//       setPendingStatus({});
//       await refetch();
//     } catch (error) {
//       console.error("Failed to save attendance:", error);
//       toast.error(t("studentAttendance.saveAllFailed"));
//     }
//   };

//   /* ---------- UI ---------- */

//   const hasPendingChanges = Object.keys(pendingStatus).length > 0;

//   const studentCountLabel = fill(
//     t(
//       classStudents.length === 1
//         ? "studentAttendance.studentCount_one"
//         : "studentAttendance.studentCount_other",
//     ),
//     { count: formatNumber(classStudents.length) },
//   );

//   const headerClass =
//     "px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500";

//   return (
//     <main className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         {/* HEADER */}
//         <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
//               {t("studentAttendance.title")}
//             </h1>
//             <p className="mt-1 text-sm text-slate-500">
//               {t("studentAttendance.subtitle")}
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={() => refetch()}
//             disabled={isFetching}
//             className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//           >
//             <RefreshCw
//               size={15}
//               aria-hidden="true"
//               className={isFetching ? "animate-spin" : ""}
//             />
//             {t("studentAttendance.refresh")}
//           </button>
//         </header>

//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           {/* FILTERS */}
//           <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
//             <div>
//               <label
//                 htmlFor="attendance-date"
//                 className="mb-1.5 block text-sm font-medium text-slate-700"
//               >
//                 {t("studentAttendance.date")}
//               </label>
//               <input
//                 id="attendance-date"
//                 type="date"
//                 value={date}
//                 max={today}
//                 onChange={handleDateChange}
//                 className={CONTROL_CLASS}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="attendance-class"
//                 className="mb-1.5 block text-sm font-medium text-slate-700"
//               >
//                 {t("studentAttendance.class")}
//               </label>
//               <select
//                 id="attendance-class"
//                 value={selectedClass}
//                 onChange={handleClassChange}
//                 disabled={studentsLoading}
//                 className={CONTROL_CLASS}
//               >
//                 <option value="">{t("studentAttendance.selectClass")}</option>
//                 {classes.map((item) => (
//                   <option key={item} value={item}>
//                     {fill(t("studentAttendance.classOption"), { class: item })}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* TOOLBAR */}
//           <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
//             <p className="text-sm text-slate-500">
//               {selectedClass && (
//                 <>
//                   <span className="font-medium text-slate-900">
//                     {studentCountLabel}
//                   </span>
//                   <span className="mx-2 text-slate-300">·</span>
//                   <span className="text-emerald-700">
//                     {fill(t("studentAttendance.presentCount"), {
//                       count: formatNumber(summary.present),
//                     })}
//                   </span>
//                   <span className="mx-2 text-slate-300">·</span>
//                   <span className="text-rose-700">
//                     {fill(t("studentAttendance.absentCount"), {
//                       count: formatNumber(summary.absent),
//                     })}
//                   </span>
//                   {hasPendingChanges && (
//                     <>
//                       <span className="mx-2 text-slate-300">·</span>
//                       <span className="text-amber-700">
//                         {t("studentAttendance.unsavedChanges")}
//                       </span>
//                     </>
//                   )}
//                 </>
//               )}
//             </p>

//             <button
//               type="button"
//               onClick={saveAll}
//               disabled={
//                 saving ||
//                 studentsLoading ||
//                 !selectedClass ||
//                 classStudents.length === 0
//               }
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//             >
//               <Save size={16} aria-hidden="true" />
//               {saving
//                 ? t("studentAttendance.saving")
//                 : t("studentAttendance.saveAll")}
//             </button>
//           </div>

//           {/* TABLE */}
//           <div className="overflow-x-auto border-t border-slate-200">
//             <table className="w-full min-w-[640px] border-collapse text-left text-sm">
//               <caption className="sr-only">
//                 {t("studentAttendance.tableCaption")}
//               </caption>

//               <thead className="bg-slate-50">
//                 <tr className="border-b border-slate-200">
//                   <th scope="col" className={`w-16 ${headerClass}`}>
//                     {t("studentAttendance.colNumber")}
//                   </th>
//                   <th scope="col" className={headerClass}>
//                     {t("studentAttendance.colStudent")}
//                   </th>
//                   <th scope="col" className={headerClass}>
//                     {t("studentAttendance.colSavedStatus")}
//                   </th>
//                   <th scope="col" className={headerClass}>
//                     {t("studentAttendance.colMarkAs")}
//                   </th>
//                   <th scope="col" className="px-5 py-3 text-right">
//                     <span className="sr-only">
//                       {t("studentAttendance.actions")}
//                     </span>
//                   </th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100">
//                 {!selectedClass ? (
//                   <tr>
//                     <td
//                       colSpan={5}
//                       className="px-6 py-14 text-center text-sm text-slate-500"
//                     >
//                       {t("studentAttendance.selectClassPrompt")}
//                     </td>
//                   </tr>
//                 ) : studentsLoading ? (
//                   <tr>
//                     <td
//                       colSpan={5}
//                       className="px-6 py-14 text-center text-sm text-slate-500"
//                     >
//                       {t("studentAttendance.loadingStudents")}
//                     </td>
//                   </tr>
//                 ) : classStudents.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={5}
//                       className="px-6 py-14 text-center text-sm text-slate-500"
//                     >
//                       {t("studentAttendance.noStudentsInClass")}
//                     </td>
//                   </tr>
//                 ) : (
//                   classStudents.map((student, index) => {
//                     const saved = attendanceByStudent[String(student.id)];
//                     const roll = getRoll(student);
//                     const name = getStudentName(student);
//                     const isPending = String(student.id) in pendingStatus;

//                     return (
//                       <tr
//                         key={student.id}
//                         className="transition-colors duration-150 hover:bg-slate-50"
//                       >
//                         <td className="px-5 py-3.5 tabular-nums text-slate-400">
//                           {formatNumber(index + 1).padStart(2, "0")}
//                         </td>

//                         <td className="px-5 py-3.5">
//                           <p className="font-medium text-slate-900">{name}</p>
//                           {roll && (
//                             <p className="text-xs text-slate-500">
//                               {fill(t("studentAttendance.roll"), {
//                                 roll: formatNumber(Number(roll)),
//                               })}
//                             </p>
//                           )}
//                         </td>

//                         <td className="px-5 py-3.5">
//                           {saved ? (
//                             <div className="space-y-1">
//                               <StatusBadge status={saved.status} />
//                               {saved.method && (
//                                 <p className="text-xs text-slate-400">
//                                   {formatMethod(saved.method)}
//                                 </p>
//                               )}
//                             </div>
//                           ) : (
//                             <span className="text-slate-400">
//                               {t("studentAttendance.notMarked")}
//                             </span>
//                           )}
//                         </td>

//                         <td className="px-5 py-3.5">
//                           <div className="flex items-center gap-2">
//                             <select
//                               value={statusFor(student)}
//                               onChange={(e) => {
//                                 if (isManualStatus(e.target.value)) {
//                                   handleStatusChange(
//                                     String(student.id),
//                                     e.target.value,
//                                   );
//                                 }
//                               }}
//                               aria-label={fill(t("studentAttendance.ariaFor"), {
//                                 name,
//                               })}
//                               className={ROW_SELECT_CLASS}
//                             >
//                               <option value="PRESENT">
//                                 {t("studentAttendance.present")}
//                               </option>
//                               <option value="ABSENT">
//                                 {t("studentAttendance.absent")}
//                               </option>
//                             </select>

//                             {isPending && (
//                               <span
//                                 className="h-2 w-2 rounded-full bg-amber-500"
//                                 title={t("studentAttendance.unsavedChange")}
//                                 aria-label={t("studentAttendance.unsavedChange")}
//                               />
//                             )}
//                           </div>
//                         </td>

//                         <td className="px-5 py-3.5 text-right">
//                           <button
//                             type="button"
//                             onClick={() => saveOne(student)}
//                             disabled={saving}
//                             className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//                           >
//                             <Check size={14} aria-hidden="true" />
//                             {t("studentAttendance.save")}
//                           </button>
//                         </td>
//                       </tr>
//                     );
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }

"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { Check, RefreshCw, Save } from "lucide-react";
import { toast } from "react-toastify";
import {
  useCreateStudentAttendanceMutation,
  useGetStudentAttendanceQuery,
} from "@/redux/api/attendance/studentAttendanceApi";
import { useStudentsQuery } from "@/redux/api/studentApi";
import { useLocale } from "@/components/common/locale-provider";

/* =========================================================
   TYPES
========================================================= */

type ManualStatus = "PRESENT" | "ABSENT";

type CreateAttendancePayload = Parameters<
  ReturnType<typeof useCreateStudentAttendanceMutation>[0]
>[0];

type StudentRecord = {
  id: string;
  admission?: string | number | null;
  name?: string | null;
  studentName?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  roll?: string | number | null;
  rollNumber?: string | number | null;
};

type AttendanceRecord = {
  studentId: string | number;
  status: string;
  method?: string | null;
};

/* =========================================================
   CONSTANTS
========================================================= */

const CLASS_ORDER = [
  "One", "Two", "Three", "Four", "Five",
  "Six", "Seven", "Eight", "Nine", "Ten",
];

const STUDENTS_QUERY = { limit: 10000, page: 1, sortBy: "", sortOrder: "" };

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const ROW_SELECT_CLASS =
  "h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// The method sent with every attendance entry from this page.
// If TypeScript reports an error here, use a value from AttendanceMethodType.
const ATTENDANCE_METHOD = "MANUAL";

/* =========================================================
   HELPERS
========================================================= */

const pad = (value: number) => String(value).padStart(2, "0");

// Local calendar date. toISOString() returns UTC, which can be the previous day.
const getLocalToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

// Replaces {name} placeholders, e.g. fill("Roll {roll}", { roll: 4 })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

const isManualStatus = (value: string): value is ManualStatus =>
  value === "PRESENT" || value === "ABSENT";

const getRoll = (student: StudentRecord) => student.roll ?? student.rollNumber;

const formatMethod = (method?: string | null) =>
  method ? method.charAt(0) + method.slice(1).toLowerCase() : "";

const sortClasses = (classes: string[]) =>
  [...classes].sort((a, b) => {
    const ai = CLASS_ORDER.indexOf(a);
    const bi = CLASS_ORDER.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const StatusBadge = ({ status }: { status: string }) => {
  const { t } = useLocale();
  const isPresent = status === "PRESENT";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isPresent
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
          : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200"
      }`}
    >
      {isPresent ? t("studentAttendance.present") : t("studentAttendance.absent")}
    </span>
  );
};

/* =========================================================
   PAGE
========================================================= */

export default function StudentAttendancePage() {
  const { t, language } = useLocale();

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  const today = getLocalToday();

  const [date, setDate] = useState(today);
  const [selectedClass, setSelectedClass] = useState("");
  // Unsaved status changes, keyed by student id.
  const [pendingStatus, setPendingStatus] = useState<
    Record<string, ManualStatus>
  >({});

  /* ---------- Data ---------- */

  const {
    data: attendanceData,
    isFetching,
    refetch,
  } = useGetStudentAttendanceQuery({ date });

  const { data: studentsData, isLoading: studentsLoading } =
    useStudentsQuery(STUDENTS_QUERY);

  const [createStudentAttendance, { isLoading: saving }] =
    useCreateStudentAttendanceMutation();

  const attendance = useMemo<AttendanceRecord[]>(
    () => (attendanceData ?? []) as AttendanceRecord[],
    [attendanceData],
  );

  const students = useMemo<StudentRecord[]>(
    () => (studentsData?.students ?? []) as StudentRecord[],
    [studentsData],
  );

  const getStudentName = (student: StudentRecord) =>
    student.name ||
    student.studentName ||
    `${student.firstName ?? ""} ${student.lastName ?? ""}`.trim() ||
    t("studentAttendance.unknownStudent");

  const classes = useMemo(
    () =>
      sortClasses(
        Array.from(
          new Set(
            students
              .map((student) => student.admission)
              .filter(
                (value) => value !== null && value !== undefined && value !== "",
              )
              .map(String),
          ),
        ),
      ),
    [students],
  );

  const classStudents = useMemo(
    () =>
      selectedClass
        ? students.filter(
            (student) => String(student.admission) === selectedClass,
          )
        : [],
    [students, selectedClass],
  );

  const attendanceByStudent = useMemo(() => {
    const map: Record<string, AttendanceRecord> = {};
    attendance.forEach((record) => {
      map[String(record.studentId)] = record;
    });
    return map;
  }, [attendance]);

  const summary = useMemo(() => {
    let present = 0;
    let absent = 0;

    classStudents.forEach((student) => {
      const status = attendanceByStudent[String(student.id)]?.status;
      if (status === "PRESENT") present++;
      else if (status === "ABSENT") absent++;
    });

    return { present, absent };
  }, [classStudents, attendanceByStudent]);

  // Pending change, else saved status, else Present by default.
  const statusFor = (student: StudentRecord): ManualStatus => {
    const pending = pendingStatus[String(student.id)];
    if (pending) return pending;

    const saved = attendanceByStudent[String(student.id)]?.status;
    return saved && isManualStatus(saved) ? saved : "PRESENT";
  };

  /* ---------- Actions ---------- */

  const buildPayload = (
    student: StudentRecord,
    status: ManualStatus,
  ): CreateAttendancePayload => ({
    studentId: student.id,
    attendanceDate: date,
    status,
    method: ATTENDANCE_METHOD,
  });

  const clearPendingFor = (ids: string[]) => {
    setPendingStatus((prev) => {
      const next = { ...prev };
      ids.forEach((id) => delete next[id]);
      return next;
    });
  };

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
    setPendingStatus({});
  };

  const handleClassChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedClass(e.target.value);
    setPendingStatus({});
  };

  const handleStatusChange = (studentId: string, status: ManualStatus) => {
    setPendingStatus((prev) => ({ ...prev, [studentId]: status }));
  };

  const saveOne = async (student: StudentRecord) => {
    try {
      await createStudentAttendance(
        buildPayload(student, statusFor(student)),
      ).unwrap();

      toast.success(
        fill(t("studentAttendance.savedFor"), {
          name: getStudentName(student),
        }),
      );
      clearPendingFor([String(student.id)]);
      await refetch();
    } catch (error) {
      console.error("Failed to save attendance:", error);
      toast.error(t("studentAttendance.saveFailed"));
    }
  };

  const saveAll = async () => {
    if (classStudents.length === 0) return;

    try {
      await Promise.all(
        classStudents.map((student) =>
          createStudentAttendance(
            buildPayload(student, statusFor(student)),
          ).unwrap(),
        ),
      );

      toast.success(
        fill(t("studentAttendance.savedForCount"), {
          count: formatNumber(classStudents.length),
        }),
      );
      setPendingStatus({});
      await refetch();
    } catch (error) {
      console.error("Failed to save attendance:", error);
      toast.error(t("studentAttendance.saveAllFailed"));
    }
  };

  /* ---------- UI ---------- */

  const hasPendingChanges = Object.keys(pendingStatus).length > 0;

  const studentCountLabel = fill(
    t(
      classStudents.length === 1
        ? "studentAttendance.studentCount_one"
        : "studentAttendance.studentCount_other",
    ),
    { count: formatNumber(classStudents.length) },
  );

  const headerClass =
    "px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500";

  return (
    <main className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
              {t("studentAttendance.title")}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {t("studentAttendance.subtitle")}
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
          >
            <RefreshCw
              size={15}
              aria-hidden="true"
              className={isFetching ? "animate-spin" : ""}
            />
            {t("studentAttendance.refresh")}
          </button>
        </header>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* FILTERS */}
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <label
                htmlFor="attendance-date"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {t("studentAttendance.date")}
              </label>
              <input
                id="attendance-date"
                type="date"
                value={date}
                max={today}
                onChange={handleDateChange}
                className={CONTROL_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="attendance-class"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {t("studentAttendance.class")}
              </label>
              <select
                id="attendance-class"
                value={selectedClass}
                onChange={handleClassChange}
                disabled={studentsLoading}
                className={CONTROL_CLASS}
              >
                <option value="">{t("studentAttendance.selectClass")}</option>
                {classes.map((item) => (
                  <option key={item} value={item}>
                    {fill(t("studentAttendance.classOption"), { class: item })}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* TOOLBAR */}
          <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-slate-500">
              {selectedClass && (
                <>
                  <span className="font-medium text-slate-900">
                    {studentCountLabel}
                  </span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="text-emerald-700">
                    {fill(t("studentAttendance.presentCount"), {
                      count: formatNumber(summary.present),
                    })}
                  </span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="text-rose-700">
                    {fill(t("studentAttendance.absentCount"), {
                      count: formatNumber(summary.absent),
                    })}
                  </span>
                  {hasPendingChanges && (
                    <>
                      <span className="mx-2 text-slate-300">·</span>
                      <span className="text-amber-700">
                        {t("studentAttendance.unsavedChanges")}
                      </span>
                    </>
                  )}
                </>
              )}
            </p>

            <button
              type="button"
              onClick={saveAll}
              disabled={
                saving ||
                studentsLoading ||
                !selectedClass ||
                classStudents.length === 0
              }
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
            >
              <Save size={16} aria-hidden="true" />
              {saving
                ? t("studentAttendance.saving")
                : t("studentAttendance.saveAll")}
            </button>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto border-t border-slate-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">
                {t("studentAttendance.tableCaption")}
              </caption>

              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  <th scope="col" className={`w-16 ${headerClass}`}>
                    {t("studentAttendance.colNumber")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("studentAttendance.colStudent")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("studentAttendance.colSavedStatus")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("studentAttendance.colMarkAs")}
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    <span className="sr-only">
                      {t("studentAttendance.actions")}
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {!selectedClass ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-14 text-center text-sm text-slate-500"
                    >
                      {t("studentAttendance.selectClassPrompt")}
                    </td>
                  </tr>
                ) : studentsLoading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-14 text-center text-sm text-slate-500"
                    >
                      {t("studentAttendance.loadingStudents")}
                    </td>
                  </tr>
                ) : classStudents.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-14 text-center text-sm text-slate-500"
                    >
                      {t("studentAttendance.noStudentsInClass")}
                    </td>
                  </tr>
                ) : (
                  classStudents.map((student, index) => {
                    const saved = attendanceByStudent[String(student.id)];
                    const roll = getRoll(student);
                    const name = getStudentName(student);
                    const isPending = String(student.id) in pendingStatus;

                    return (
                      <tr
                        key={student.id}
                        className="transition-colors duration-150 hover:bg-slate-50"
                      >
                        <td className="px-5 py-3.5 tabular-nums text-slate-400">
                          {formatNumber(index + 1).padStart(2, "0")}
                        </td>

                        <td className="px-5 py-3.5">
                          <p className="font-medium text-slate-900">{name}</p>
                          {roll && (
                            <p className="text-xs text-slate-500">
                              {fill(t("studentAttendance.roll"), {
                                roll: formatNumber(Number(roll)),
                              })}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-3.5">
                          {saved ? (
                            <div className="space-y-1">
                              <StatusBadge status={saved.status} />
                              {saved.method && (
                                <p className="text-xs text-slate-400">
                                  {formatMethod(saved.method)}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-400">
                              {t("studentAttendance.notMarked")}
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <select
                              value={statusFor(student)}
                              onChange={(e) => {
                                if (isManualStatus(e.target.value)) {
                                  handleStatusChange(
                                    String(student.id),
                                    e.target.value,
                                  );
                                }
                              }}
                              aria-label={fill(t("studentAttendance.ariaFor"), {
                                name,
                              })}
                              className={ROW_SELECT_CLASS}
                            >
                              <option value="PRESENT">
                                {t("studentAttendance.present")}
                              </option>
                              <option value="ABSENT">
                                {t("studentAttendance.absent")}
                              </option>
                            </select>

                            {isPending && (
                              <span
                                className="h-2 w-2 rounded-full bg-amber-500"
                                title={t("studentAttendance.unsavedChange")}
                                aria-label={t("studentAttendance.unsavedChange")}
                              />
                            )}
                          </div>
                        </td>

                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => saveOne(student)}
                            disabled={saving}
                            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
                          >
                            <Check size={14} aria-hidden="true" />
                            {t("studentAttendance.save")}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
