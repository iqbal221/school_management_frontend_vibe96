
// "use client";

// import { useMemo, useState, type ChangeEvent } from "react";
// import { Check, RefreshCw } from "lucide-react";
// import { toast } from "react-toastify";
// import { useOfficialsQuery } from "@/redux/api/officialApi";
// import {
//   useCreateOfficialAttendanceMutation,
//   useGetOfficialAttendanceQuery,
// } from "@/redux/api/attendance/officialAttendanceApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// type ManualStatus = "PRESENT" | "ABSENT";

// interface Official {
//   id: string | number;
//   name?: string;
//   officialName?: string;
//   firstName?: string;
//   lastName?: string;
//   designation?: string;
//   contact?: string;
// }

// interface AttendanceRecord {
//   officialId?: string | number;
//   official?: { id?: string | number };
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

// const getOfficialName = (official: Official) =>
//   official.name ||
//   official.officialName ||
//   `${official.firstName ?? ""} ${official.lastName ?? ""}`.trim() ||
//   "Unknown official";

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

// export default function OfficialAttendancePage() {
//   const [date, setDate] = useState(getLocalDate);
//   const [selectedOfficialId, setSelectedOfficialId] = useState("");
//   // Unsaved status changes, keyed by official id.
//   const [pendingStatus, setPendingStatus] = useState<
//     Record<string, ManualStatus>
//   >({});

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const {
//     data: officialResponse,
//     isLoading: officialsLoading,
//     refetch: refetchOfficials,
//   } = useOfficialsQuery({});

//   const officials: Official[] = useMemo(() => {
//     if (Array.isArray(officialResponse)) return officialResponse;
//     return officialResponse?.officials ?? [];
//   }, [officialResponse]);

//   const {
//     data: attendanceResponse,
//     isFetching,
//     refetch: refetchAttendance,
//   } = useGetOfficialAttendanceQuery({});

//   const attendance: AttendanceRecord[] = useMemo(
//     () => (Array.isArray(attendanceResponse) ? attendanceResponse : attendanceResponse ?? []),
//     [attendanceResponse],
//   );

//   const [createOfficialAttendance, { isLoading: saving }] =
//     useCreateOfficialAttendanceMutation();

//   // Officials shown in the table: one when filtered, otherwise all.
//   const visibleOfficials = useMemo(
//     () =>
//       selectedOfficialId
//         ? officials.filter((o) => String(o.id) === selectedOfficialId)
//         : officials,
//     [officials, selectedOfficialId],
//   );

//   const attendanceByOfficial = useMemo(() => {
//     const map: Record<string, AttendanceRecord> = {};

//     attendance
//       .filter((record) => getDateKey(record.attendanceDate) === date)
//       .forEach((record) => {
//         const officialId = record.officialId ?? record.official?.id;
//         if (officialId !== undefined && officialId !== null) {
//           map[String(officialId)] = record;
//         }
//       });

//     return map;
//   }, [attendance, date]);

//   const summary = useMemo(() => {
//     let present = 0;
//     let absent = 0;

//     visibleOfficials.forEach((official) => {
//       const status = attendanceByOfficial[String(official.id)]?.status?.toUpperCase();
//       if (status === "PRESENT") present++;
//       else if (status === "ABSENT") absent++;
//     });

//     return { present, absent };
//   }, [visibleOfficials, attendanceByOfficial]);

//   // Saved status wins; otherwise pending change; otherwise Present.
//   const statusFor = (official: Official): ManualStatus => {
//     const saved = attendanceByOfficial[String(official.id)]?.status?.toUpperCase();
//     if (saved === "PRESENT" || saved === "ABSENT") return saved;

//     return pendingStatus[String(official.id)] ?? "PRESENT";
//   };

//   // --------------------------------------------------
//   // Actions
//   // --------------------------------------------------

//   const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setDate(e.target.value);
//     setPendingStatus({});
//   };

//   const handleOfficialChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     setSelectedOfficialId(e.target.value);
//     setPendingStatus({});
//   };

//   const handleStatusChange = (officialId: string, status: ManualStatus) => {
//     setPendingStatus((prev) => ({ ...prev, [officialId]: status }));
//   };

//   const handleRefresh = async () => {
//     try {
//       await Promise.all([refetchOfficials(), refetchAttendance()]);
//     } catch (error) {
//       console.error("Refresh failed:", error);
//       toast.error("Could not refresh attendance.");
//     }
//   };

//   const saveAttendance = async (official: Official) => {
//     const officialId = String(official.id);

//     try {
//       await createOfficialAttendance({
//         officialId,
//         attendanceDate: date,
//         status: statusFor(official),
//         method: "MANUAL",
//       }).unwrap();

//       toast.success("Attendance saved.");

//       setPendingStatus((prev) => {
//         const next = { ...prev };
//         delete next[officialId];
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
//             <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//               Official attendance
//             </h1>
//             <p className="mt-1 text-sm text-slate-500">
//               Record daily attendance for officials.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleRefresh}
//             disabled={isFetching || officialsLoading}
//             className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//           >
//             <RefreshCw
//               size={15}
//               aria-hidden="true"
//               className={isFetching || officialsLoading ? "animate-spin" : ""}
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
//                 htmlFor="attendance-official"
//                 className="mb-1.5 block text-sm font-medium text-slate-700"
//               >
//                 Official
//               </label>
//               <select
//                 id="attendance-official"
//                 value={selectedOfficialId}
//                 onChange={handleOfficialChange}
//                 disabled={officialsLoading}
//                 className={CONTROL_CLASS}
//               >
//                 <option value="">All officials</option>
//                 {officials
//                   .filter((official) => official?.id)
//                   .map((official) => (
//                     <option key={String(official.id)} value={String(official.id)}>
//                       {getOfficialName(official)}
//                     </option>
//                   ))}
//               </select>
//             </div>
//           </div>

//           {/* TOOLBAR */}

//           <div className="border-t border-slate-200 px-5 py-4 sm:px-6">
//             <p className="text-sm text-slate-500">
//               <span className="font-medium text-slate-900">
//                 {visibleOfficials.length}{" "}
//                 {visibleOfficials.length === 1 ? "official" : "officials"}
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
//                 Official attendance for the selected date
//               </caption>

//               <thead>
//                 <tr className="border-b border-slate-200 bg-slate-50">
//                   <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                     No.
//                   </th>
//                   <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                     Official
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
//                 {officialsLoading ? (
//                   <tr>
//                     <td colSpan={6} className="px-6 py-14 text-center text-sm text-slate-500">
//                       Loading officials…
//                     </td>
//                   </tr>
//                 ) : visibleOfficials.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="px-6 py-14 text-center text-sm text-slate-500">
//                       No officials found.
//                     </td>
//                   </tr>
//                 ) : (
//                   visibleOfficials.map((official, index) => {
//                     const officialId = String(official.id);
//                     const saved = attendanceByOfficial[officialId];
//                     const name = getOfficialName(official);

//                     return (
//                       <tr
//                         key={officialId}
//                         className="transition-colors duration-150 hover:bg-slate-50"
//                       >
//                         <td className="px-5 py-3.5 tabular-nums text-slate-400">
//                           {String(index + 1).padStart(2, "0")}
//                         </td>

//                         <td className="px-5 py-3.5">
//                           <p className="font-medium text-slate-900">{name}</p>
//                           {official.designation && (
//                             <p className="text-xs text-slate-500">
//                               {official.designation}
//                             </p>
//                           )}
//                         </td>

//                         <td className="px-5 py-3.5 text-slate-600">
//                           {official.contact || <span className="text-slate-400">—</span>}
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
//                             value={statusFor(official)}
//                             onChange={(e) =>
//                               handleStatusChange(
//                                 officialId,
//                                 e.target.value as ManualStatus,
//                               )
//                             }
//                             disabled={Boolean(saved)}
//                             aria-label={`Attendance for ${name}`}
//                             className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
//                           >
//                             <option value="PRESENT">Present</option>
//                             <option value="ABSENT">Absent</option>
//                           </select>
//                         </td>

//                         <td className="px-5 py-3.5 text-right">
//                           <button
//                             type="button"
//                             onClick={() => saveAttendance(official)}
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
import { useOfficialsQuery } from "@/redux/api/officialApi";
import {
  useCreateOfficialAttendanceMutation,
  useGetOfficialAttendanceQuery,
} from "@/redux/api/attendance/officialAttendanceApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

type ManualStatus = "PRESENT" | "ABSENT";

interface Official {
  id: string | number;
  name?: string;
  officialName?: string;
  firstName?: string;
  lastName?: string;
  designation?: string;
  contact?: string;
}

interface AttendanceRecord {
  officialId?: string | number;
  official?: { id?: string | number };
  attendanceDate: string | Date;
  status: string;
  method?: string;
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const ROW_SELECT_CLASS =
  "h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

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
        ? t("officialAttendance.statusPresent")
        : t("officialAttendance.statusAbsent")}
    </span>
  );
};

// --------------------------------------------------
// Page
// --------------------------------------------------

export default function OfficialAttendancePage() {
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
  const [selectedOfficialId, setSelectedOfficialId] = useState("");
  // Unsaved status changes, keyed by official id.
  const [pendingStatus, setPendingStatus] = useState<
    Record<string, ManualStatus>
  >({});

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const {
    data: officialResponse,
    isLoading: officialsLoading,
    refetch: refetchOfficials,
  } = useOfficialsQuery({});

  const officials: Official[] = useMemo(() => {
    if (Array.isArray(officialResponse)) return officialResponse;
    return officialResponse?.officials ?? [];
  }, [officialResponse]);

  const {
    data: attendanceResponse,
    isFetching,
    refetch: refetchAttendance,
  } = useGetOfficialAttendanceQuery({});

  const attendance: AttendanceRecord[] = useMemo(
    () => (Array.isArray(attendanceResponse) ? attendanceResponse : []),
    [attendanceResponse],
  );

  const [createOfficialAttendance, { isLoading: saving }] =
    useCreateOfficialAttendanceMutation();

  const getOfficialName = (official: Official) =>
    official.name ||
    official.officialName ||
    `${official.firstName ?? ""} ${official.lastName ?? ""}`.trim() ||
    t("officialAttendance.unknownOfficial");

  // Officials shown in the table: one when filtered, otherwise all.
  const visibleOfficials = useMemo(
    () =>
      selectedOfficialId
        ? officials.filter((official) => String(official.id) === selectedOfficialId)
        : officials,
    [officials, selectedOfficialId],
  );

  const attendanceByOfficial = useMemo(() => {
    const map: Record<string, AttendanceRecord> = {};

    attendance
      .filter((record) => getDateKey(record.attendanceDate) === date)
      .forEach((record) => {
        const officialId = record.officialId ?? record.official?.id;
        if (officialId !== undefined && officialId !== null) {
          map[String(officialId)] = record;
        }
      });

    return map;
  }, [attendance, date]);

  const summary = useMemo(() => {
    let present = 0;
    let absent = 0;

    visibleOfficials.forEach((official) => {
      const status = attendanceByOfficial[String(official.id)]?.status?.toUpperCase();
      if (status === "PRESENT") present++;
      else if (status === "ABSENT") absent++;
    });

    return { present, absent };
  }, [visibleOfficials, attendanceByOfficial]);

  // Saved status wins; otherwise pending change; otherwise Present.
  const statusFor = (official: Official): ManualStatus => {
    const saved = attendanceByOfficial[String(official.id)]?.status?.toUpperCase();
    if (saved === "PRESENT" || saved === "ABSENT") return saved;

    return pendingStatus[String(official.id)] ?? "PRESENT";
  };

  // --------------------------------------------------
  // Actions
  // --------------------------------------------------

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
    setPendingStatus({});
  };

  const handleOfficialChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setSelectedOfficialId(e.target.value);
    setPendingStatus({});
  };

  const handleStatusChange = (officialId: string, status: ManualStatus) => {
    setPendingStatus((prev) => ({ ...prev, [officialId]: status }));
  };

  const handleRefresh = async () => {
    try {
      await Promise.all([refetchOfficials(), refetchAttendance()]);
    } catch (error) {
      console.error("Refresh failed:", error);
      toast.error(t("officialAttendance.toastRefreshFailed"));
    }
  };

  const saveAttendance = async (official: Official) => {
    const officialId = String(official.id);

    try {
      await createOfficialAttendance({
        officialId,
        attendanceDate: date,
        status: statusFor(official),
        method: "MANUAL",
      }).unwrap();

      toast.success(t("officialAttendance.toastSaved"));

      setPendingStatus((prev) => {
        const next = { ...prev };
        delete next[officialId];
        return next;
      });

      await refetchAttendance();
    } catch (error: any) {
      console.error("Failed to save attendance:", error);
      toast.error(
        error?.data?.message || t("officialAttendance.toastSaveFailed"),
      );
    }
  };

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const countLabel = fill(
    t(
      visibleOfficials.length === 1
        ? "officialAttendance.officialCount_one"
        : "officialAttendance.officialCount_other",
    ),
    { count: formatNumber(visibleOfficials.length) },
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
              {t("officialAttendance.title")}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {t("officialAttendance.subtitle")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching || officialsLoading}
            className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
          >
            <RefreshCw
              size={15}
              aria-hidden="true"
              className={isFetching || officialsLoading ? "animate-spin" : ""}
            />
            {t("officialAttendance.refresh")}
          </button>
        </header>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* FILTERS */}

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <label
                htmlFor="official-attendance-date"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {t("officialAttendance.date")}
              </label>
              <input
                id="official-attendance-date"
                type="date"
                value={date}
                onChange={handleDateChange}
                className={CONTROL_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="official-attendance-official"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {t("officialAttendance.official")}
              </label>
              <select
                id="official-attendance-official"
                value={selectedOfficialId}
                onChange={handleOfficialChange}
                disabled={officialsLoading}
                className={CONTROL_CLASS}
              >
                <option value="">{t("officialAttendance.allOfficials")}</option>
                {officials
                  .filter((official) => official?.id)
                  .map((official) => (
                    <option key={String(official.id)} value={String(official.id)}>
                      {getOfficialName(official)}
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
                {fill(t("officialAttendance.presentCount"), {
                  count: formatNumber(summary.present),
                })}
              </span>
              <span className="mx-2 text-slate-300">·</span>
              <span className="text-rose-700">
                {fill(t("officialAttendance.absentCount"), {
                  count: formatNumber(summary.absent),
                })}
              </span>
            </p>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto border-t border-slate-200">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                {t("officialAttendance.tableCaption")}
              </caption>

              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th scope="col" className={headerClass}>
                    {t("officialAttendance.colNo")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("officialAttendance.colOfficial")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("officialAttendance.colContact")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("officialAttendance.colSavedStatus")}
                  </th>
                  <th scope="col" className={headerClass}>
                    {t("officialAttendance.colMarkAs")}
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    <span className="sr-only">
                      {t("officialAttendance.colActions")}
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {officialsLoading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-14 text-center text-sm text-slate-500"
                    >
                      {t("officialAttendance.loading")}
                    </td>
                  </tr>
                ) : visibleOfficials.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-14 text-center text-sm text-slate-500"
                    >
                      {t("officialAttendance.noOfficials")}
                    </td>
                  </tr>
                ) : (
                  visibleOfficials.map((official, index) => {
                    const officialId = String(official.id);
                    const saved = attendanceByOfficial[officialId];
                    const name = getOfficialName(official);

                    return (
                      <tr
                        key={officialId}
                        className="transition-colors duration-150 hover:bg-slate-50"
                      >
                        <td className="px-5 py-3.5 tabular-nums text-slate-400">
                          {formatNumber(index + 1).padStart(2, "0")}
                        </td>

                        <td className="px-5 py-3.5">
                          <p className="font-medium text-slate-900">{name}</p>
                          {official.designation && (
                            <p className="text-xs text-slate-500">
                              {official.designation}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-3.5 text-slate-600">
                          {official.contact || (
                            <span className="text-slate-400">—</span>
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
                              {t("officialAttendance.notMarked")}
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-3.5">
                          <select
                            value={statusFor(official)}
                            onChange={(e) =>
                              handleStatusChange(
                                officialId,
                                e.target.value as ManualStatus,
                              )
                            }
                            disabled={Boolean(saved)}
                            aria-label={fill(
                              t("officialAttendance.attendanceFor"),
                              { name },
                            )}
                            className={ROW_SELECT_CLASS}
                          >
                            <option value="PRESENT">
                              {t("officialAttendance.statusPresent")}
                            </option>
                            <option value="ABSENT">
                              {t("officialAttendance.statusAbsent")}
                            </option>
                          </select>
                        </td>

                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => saveAttendance(official)}
                            disabled={saving || Boolean(saved)}
                            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
                          >
                            {saved ? (
                              <>
                                <Check size={14} aria-hidden="true" />
                                {t("officialAttendance.saved")}
                              </>
                            ) : (
                              t("officialAttendance.save")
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
