
// "use client";

// import { useMemo, useState, type ChangeEvent } from "react";
// import { Check, RefreshCw } from "lucide-react";
// import { toast } from "react-toastify";
// import {
//   useCreateTeacherAttendanceMutation,
//   useGetTeacherAttendanceQuery,
// } from "@/redux/api/attendance/teacherAttendanceApi";
// import { useTeachersQuery } from "@/redux/api/teacherApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// type ManualStatus = "PRESENT" | "ABSENT";

// interface Teacher {
//   id: string | number;
//   name?: string;
//   TeacherName?: string;
//   firstName?: string;
//   lastName?: string;
//   designation?: string;
//   contact?: string;
//   phone?: string;
// }

// interface AttendanceRecord {
//   teacherId?: string | number;
//   teacher?: { id?: string | number };
//   attendanceDate: string | Date;
//   status: string;
//   method?: string;
// }

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const CONTROL_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// // --------------------------------------------------
// // Helpers
// // --------------------------------------------------

// const pad = (value: number) => String(value).padStart(2, "0");

// // Local calendar date. toISOString() returns UTC, which can be the previous day.
// const getLocalDate = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
// };

// // Reads the date without timezone shifting when the API returns an ISO string.
// const getDateKey = (value?: string | Date) => {
//   if (!value) return "";

//   if (typeof value === "string") {
//     const datePart = value.slice(0, 10);
//     if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return datePart;
//   }

//   const parsed = new Date(value);
//   if (Number.isNaN(parsed.getTime())) return "";

//   return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
// };

// const getTeacherName = (teacher: Teacher) =>
//   teacher.name ||
//   teacher.TeacherName ||
//   `${teacher.firstName ?? ""} ${teacher.lastName ?? ""}`.trim() ||
//   "Unknown teacher";

// const formatMethod = (method?: string) =>
//   method ? method.charAt(0) + method.slice(1).toLowerCase() : "";

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// const StatusBadge = ({ status }: { status: string }) => {
//   const isPresent = status?.toUpperCase() === "PRESENT";

//   return (
//     <span
//       className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
//         isPresent
//           ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
//           : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200"
//       }`}
//     >
//       {isPresent ? "Present" : "Absent"}
//     </span>
//   );
// };

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// export default function TeacherAttendancePage() {
//   const [date, setDate] = useState(getLocalDate);
//   const [selectedTeacherId, setSelectedTeacherId] = useState("");
//   // Unsaved status changes, keyed by teacher id.
//   const [pendingStatus, setPendingStatus] = useState<
//     Record<string, ManualStatus>
//   >({});

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const {
//     data: teacherResponse,
//     isLoading: teachersLoading,
//     refetch: refetchTeachers,
//   } = useTeachersQuery({});

//   const teachers: Teacher[] = useMemo(() => {
//     if (Array.isArray(teacherResponse)) return teacherResponse;
//     return teacherResponse?.teachers ?? [];
//   }, [teacherResponse]);

//   const {
//     data: attendanceResponse,
//     isFetching,
//     refetch: refetchAttendance,
//   } = useGetTeacherAttendanceQuery({
//     startDate: `${date}T00:00:00.000`,
//     endDate: `${date}T23:59:59.999`,
//   });

//   const attendance: AttendanceRecord[] = useMemo(
//     () => (Array.isArray(attendanceResponse) ? attendanceResponse : attendanceResponse ?? []),
//     [attendanceResponse],
//   );

//   const [addTeacherAttendance, { isLoading: saving }] =
//     useCreateTeacherAttendanceMutation();

//   // Teachers shown in the table: one when filtered, otherwise all.
//   const visibleTeachers = useMemo(
//     () =>
//       selectedTeacherId
//         ? teachers.filter((t) => String(t.id) === selectedTeacherId)
//         : teachers,
//     [teachers, selectedTeacherId],
//   );

//   const attendanceByTeacher = useMemo(() => {
//     const map: Record<string, AttendanceRecord> = {};

//     attendance
//       .filter((item) => getDateKey(item.attendanceDate) === date)
//       .forEach((item) => {
//         const teacherId = item.teacherId ?? item.teacher?.id;
//         if (teacherId !== undefined && teacherId !== null) {
//           map[String(teacherId)] = item;
//         }
//       });

//     return map;
//   }, [attendance, date]);

//   const summary = useMemo(() => {
//     let present = 0;
//     let absent = 0;

//     visibleTeachers.forEach((teacher) => {
//       const status = attendanceByTeacher[String(teacher.id)]?.status?.toUpperCase();
//       if (status === "PRESENT") present++;
//       else if (status === "ABSENT") absent++;
//     });

//     return { present, absent };
//   }, [visibleTeachers, attendanceByTeacher]);

//   // Saved status wins; otherwise pending change; otherwise Present.
//   const statusFor = (teacher: Teacher): ManualStatus => {
//     const saved = attendanceByTeacher[String(teacher.id)]?.status?.toUpperCase();
//     if (saved === "PRESENT" || saved === "ABSENT") return saved;

//     return pendingStatus[String(teacher.id)] ?? "PRESENT";
//   };

//   // --------------------------------------------------
//   // Actions
//   // --------------------------------------------------

//   const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setDate(e.target.value);
//     setPendingStatus({});
//   };

//   const handleTeacherChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     setSelectedTeacherId(e.target.value);
//     setPendingStatus({});
//   };

//   const handleStatusChange = (teacherId: string, status: ManualStatus) => {
//     setPendingStatus((prev) => ({ ...prev, [teacherId]: status }));
//   };

//   const handleRefresh = async () => {
//     try {
//       await Promise.all([refetchAttendance(), refetchTeachers()]);
//     } catch (error) {
//       console.error("Refresh failed:", error);
//       toast.error("Could not refresh attendance.");
//     }
//   };

//   const saveAttendance = async (teacher: Teacher) => {
//     const teacherId = String(teacher.id);

//     try {
//       await addTeacherAttendance({
//         teacherId,
//         attendanceDate: date,
//         status: statusFor(teacher),
//         method: "MANUAL",
//       }).unwrap();

//       toast.success("Attendance saved.");

//       setPendingStatus((prev) => {
//         const next = { ...prev };
//         delete next[teacherId];
//         return next;
//       });

//       await refetchAttendance();
//     } catch (error: any) {
//       console.error("Failed to save attendance:", error);
//       toast.error(error?.data?.message || "Could not save attendance.");
//     }
//   };

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         {/* HEADER */}

//         <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <h1 className="ttext-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//               Teacher attendance
//             </h1>
//             <p className="mt-1 text-sm text-slate-500">
//               Record daily attendance for teachers.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleRefresh}
//             disabled={isFetching || teachersLoading}
//             className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//           >
//             <RefreshCw
//               size={15}
//               aria-hidden="true"
//               className={isFetching || teachersLoading ? "animate-spin" : ""}
//             />
//             Refresh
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
//                 Date
//               </label>
//               <input
//                 id="attendance-date"
//                 type="date"
//                 value={date}
//                 onChange={handleDateChange}
//                 className={CONTROL_CLASS}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="attendance-teacher"
//                 className="mb-1.5 block text-sm font-medium text-slate-700"
//               >
//                 Teacher
//               </label>
//               <select
//                 id="attendance-teacher"
//                 value={selectedTeacherId}
//                 onChange={handleTeacherChange}
//                 disabled={teachersLoading}
//                 className={CONTROL_CLASS}
//               >
//                 <option value="">All teachers</option>
//                 {teachers
//                   .filter((teacher) => teacher?.id)
//                   .map((teacher) => (
//                     <option key={String(teacher.id)} value={String(teacher.id)}>
//                       {getTeacherName(teacher)}
//                     </option>
//                   ))}
//               </select>
//             </div>
//           </div>

//           {/* TOOLBAR */}

//           <div className="border-t border-slate-200 px-5 py-4 sm:px-6">
//             <p className="text-sm text-slate-500">
//               <span className="font-medium text-slate-900">
//                 {visibleTeachers.length}{" "}
//                 {visibleTeachers.length === 1 ? "teacher" : "teachers"}
//               </span>
//               <span className="mx-2 text-slate-300">·</span>
//               <span className="text-emerald-700">{summary.present} present</span>
//               <span className="mx-2 text-slate-300">·</span>
//               <span className="text-rose-700">{summary.absent} absent</span>
//             </p>
//           </div>

//           {/* TABLE */}

//           <div className="overflow-x-auto border-t border-slate-200">
//             <table className="w-full min-w-[720px] border-collapse text-left text-sm">
//               <caption className="sr-only">
//                 Teacher attendance for the selected date
//               </caption>

//               <thead>
//                 <tr className="border-b border-slate-200 bg-slate-50">
//                   <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                     No.
//                   </th>
//                   <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                     Teacher
//                   </th>
//                   <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                     Contact
//                   </th>
//                   <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                     Saved status
//                   </th>
//                   <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                     Mark as
//                   </th>
//                   <th scope="col" className="px-5 py-3 text-right">
//                     <span className="sr-only">Actions</span>
//                   </th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100">
//                 {teachersLoading ? (
//                   <tr>
//                     <td colSpan={6} className="px-6 py-14 text-center text-sm text-slate-500">
//                       Loading teachers…
//                     </td>
//                   </tr>
//                 ) : visibleTeachers.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="px-6 py-14 text-center text-sm text-slate-500">
//                       No teachers found.
//                     </td>
//                   </tr>
//                 ) : (
//                   visibleTeachers.map((teacher, index) => {
//                     const teacherId = String(teacher.id);
//                     const saved = attendanceByTeacher[teacherId];
//                     const contact = teacher.contact || teacher.phone;

//                     return (
//                       <tr
//                         key={teacherId}
//                         className="transition-colors duration-150 hover:bg-slate-50"
//                       >
//                         <td className="px-5 py-3.5 tabular-nums text-slate-400">
//                           {String(index + 1).padStart(2, "0")}
//                         </td>

//                         <td className="px-5 py-3.5">
//                           <p className="font-medium text-slate-900">
//                             {getTeacherName(teacher)}
//                           </p>
//                           {teacher.designation && (
//                             <p className="text-xs text-slate-500">
//                               {teacher.designation}
//                             </p>
//                           )}
//                         </td>

//                         <td className="px-5 py-3.5 text-slate-600">
//                           {contact || <span className="text-slate-400">—</span>}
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
//                             <span className="text-slate-400">Not marked</span>
//                           )}
//                         </td>

//                         <td className="px-5 py-3.5">
//                           <select
//                             value={statusFor(teacher)}
//                             onChange={(e) =>
//                               handleStatusChange(
//                                 teacherId,
//                                 e.target.value as ManualStatus,
//                               )
//                             }
//                             disabled={Boolean(saved)}
//                             aria-label={`Attendance for ${getTeacherName(teacher)}`}
//                             className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
//                           >
//                             <option value="PRESENT">Present</option>
//                             <option value="ABSENT">Absent</option>
//                           </select>
//                         </td>

//                         <td className="px-5 py-3.5 text-right">
//                           <button
//                             type="button"
//                             onClick={() => saveAttendance(teacher)}
//                             disabled={saving || Boolean(saved)}
//                             className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//                           >
//                             {saved ? (
//                               <>
//                                 <Check size={14} aria-hidden="true" />
//                                 Saved
//                               </>
//                             ) : (
//                               "Save"
//                             )}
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
//     </div>
//   );
// }


"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { Check, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";
import {
  useCreateTeacherAttendanceMutation,
  useGetTeacherAttendanceQuery,
} from "@/redux/api/attendance/teacherAttendanceApi";
import { useTeachersQuery } from "@/redux/api/teacherApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

type ManualStatus = "PRESENT" | "ABSENT";

interface Teacher {
  id: string | number;
  name?: string;
  TeacherName?: string;
  firstName?: string;
  lastName?: string;
  designation?: string;
  contact?: string;
  phone?: string;
}

interface AttendanceRecord {
  teacherId?: string | number;
  teacher?: { id?: string | number };
  attendanceDate: string | Date;
  status: string;
  method?: string;
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const pad = (value: number) => String(value).padStart(2, "0");

// Local calendar date. toISOString() returns UTC, which can be the previous day.
const getLocalDate = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

// Reads the date without timezone shifting when the API returns an ISO string.
const getDateKey = (value?: string | Date) => {
  if (!value) return "";

  if (typeof value === "string") {
    const datePart = value.slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return datePart;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";

  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
};

// Replaces {name} placeholders, e.g. fill("Roll {roll}", { roll: 4 })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

const formatMethod = (method?: string) =>
  method ? method.charAt(0) + method.slice(1).toLowerCase() : "";

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

const StatusBadge = ({ status }: { status: string }) => {
  const { t } = useLocale();
  const isPresent = status?.toUpperCase() === "PRESENT";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isPresent
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200"
          : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200"
      }`}
    >
      {isPresent
        ? t("teacherAttendance.status.present")
        : t("teacherAttendance.status.absent")}
    </span>
  );
};

// --------------------------------------------------
// Page
// --------------------------------------------------

export default function TeacherAttendancePage() {
  const { t, language } = useLocale();

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  const [date, setDate] = useState(getLocalDate);
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  // Unsaved status changes, keyed by teacher id.
  const [pendingStatus, setPendingStatus] = useState<
    Record<string, ManualStatus>
  >({});

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const {
    data: teacherResponse,
    isLoading: teachersLoading,
    refetch: refetchTeachers,
  } = useTeachersQuery({});

  const teachers: Teacher[] = useMemo(() => {
    if (Array.isArray(teacherResponse)) return teacherResponse;
    return teacherResponse?.teachers ?? [];
  }, [teacherResponse]);

  const {
    data: attendanceResponse,
    isFetching,
    refetch: refetchAttendance,
  } = useGetTeacherAttendanceQuery({
    startDate: `${date}T00:00:00.000`,
    endDate: `${date}T23:59:59.999`,
  });

  const attendance: AttendanceRecord[] = useMemo(
    () => (Array.isArray(attendanceResponse) ? attendanceResponse : []),
    [attendanceResponse],
  );

  const [addTeacherAttendance, { isLoading: saving }] =
    useCreateTeacherAttendanceMutation();

  const getTeacherName = (teacher: Teacher) =>
    teacher.name ||
    teacher.TeacherName ||
    `${teacher.firstName ?? ""} ${teacher.lastName ?? ""}`.trim() ||
    t("teacherAttendance.unknownTeacher");

  // Teachers shown in the table: one when filtered, otherwise all.
  const visibleTeachers = useMemo(
    () =>
      selectedTeacherId
        ? teachers.filter((teacher) => String(teacher.id) === selectedTeacherId)
        : teachers,
    [teachers, selectedTeacherId],
  );

  const attendanceByTeacher = useMemo(() => {
    const map: Record<string, AttendanceRecord> = {};

    attendance
      .filter((item) => getDateKey(item.attendanceDate) === date)
      .forEach((item) => {
        const teacherId = item.teacherId ?? item.teacher?.id;
        if (teacherId !== undefined && teacherId !== null) {
          map[String(teacherId)] = item;
        }
      });

    return map;
  }, [attendance, date]);

  const summary = useMemo(() => {
    let present = 0;
    let absent = 0;

    visibleTeachers.forEach((teacher) => {
      const status = attendanceByTeacher[String(teacher.id)]?.status?.toUpperCase();
      if (status === "PRESENT") present++;
      else if (status === "ABSENT") absent++;
    });

    return { present, absent };
  }, [visibleTeachers, attendanceByTeacher]);

  // Saved status wins; otherwise pending change; otherwise Present.
  const statusFor = (teacher: Teacher): ManualStatus => {
    const saved = attendanceByTeacher[String(teacher.id)]?.status?.toUpperCase();
    if (saved === "PRESENT" || saved === "ABSENT") return saved;

    return pendingStatus[String(teacher.id)] ?? "PRESENT";
  };

  // --------------------------------------------------
  // Actions
  // --------------------------------------------------

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
    setPendingStatus({});
  };

  const handleTeacherChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedTeacherId(e.target.value);
    setPendingStatus({});
  };

  const handleStatusChange = (teacherId: string, status: ManualStatus) => {
    setPendingStatus((prev) => ({ ...prev, [teacherId]: status }));
  };

  const handleRefresh = async () => {
    try {
      await Promise.all([refetchAttendance(), refetchTeachers()]);
    } catch (error) {
      console.error("Refresh failed:", error);
      toast.error(t("teacherAttendance.toast.refreshFailed"));
    }
  };

  const saveAttendance = async (teacher: Teacher) => {
    const teacherId = String(teacher.id);

    try {
      await addTeacherAttendance({
        teacherId,
        attendanceDate: date,
        status: statusFor(teacher),
        method: "MANUAL",
      }).unwrap();

      toast.success(t("teacherAttendance.toast.saved"));

      setPendingStatus((prev) => {
        const next = { ...prev };
        delete next[teacherId];
        return next;
      });

      await refetchAttendance();
    } catch (error: any) {
      console.error("Failed to save attendance:", error);
      toast.error(
        error?.data?.message || t("teacherAttendance.toast.saveFailed"),
      );
    }
  };

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const countLabel = fill(
    t(
      visibleTeachers.length === 1
        ? "teacherAttendance.teacherCount"
        : "teacherAttendance.teachersCount",
    ),
    { count: formatNumber(visibleTeachers.length) },
  );

  const headerClass =
    "px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500";

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
              {t("teacherAttendance.title")}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {t("teacherAttendance.subtitle")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching || teachersLoading}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
          >
            <RefreshCw
              size={15}
              aria-hidden="true"
              className={isFetching || teachersLoading ? "animate-spin" : ""}
            />
            {t("teacherAttendance.refresh")}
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
                {t("teacherAttendance.date")}
              </label>
              <input
                id="attendance-date"
                type="date"
                value={date}
                onChange={handleDateChange}
                className={CONTROL_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="attendance-teacher"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {t("teacherAttendance.teacher")}
              </label>
              <select
                id="attendance-teacher"
                value={selectedTeacherId}
                onChange={handleTeacherChange}
                disabled={teachersLoading}
                className={CONTROL_CLASS}
              >
                <option value="">{t("teacherAttendance.allTeachers")}</option>
                {teachers
                  .filter((teacher) => teacher?.id)
                  .map((teacher) => (
                    <option key={String(teacher.id)} value={String(teacher.id)}>
                      {getTeacherName(teacher)}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          {/* TOOLBAR */}

          <div className="border-t border-slate-200 px-5 py-4 sm:px-6">
            <p className="text-sm text-slate-500">
              <span className="font-medium text-slate-900">{countLabel}</span>
              <span className="mx-2 text-slate-300">·</span>
              <span className="text-emerald-700">
                {fill(t("teacherAttendance.presentCount"), {
                  count: formatNumber(summary.present),
                })}
              </span>
              <span className="mx-2 text-slate-300">·</span>
              <span className="text-rose-700">
                {fill(t("teacherAttendance.absentCount"), {
                  count: formatNumber(summary.absent),
                })}
              </span>
            </p>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto border-t border-slate-200">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                {t("teacherAttendance.tableCaption")}
              </caption>

              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th scope="col" className={headerClass}>
                    {t("teacherAttendance.colNo")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("teacherAttendance.colTeacher")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("teacherAttendance.colContact")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("teacherAttendance.colSavedStatus")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("teacherAttendance.colMarkAs")}
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    <span className="sr-only">
                      {t("teacherAttendance.colActions")}
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {teachersLoading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-14 text-center text-sm text-slate-500"
                    >
                      {t("teacherAttendance.loadingTeachers")}
                    </td>
                  </tr>
                ) : visibleTeachers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-14 text-center text-sm text-slate-500"
                    >
                      {t("teacherAttendance.noTeachers")}
                    </td>
                  </tr>
                ) : (
                  visibleTeachers.map((teacher, index) => {
                    const teacherId = String(teacher.id);
                    const saved = attendanceByTeacher[teacherId];
                    const contact = teacher.contact || teacher.phone;
                    const name = getTeacherName(teacher);

                    return (
                      <tr
                        key={teacherId}
                        className="transition-colors duration-150 hover:bg-slate-50"
                      >
                        <td className="px-5 py-3.5 tabular-nums text-slate-400">
                          {formatNumber(index + 1).padStart(2, "0")}
                        </td>

                        <td className="px-5 py-3.5">
                          <p className="font-medium text-slate-900">{name}</p>
                          {teacher.designation && (
                            <p className="text-xs text-slate-500">
                              {teacher.designation}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-3.5 text-slate-600">
                          {contact || <span className="text-slate-400">—</span>}
                        </td>

                        <td className="px-5 py-3.5">
                          {saved ? (
                            <div className="space-y-1">
                              <StatusBadge status={saved.status} />
                              {saved.method && (
                                <p className="text-xs text-slate-400">
                                  {t("teacherAttendance.method.manual")}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-400">
                              {t("teacherAttendance.notMarked")}
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-3.5">
                          <select
                            value={statusFor(teacher)}
                            onChange={(e) =>
                              handleStatusChange(
                                teacherId,
                                e.target.value as ManualStatus,
                              )
                            }
                            disabled={Boolean(saved)}
                            aria-label={fill(
                              t("teacherAttendance.attendanceFor"),
                              { name },
                            )}
                            className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                          >
                            <option value="PRESENT">
                              {t("teacherAttendance.status.present")}
                            </option>
                            <option value="ABSENT">
                              {t("teacherAttendance.status.absent")}
                            </option>
                          </select>
                        </td>

                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => saveAttendance(teacher)}
                            disabled={saving || Boolean(saved)}
                            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
                          >
                            {saved ? (
                              <>
                                <Check size={14} aria-hidden="true" />
                                {t("teacherAttendance.saved")}
                              </>
                            ) : (
                              t("teacherAttendance.save")
                            )}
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
    </div>
  );
}