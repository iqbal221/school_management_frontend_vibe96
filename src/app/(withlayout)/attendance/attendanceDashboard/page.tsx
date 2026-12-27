
// "use client";

// import { useMemo, useState, type ChangeEvent, type ElementType } from "react";
// import {
//   CalendarX,
//   CheckCircle2,
//   GraduationCap,
//   RefreshCw,
//   RotateCcw,
//   UserCheck,
//   Users,
//   XCircle,
// } from "lucide-react";
// import { useGetAttendanceDashboardQuery } from "@/redux/api/attendance/attendanceDashboardApi";
// import { Loader } from "@/components/Loader";

// // --------------------------------------------------
// // Constants
// // --------------------------------------------------

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const INPUT_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// // --------------------------------------------------
// // Helpers
// // --------------------------------------------------

// const pad = (value: number) => String(value).padStart(2, "0");

// const toIsoDate = (date: Date) =>
//   `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// const getToday = () => toIsoDate(new Date());

// const getFirstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-01`;
// };

// const formatNumber = (value?: number) =>
//   new Intl.NumberFormat("en-US").format(value ?? 0);

// const formatPercentage = (value?: number) => `${(value ?? 0).toFixed(1)}%`;

// const clampPercentage = (value: number) => Math.min(Math.max(value, 0), 100);

// // --------------------------------------------------
// // Types
// // --------------------------------------------------

// type AttendanceGroup = {
//   present?: number;
//   absent?: number;
// };

// type DashboardData = {
//   totals?: {
//     students?: number;
//     teachers?: number;
//     officials?: number;
//   };
//   students?: AttendanceGroup;
//   teachers?: AttendanceGroup;
//   officials?: AttendanceGroup;
// };

// // Attendance rate is based on attendance records (present + absent),
// // not on the number of registered members.
// const calculateAttendance = (group?: AttendanceGroup) => {
//   const present = Math.max(0, Number(group?.present ?? 0));
//   const absent = Math.max(0, Number(group?.absent ?? 0));
//   const records = present + absent;

//   return {
//     present,
//     absent,
//     percentage: records > 0 ? Number(((present / records) * 100).toFixed(1)) : 0,
//   };
// };

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// type AttendanceCardProps = {
//   title: string;
//   icon: ElementType;
//   registered: number;
//   present: number;
//   absent: number;
//   percentage: number;
// };

// const AttendanceCard = ({
//   title,
//   icon: Icon,
//   registered,
//   present,
//   absent,
//   percentage,
// }: AttendanceCardProps) => (
//   <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//     <div className="flex items-start justify-between gap-4">
//       <div className="flex items-center gap-3">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
//           <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
//         </div>

//         <div>
//           <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
//           <p className="text-xs text-slate-500">
//             {formatNumber(registered)} registered
//           </p>
//         </div>
//       </div>

//       <div className="text-right">
//         <p className="text-xs text-slate-500">Attendance rate</p>
//         <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
//           {formatPercentage(percentage)}
//         </p>
//       </div>
//     </div>

//     <div
//       className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"
//       role="progressbar"
//       aria-valuenow={clampPercentage(percentage)}
//       aria-valuemin={0}
//       aria-valuemax={100}
//       aria-label={`${title} attendance rate`}
//     >
//       <div
//         className="h-auto rounded-full bg-blue-600 transition-all duration-500"
//         style={{ width: `${clampPercentage(percentage)}%` }}
//       />
//     </div>

//     <dl className="mt-5 grid grid-cols-2 gap-3">
//       <div className="rounded-lg bg-slate-50 p-3">
//         <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
//           <CheckCircle2 size={14} aria-hidden="true" />
//           Present
//         </dt>
//         <dd className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
//           {formatNumber(present)}
//         </dd>
//       </div>

//       <div className="rounded-lg bg-slate-50 p-3">
//         <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
//           <CalendarX size={14} aria-hidden="true" />
//           Absent
//         </dt>
//         <dd className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
//           {formatNumber(absent)}
//         </dd>
//       </div>
//     </dl>
//   </article>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// export default function AttendanceDashboardPage() {
//   const today = useMemo(getToday, []);
//   const firstDayOfMonth = useMemo(getFirstDayOfMonth, []);

//   // Default range: start of this month to today.
//   const [startDate, setStartDate] = useState(firstDayOfMonth);
//   const [endDate, setEndDate] = useState(today);

//   const isValidRange =
//     Boolean(startDate) &&
//     Boolean(endDate) &&
//     startDate <= endDate &&
//     endDate <= today;

//   const isDefaultRange = startDate === firstDayOfMonth && endDate === today;

//   // Refetches automatically when the range changes.
//   const {
//     data: response,
//     isLoading,
//     isFetching,
//     isError,
//     refetch,
//   } = useGetAttendanceDashboardQuery(
//     { startDate, endDate },
//     { skip: !isValidRange },
//   );

//   const dashboard: DashboardData | undefined = useMemo(() => {
//     if (!response || typeof response !== "object") return undefined;

//     const result = response as { data?: DashboardData; result?: DashboardData } &
//       DashboardData;

//     return result.data ?? result.result ?? result;
//   }, [response]);

//   const handleStartChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setStartDate(value);

//     // Keep the range valid by moving the end date forward if needed.
//     if (value && endDate && value > endDate) setEndDate(value);
//   };

//   const handleReset = () => {
//     setStartDate(firstDayOfMonth);
//     setEndDate(today);
//   };

//   // --------------------------------------------------
//   // States
//   // --------------------------------------------------

//   if (isLoading) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center">
//         <Loader />
//       </div>
//     );
//   }

//   if (!isValidRange) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center px-4">
//         <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
//           <h2 className="text-base font-semibold text-slate-900">
//             Invalid date range
//           </h2>
//           <p className="mt-1 text-sm text-slate-500">
//             Choose a start date before the end date, and no later than today.
//           </p>

//           <button
//             type="button"
//             onClick={handleReset}
//             className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
//           >
//             <RotateCcw size={15} aria-hidden="true" />
//             Reset dates
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (isError || !dashboard) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center px-4">
//         <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
//           <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
//             <XCircle size={24} aria-hidden="true" />
//           </div>

//           <h2 className="mt-4 text-base font-semibold text-slate-900">
//             Attendance could not be loaded
//           </h2>
//           <p className="mt-1 text-sm text-slate-500">
//             Check your connection and try again.
//           </p>

//           <button
//             type="button"
//             onClick={() => refetch()}
//             className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-700 ${FOCUS_RING}`}
//           >
//             <RefreshCw size={15} aria-hidden="true" />
//             Try again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const totals = dashboard.totals ?? {};

//   const cards = [
//     {
//       title: "Students",
//       icon: GraduationCap,
//       registered: totals.students ?? 0,
//       ...calculateAttendance(dashboard.students),
//     },
//     {
//       title: "Teachers",
//       icon: UserCheck,
//       registered: totals.teachers ?? 0,
//       ...calculateAttendance(dashboard.teachers),
//     },
//     {
//       title: "Officials",
//       icon: Users,
//       registered: totals.officials ?? 0,
//       ...calculateAttendance(dashboard.officials),
//     },
//   ];

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="min-h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         {/* HEADER & DATE RANGE */}

//         <header className="flex flex-col items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-end lg:justify-between">
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Attendance
//           </h1>

//           <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
//             <div>
//               <label
//                 htmlFor="start-date"
//                 className="mb-1.5 block text-sm font-medium text-slate-700"
//               >
//                 From
//               </label>
//               <input
//                 id="start-date"
//                 type="date"
//                 value={startDate}
//                 max={today}
//                 onChange={handleStartChange}
//                 className={INPUT_CLASS}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="end-date"
//                 className="mb-1.5 block text-sm font-medium text-slate-700"
//               >
//                 To
//               </label>
//               <input
//                 id="end-date"
//                 type="date"
//                 value={endDate}
//                 min={startDate || undefined}
//                 max={today}
//                 onChange={(e) => setEndDate(e.target.value)}
//                 className={INPUT_CLASS}
//               />
//             </div>

//             <div className="flex h-10 items-center gap-3">
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 disabled={isDefaultRange}
//                 className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//               >
//                 <RotateCcw size={15} aria-hidden="true" />
//                 Reset
//               </button>

//               {isFetching && (
//                 <span
//                   role="status"
//                   className="inline-flex items-center gap-1.5 text-xs text-slate-500"
//                 >
//                   <RefreshCw size={12} className="animate-spin" aria-hidden="true" />
//                   Updating
//                 </span>
//               )}
//             </div>
//           </div>
//         </header>

//         {/* ATTENDANCE CARDS */}

//         <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
//           {cards.map((card) => (
//             <AttendanceCard key={card.title} {...card} />
//           ))}
//         </section>
//       </div>
//     </div>
//   );
// }

"use client";

import { useMemo, useState, type ChangeEvent, type ElementType } from "react";
import {
  CalendarX,
  CheckCircle2,
  GraduationCap,
  RefreshCw,
  RotateCcw,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { useGetAttendanceDashboardQuery } from "@/redux/api/attendance/attendanceDashboardApi";
import { Loader } from "@/components/Loader";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const pad = (value: number) => String(value).padStart(2, "0");

const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const getToday = () => toIsoDate(new Date());

const getFirstDayOfMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-01`;
};

// Replaces {name} placeholders, e.g. fill("{count} registered", { count: 5 })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

const clampPercentage = (value: number) => Math.min(Math.max(value, 0), 100);

// --------------------------------------------------
// Types
// --------------------------------------------------

type AttendanceGroup = {
  present?: number;
  absent?: number;
};

type DashboardData = {
  totals?: {
    students?: number;
    teachers?: number;
    officials?: number;
  };
  students?: AttendanceGroup;
  teachers?: AttendanceGroup;
  officials?: AttendanceGroup;
};

// Attendance rate is based on attendance records (present + absent),
// not on the number of registered members.
const calculateAttendance = (group?: AttendanceGroup) => {
  const present = Math.max(0, Number(group?.present ?? 0));
  const absent = Math.max(0, Number(group?.absent ?? 0));
  const records = present + absent;

  return {
    present,
    absent,
    percentage:
      records > 0 ? Number(((present / records) * 100).toFixed(1)) : 0,
  };
};

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

type AttendanceCardProps = {
  title: string;
  icon: ElementType;
  registered: number;
  present: number;
  absent: number;
  percentage: number;
  formatNumber: (value: number) => string;
  formatPercentage: (value: number) => string;
  labels: {
    registered: string;
    rate: string;
    rateLabel: string;
    present: string;
    absent: string;
  };
};

const AttendanceCard = ({
  title,
  icon: Icon,
  registered,
  present,
  absent,
  percentage,
  formatNumber,
  formatPercentage,
  labels,
}: AttendanceCardProps) => (
  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500">
            {fill(labels.registered, { count: formatNumber(registered) })}
          </p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-xs text-slate-500">{labels.rate}</p>
        <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
          {formatPercentage(percentage)}
        </p>
      </div>
    </div>

    <div
      className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"
      role="progressbar"
      aria-valuenow={clampPercentage(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={fill(labels.rateLabel, { title })}
    >
      <div
        className="h-auto rounded-full bg-blue-600 transition-all duration-500"
        style={{ width: `${clampPercentage(percentage)}%` }}
      />
    </div>

    <dl className="mt-5 grid grid-cols-2 gap-3">
      <div className="rounded-lg bg-slate-50 p-3">
        <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <CheckCircle2 size={14} aria-hidden="true" />
          {labels.present}
        </dt>
        <dd className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
          {formatNumber(present)}
        </dd>
      </div>

      <div className="rounded-lg bg-slate-50 p-3">
        <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <CalendarX size={14} aria-hidden="true" />
          {labels.absent}
        </dt>
        <dd className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
          {formatNumber(absent)}
        </dd>
      </div>
    </dl>
  </article>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

export default function AttendanceDashboardPage() {
  const { t, language } = useLocale();

  // Number and percentage formatting follow the language in use.
  const formatNumber = (value: number, maxFractionDigits = 0) => {
    try {
      return new Intl.NumberFormat(language, {
        maximumFractionDigits: maxFractionDigits,
      }).format(value);
    } catch {
      return new Intl.NumberFormat("en-US", {
        maximumFractionDigits: maxFractionDigits,
      }).format(value);
    }
  };

  const formatPercentage = (value: number) =>
    `${formatNumber(value, 1)}%`;

  const today = useMemo(getToday, []);
  const firstDayOfMonth = useMemo(getFirstDayOfMonth, []);

  // Default range: start of this month to today.
  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);

  const isValidRange =
    Boolean(startDate) &&
    Boolean(endDate) &&
    startDate <= endDate &&
    endDate <= today;

  const isDefaultRange = startDate === firstDayOfMonth && endDate === today;

  // Refetches automatically when the range changes.
  const {
    data: response,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetAttendanceDashboardQuery(
    { startDate, endDate },
    { skip: !isValidRange },
  );

  const dashboard: DashboardData | undefined = useMemo(() => {
    if (!response || typeof response !== "object") return undefined;

    const result = response as {
      data?: DashboardData;
      result?: DashboardData;
    } & DashboardData;

    return result.data ?? result.result ?? result;
  }, [response]);

  const handleStartChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setStartDate(value);

    // Keep the range valid by moving the end date forward if needed.
    if (value && endDate && value > endDate) setEndDate(value);
  };

  const handleReset = () => {
    setStartDate(firstDayOfMonth);
    setEndDate(today);
  };

  // Labels shared by every card.
  const cardLabels = {
    registered: t("attendance.registered"),
    rate: t("attendance.rate"),
    rateLabel: t("attendance.rateLabel"),
    present: t("attendance.present"),
    absent: t("attendance.absent"),
  };

  // --------------------------------------------------
  // States
  // --------------------------------------------------

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!isValidRange) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">
            {t("attendance.invalidRangeTitle")}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {t("attendance.invalidRangeMessage")}
          </p>

          <button
            type="button"
            onClick={handleReset}
            className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
          >
            <RotateCcw size={15} aria-hidden="true" />
            {t("attendance.resetDates")}
          </button>
        </div>
      </div>
    );
  }

  if (isError || !dashboard) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <XCircle size={24} aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-base font-semibold text-slate-900">
            {t("attendance.errorTitle")}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {t("attendance.errorMessage")}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-700 ${FOCUS_RING}`}
          >
            <RefreshCw size={15} aria-hidden="true" />
            {t("attendance.tryAgain")}
          </button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const totals = dashboard.totals ?? {};

  const cards = [
    {
      title: t("attendance.students"),
      icon: GraduationCap,
      registered: totals.students ?? 0,
      ...calculateAttendance(dashboard.students),
    },
    {
      title: t("attendance.teachers"),
      icon: UserCheck,
      registered: totals.teachers ?? 0,
      ...calculateAttendance(dashboard.teachers),
    },
    {
      title: t("attendance.officials"),
      icon: Users,
      registered: totals.officials ?? 0,
      ...calculateAttendance(dashboard.officials),
    },
  ];

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  return (
    <div className="min-h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER & DATE RANGE */}

        <header className="flex flex-col items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-end lg:justify-between">
          <div className="text-center lg:text-left">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
              {t("attendance.title")}
            </h1>
            
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div>
              <label
                htmlFor="start-date"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {t("attendance.from")}
              </label>
              <input
                id="start-date"
                type="date"
                value={startDate}
                max={today}
                onChange={handleStartChange}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="end-date"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                {t("attendance.to")}
              </label>
              <input
                id="end-date"
                type="date"
                value={endDate}
                min={startDate || undefined}
                max={today}
                onChange={(e) => setEndDate(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex h-10 items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                disabled={isDefaultRange}
                className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
              >
                <RotateCcw size={15} aria-hidden="true" />
                {t("attendance.reset")}
              </button>

              {isFetching && (
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500"
                >
                  <RefreshCw
                    size={12}
                    className="animate-spin"
                    aria-hidden="true"
                  />
                  {t("attendance.updating")}
                </span>
              )}
            </div>
          </div>
        </header>

        {/* ATTENDANCE CARDS */}

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <AttendanceCard
              key={card.title}
              {...card}
              formatNumber={formatNumber}
              formatPercentage={formatPercentage}
              labels={cardLabels}
            />
          ))}
        </section>
      </div>
    </div>
  );
}