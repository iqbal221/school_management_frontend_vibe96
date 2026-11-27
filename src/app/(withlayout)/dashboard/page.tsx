"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type ReactNode } from "react";
import {
  useStudentResultQuery,
  useStudentsQuery,
} from "@/redux/api/studentApi";
import { useTeachersQuery } from "@/redux/api/teacherApi";
import { useOfficialsQuery } from "@/redux/api/officialApi";
import { useEntryFeessQuery } from "@/redux/api/entryFeesApi";
import { useGetAttendanceDashboardQuery } from "@/redux/api/attendance/attendanceDashboardApi";
import Loader from "@/components/Loader";
import { ArrowRight, CalendarDays, X } from "lucide-react";

/* =========================================================
   CONSTANTS
========================================================= */

const MARKSHEET_URL = "/resultManagement/studentMarksheet";
const ATTENDANCE_URL = "/attendance/attendanceDashboard";
const CURRENCY_SYMBOL = "$";

const SUBJECT_MARK_FIELDS = [
  "banglaMarks",
  "englishMarks",
  "mathematicsMarks",
  "scienceMarks",
  "religiousMarks",
] as const;

// Checked in order. The first valid YYYY-MM-DD value wins.
const RESULT_DATE_FIELDS = [
  "examDate",
  "resultDate",
  "entryDate",
  "createdAt",
  "date",
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950";

/* =========================================================
   TYPES
========================================================= */

type AttendanceGroup = {
  total?: number;
  present?: number;
  absent?: number;
  late?: number;
  leave?: number;
  attendancePercentage?: number;
};

type DashboardData = {
  date?: string;
  startDate?: string;
  endDate?: string;
  totals?: {
    students?: number;
    teachers?: number;
    officials?: number;
  };
  students?: AttendanceGroup;
  teachers?: AttendanceGroup;
  officials?: AttendanceGroup;
};

type FeeRecord = {
  amount?: number | string;
  entryDate?: string;
};

type SubjectMarkField = (typeof SUBJECT_MARK_FIELDS)[number];
type ResultDateField = (typeof RESULT_DATE_FIELDS)[number];

type ResultRecord = Partial<
  Record<SubjectMarkField, number | string | null>
> &
  Partial<Record<ResultDateField, string | null>>;

type Tone = "blue" | "violet" | "emerald" | "amber" | "rose" | "sky";

type StatCardProps = {
  title: string;
  value: string | number;
  description: string;
  href: string;
  icon: ReactNode;
  tone: Tone;
  progress?: number;
  progressLabel?: string;
  progressUnavailable?: boolean;
};

/* =========================================================
   STATIC STYLES (full class names so Tailwind detects them)
========================================================= */

const TONES: Record<Tone, { chip: string; bar: string }> = {
  blue: {
    chip: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    bar: "bg-blue-500",
  },
  violet: {
    chip: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    bar: "bg-violet-500",
  },
  emerald: {
    chip: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    bar: "bg-emerald-500",
  },
  amber: {
    chip: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    bar: "bg-amber-500",
  },
  rose: {
    chip: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
    bar: "bg-rose-500",
  },
  sky: {
    chip: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400",
    bar: "bg-sky-500",
  },
};

/* =========================================================
   HELPERS
========================================================= */

const toLocalISODate = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

const getFirstDayOfMonth = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
};

const formatNumber = (value?: number) =>
  new Intl.NumberFormat("en-US").format(value ?? 0);

// Date-only strings are parsed as local time so the day never shifts.
const formatDisplayDate = (value: string) => {
  if (!value) return "";
  const d = new Date(`${value.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Total attendance records (present + absent), not registered members.
const calculateAttendance = (group?: AttendanceGroup) => {
  const present = Math.max(0, Number(group?.present ?? 0));
  const absent = Math.max(0, Number(group?.absent ?? 0));
  const total = present + absent;
  const percentage =
    total > 0 ? Number(((present / total) * 100).toFixed(1)) : 0;

  return { total, present, absent, percentage };
};

const metaTotal = (response: unknown) =>
  (response as { meta?: { total?: number } } | undefined)?.meta?.total;

const isDayString = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);

// Returns the record's date as YYYY-MM-DD, or "" if none is usable.
const getResultDay = (record: ResultRecord) => {
  for (const field of RESULT_DATE_FIELDS) {
    const day = String(record?.[field] ?? "").slice(0, 10);
    if (isDayString(day)) return day;
  }
  return "";
};

// Sums valid subject marks (0–100). Missing marks are skipped, not zero.
const sumMarks = (records: ResultRecord[]) => {
  let obtained = 0;
  let possible = 0;

  records.forEach((record) => {
    SUBJECT_MARK_FIELDS.forEach((field) => {
      const raw = record?.[field];
      if (raw === null || raw === undefined || String(raw).trim() === "") {
        return;
      }

      const mark = Number(raw);
      if (!Number.isFinite(mark) || mark < 0 || mark > 100) return;

      obtained += mark;
      possible += 100;
    });
  });

  return { obtained, possible };
};

/* =========================================================
   ICONS
========================================================= */

const Icon = ({
  children,
  className = "h-5 w-5",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const UsersIcon = () => (
  <Icon>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);

const CapIcon = () => (
  <Icon>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c3 2 9 2 12 0v-5" />
  </Icon>
);

const BriefcaseIcon = () => (
  <Icon>
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </Icon>
);

const CalendarCheckIcon = () => (
  <Icon>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
    <path d="m9 16 2 2 4-4" />
  </Icon>
);

const ChartIcon = () => (
  <Icon>
    <path d="M3 3v18h18" />
    <path d="M7 15v3M12 9v9M17 5v13" />
  </Icon>
);

const WalletIcon = () => (
  <Icon>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M6 12h.01M18 12h.01" />
  </Icon>
);

const PlusIcon = () => (
  <Icon>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

const FileIcon = () => (
  <Icon>
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6M8 13h8M8 17h5" />
  </Icon>
);

/* =========================================================
   UI PIECES
========================================================= */

const DateField = ({
  id,
  label,
  value,
  min,
  max,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  min?: string;
  max?: string;
  onChange: (value: string) => void;
}) => {
  const ref = useRef<HTMLInputElement>(null);

  const openPicker = () => {
    try {
      ref.current?.showPicker();
    } catch {
      ref.current?.focus();
    }
  };

  return (
    <div className="min-w-[10.5rem]">
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
      >
        {label}
      </label>
      <div className="relative flex items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm transition hover:border-slate-400 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-900">
        <CalendarDays size={16} className="shrink-0 text-slate-400" />

        <span
          className={`flex-1 text-sm ${
            value
              ? "font-medium text-slate-800 dark:text-slate-100"
              : "text-slate-400"
          }`}
        >
          {value ? formatDisplayDate(value) : "Select date"}
        </span>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label={`Clear ${label} date`}
            className="relative z-10 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X size={14} />
          </button>
        )}

        {/* Invisible native input covers the field and keeps the OS picker */}
        <input
          ref={ref}
          id={id}
          type="date"
          value={value}
          min={min}
          max={max}
          onChange={(e) => onChange(e.target.value)}
          onClick={openPicker}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
    </div>
  );
};

const StatCard = ({
  title,
  value,
  description,
  href,
  icon,
  tone,
  progress,
  progressLabel,
  progressUnavailable,
}: StatCardProps) => {
  const styles = TONES[tone];

  return (
    <Link
      href={href}
      className={`group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 hover:bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:bg-slate-900/60 ${FOCUS_RING}`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${styles.chip}`}
        >
          {icon}
        </div>
        <ArrowRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-500 dark:text-slate-600 dark:group-hover:text-slate-400" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
        {value}
      </p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>

      {progress !== undefined && (
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              {progressLabel}
            </span>
            <span className="font-medium text-slate-700 tabular-nums dark:text-slate-200">
              {progressUnavailable ? "Unavailable" : `${progress}%`}
            </span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
            role="progressbar"
            aria-label={`${title} ${progressLabel ?? ""}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressUnavailable ? undefined : progress}
          >
            <div
              className={`h-full rounded-full ${styles.bar} motion-safe:transition-[width] motion-safe:duration-500`}
              style={{
                width: `${
                  progressUnavailable
                    ? 0
                    : Math.min(100, Math.max(0, progress))
                }%`,
              }}
            />
          </div>
        </div>
      )}
    </Link>
  );
};

const Panel = ({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) => (
  <section
    className={`rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${className}`}
  >
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
      <div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
    <div className="p-5">{children}</div>
  </section>
);

/* =========================================================
   PAGE
========================================================= */

const DashboardPage = () => {
  const query = { limit: 10, page: 1, sortBy: "", sortOrder: "" };

  // ---------------------------------------------------------
  // Dates (computed per render so "today" stays current)
  // ---------------------------------------------------------

  const today = toLocalISODate();
  const firstDayOfMonth = getFirstDayOfMonth();

  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);

  const validRange =
    Boolean(startDate) &&
    Boolean(endDate) &&
    startDate <= endDate &&
    endDate <= today;

  const isDefaultRange = startDate === firstDayOfMonth && endDate === today;
  const periodLabel = `${formatDisplayDate(startDate)} – ${formatDisplayDate(
    endDate,
  )}`;

  // ---------------------------------------------------------
  // People
  // ---------------------------------------------------------

  const { data: studentResponse, isLoading: studentsLoading } =
    useStudentsQuery(query);
  const { data: teacherResponse, isLoading: teachersLoading } =
    useTeachersQuery(query);
  const { data: officialResponse, isLoading: officialsLoading } =
    useOfficialsQuery(query);

  const studentData = studentResponse?.students ?? [];
  const teachersData = teacherResponse?.teachers ?? [];
  const officialsData = officialResponse?.officials ?? [];

  // ---------------------------------------------------------
  // Fees (fetched in full, then filtered by the selected range)
  // ---------------------------------------------------------

  const { data: feeResponse } = useEntryFeessQuery({
    limit: 10000,
    page: 1,
    sortBy: "",
    sortOrder: "",
  });

  const allFees: FeeRecord[] = feeResponse?.entryFees ?? [];

  const feesInRange = useMemo(
    () =>
      allFees.filter((fee) => {
        const day = String(fee?.entryDate ?? "").slice(0, 10);
        return isDayString(day) && day >= startDate && day <= endDate;
      }),
    [allFees, startDate, endDate],
  );

  const totalFees = feesInRange.reduce(
    (total, fee) => total + Number(fee?.amount || 0),
    0,
  );

  // ---------------------------------------------------------
  // Student exam results (fetched in full, then filtered by range)
  // ---------------------------------------------------------

  const {
    data: resultResponse,
    isLoading: resultsLoading,
    isError: resultsError,
  } = useStudentResultQuery({
    limit: 10000,
    page: 1,
    sortBy: "",
    sortOrder: "",
  });

  const allResults: ResultRecord[] = resultResponse?.studentResult ?? [];

  const resultsInRange = useMemo(
    () =>
      allResults.filter((record) => {
        const day = getResultDay(record);
        return day !== "" && day >= startDate && day <= endDate;
      }),
    [allResults, startDate, endDate],
  );

  // Records with no usable date can't be placed in a range, so they are excluded.
  const undatedResultCount = useMemo(
    () => allResults.filter((record) => getResultDay(record) === "").length,
    [allResults],
  );

  const { obtained: totalObtainedMarks, possible: totalPossibleMarks } =
    useMemo(() => sumMarks(resultsInRange), [resultsInRange]);

  const resultPercentage =
    totalPossibleMarks > 0
      ? Number(((totalObtainedMarks / totalPossibleMarks) * 100).toFixed(2))
      : 0;

  const resultDescription = resultsError
    ? "Unable to load results"
    : resultsLoading
      ? "Calculating result performance…"
      : totalPossibleMarks === 0
        ? "No marks in this period"
        : `${formatNumber(totalObtainedMarks)} of ${formatNumber(
            totalPossibleMarks,
          )} marks · ${formatNumber(resultsInRange.length)} records`;

  const performanceLabel =
    totalPossibleMarks === 0
      ? "No data"
      : resultPercentage >= 80
        ? "Excellent"
        : resultPercentage >= 60
          ? "Good"
          : resultPercentage >= 40
            ? "Average"
            : "Needs improvement";

  // ---------------------------------------------------------
  // Attendance
  // ---------------------------------------------------------

  const {
    data: attendanceResponse,
    isFetching: attendanceFetching,
    isError: attendanceError,
    refetch: refetchAttendance,
  } = useGetAttendanceDashboardQuery(
    { startDate, endDate },
    { skip: !validRange },
  );

  const dashboard: DashboardData | undefined = useMemo(() => {
    if (!attendanceResponse || typeof attendanceResponse !== "object") {
      return undefined;
    }

    const result = attendanceResponse as {
      data?: DashboardData;
      result?: DashboardData;
    } & DashboardData;

    if (result.data) return result.data;
    if (result.result) return result.result;
    return result;
  }, [attendanceResponse]);

  const studentAttendance = calculateAttendance(dashboard?.students);
  const teacherAttendance = calculateAttendance(dashboard?.teachers);
  const officialAttendance = calculateAttendance(dashboard?.officials);

  const attendanceRows = [
    { label: "Students", data: studentAttendance },
    { label: "Teachers", data: teacherAttendance },
    { label: "Officials", data: officialAttendance },
  ];

  // ---------------------------------------------------------
  // Counts: attendance totals, then API totals, then loaded rows
  // ---------------------------------------------------------

  const studentCount =
    dashboard?.totals?.students ??
    metaTotal(studentResponse) ??
    studentData.length;
  const teacherCount =
    dashboard?.totals?.teachers ??
    metaTotal(teacherResponse) ??
    teachersData.length;
  const officialCount =
    dashboard?.totals?.officials ??
    metaTotal(officialResponse) ??
    officialsData.length;

  // ---------------------------------------------------------
  // Stat cards
  // ---------------------------------------------------------

  const stats: StatCardProps[] = [
    {
      title: "Students",
      value: formatNumber(studentCount),
      description: "Enrolled students",
      href: "/instituteInfo/studentInfo",
      icon: <UsersIcon />,
      tone: "blue",
    },
    {
      title: "Teachers",
      value: formatNumber(teacherCount),
      description: "Teaching staff",
      href: "/instituteInfo/teacherInfo",
      icon: <CapIcon />,
      tone: "violet",
    },
    {
      title: "Officials",
      value: formatNumber(officialCount),
      description: "Administrative staff",
      href: "/instituteInfo/officialInfo",
      icon: <BriefcaseIcon />,
      tone: "emerald",
    },
    {
      title: "Student attendance",
      value: `${studentAttendance.percentage}%`,
      description: isDefaultRange
        ? "Present rate this month"
        : `Present rate, ${periodLabel}`,
      href: ATTENDANCE_URL,
      icon: <CalendarCheckIcon />,
      tone: "amber",
      progress: studentAttendance.percentage,
      progressLabel: "Present rate",
    },
    {
      title: "Average result",
      value: resultsLoading
        ? "…"
        : resultsError
          ? "N/A"
          : `${resultPercentage}%`,
      description: resultDescription,
      href: MARKSHEET_URL,
      icon: <ChartIcon />,
      tone: "rose",
      progress: resultPercentage,
      progressLabel: resultsLoading
        ? "Loading"
        : resultsError
          ? "Unavailable"
          : performanceLabel,
      progressUnavailable: resultsError,
    },
    {
      title: "Fees collected",
      value: `${CURRENCY_SYMBOL}${formatNumber(totalFees)}`,
      description: isDefaultRange
        ? `${formatNumber(feesInRange.length)} payments this month`
        : `${formatNumber(feesInRange.length)} payments, ${periodLabel}`,
      href: "/feesManagement/paymentHistory",
      icon: <WalletIcon />,
      tone: "sky",
    },
  ];

  const quickActions = [
    {
      label: "Add student",
      description: "Register a new student",
      href: "/student/addNewStudent",
      icon: <PlusIcon />,
      tone: "blue" as Tone,
    },
    {
      label: "Add teacher",
      description: "Create a teacher profile",
      href: "/instituteInfo/teacherInfo/addNewTeacher",
      icon: <PlusIcon />,
      tone: "violet" as Tone,
    },
    {
      label: "Attendance",
      description: "Review attendance records",
      href: ATTENDANCE_URL,
      icon: <CalendarCheckIcon />,
      tone: "emerald" as Tone,
    },
    {
      label: "Student results",
      description: "Open student marksheets",
      href: MARKSHEET_URL,
      icon: <FileIcon />,
      tone: "rose" as Tone,
    },
  ];

  if (studentsLoading || teachersLoading || officialsLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* HEADER */}
        <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-3xl">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              People, attendance, results and fees at a glance.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <DateField
              id="dashboard-from"
              label="From"
              value={startDate}
              max={endDate || today}
              onChange={setStartDate}
            />
            <DateField
              id="dashboard-to"
              label="To"
              value={endDate}
              min={startDate}
              max={today}
              onChange={setEndDate}
            />
          </div>
        </header>

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {undatedResultCount > 0 && (
          <p className="-mt-3 text-xs text-slate-500 dark:text-slate-400">
            {formatNumber(undatedResultCount)} result
            {undatedResultCount === 1 ? " has" : "s have"} no date recorded and
            {undatedResultCount === 1 ? " is" : " are"} not included in the
            result figures.
          </p>
        )}

        {/* LOWER SECTION */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* ATTENDANCE OVERVIEW */}
          <Panel
            className="lg:col-span-2"
            title="Attendance overview"
            subtitle={validRange ? periodLabel : "Select a valid date range"}
            action={
              attendanceFetching ? (
                <span className="text-xs text-slate-400" role="status">
                  Updating…
                </span>
              ) : (
                <Link
                  href={ATTENDANCE_URL}
                  className={`inline-flex items-center gap-1 rounded-md text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 ${FOCUS_RING}`}
                >
                  View details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )
            }
          >
            {!validRange ? (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                The start date must be on or before the end date, and neither
                date can be in the future.
              </div>
            ) : attendanceError ? (
              <div className="flex flex-col items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 sm:flex-row sm:items-center sm:justify-between">
                <span>Attendance data could not be loaded.</span>
                <button
                  type="button"
                  onClick={() => refetchAttendance()}
                  className={`rounded-md bg-white px-3 py-1.5 text-sm font-medium text-rose-700 shadow-sm ring-1 ring-rose-200 hover:bg-rose-100 dark:bg-transparent dark:text-rose-300 dark:ring-rose-500/40 ${FOCUS_RING}`}
                >
                  Try again
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {attendanceRows.map(({ label, data }) => (
                  <li key={label} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        {label}
                      </span>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                        {data.total > 0 ? `${data.percentage}%` : "No records"}
                      </span>
                    </div>

                    <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      {data.total > 0 && (
                        <>
                          <div
                            className="h-full bg-emerald-500 motion-safe:transition-[width] motion-safe:duration-500"
                            style={{ width: `${data.percentage}%` }}
                          />
                          <div
                            className="h-full bg-rose-400"
                            style={{ width: `${100 - data.percentage}%` }}
                          />
                        </>
                      )}
                    </div>

                    <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <dt>Present</dt>
                        <dd className="font-medium text-slate-700 tabular-nums dark:text-slate-200">
                          {formatNumber(data.present)}
                        </dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400" />
                        <dt>Absent</dt>
                        <dd className="font-medium text-slate-700 tabular-nums dark:text-slate-200">
                          {formatNumber(data.absent)}
                        </dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <dt>Records</dt>
                        <dd className="font-medium text-slate-700 tabular-nums dark:text-slate-200">
                          {formatNumber(data.total)}
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          {/* QUICK ACTIONS */}
          <Panel title="Quick actions" subtitle="Frequently used tools">
            <ul className="-my-2 divide-y divide-slate-100 dark:divide-slate-800">
              {quickActions.map((action) => (
                <li key={action.label}>
                  <Link
                    href={action.href}
                    className={`group -mx-2 flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60 ${FOCUS_RING}`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${TONES[action.tone].chip}`}
                    >
                      {action.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-slate-900 dark:text-white">
                        {action.label}
                      </span>
                      <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                        {action.description}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-500 dark:text-slate-600 dark:group-hover:text-slate-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </main>
  );
};

export default DashboardPage;