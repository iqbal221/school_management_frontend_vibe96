"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import {
  useStudentResultQuery,
  useStudentsQuery,
} from "@/redux/api/studentApi";
import { useTeachersQuery } from "@/redux/api/teacherApi";
import { useOfficialsQuery } from "@/redux/api/officialApi";
import { useEntryFeessQuery } from "@/redux/api/entryFeesApi";
import { useGetAttendanceDashboardQuery } from "@/redux/api/attendance/attendanceDashboardApi";
import { useLocale } from "@/components/common/locale-provider";

import { ArrowRight } from "lucide-react";
import { Loader } from "@/components/Loader";

/* =========================================================
   CONSTANTS
========================================================= */

const MARKSHEET_URL = "/resultManagement/studentMarksheet";
const ATTENDANCE_URL = "/attendance/attendanceDashboard";
const ADD_STUDENT_URL = "/student/addNewStudent";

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

const PlusIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <Icon className={className}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

/* =========================================================
   UI PIECES
========================================================= */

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
      className={`group flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:bg-slate-900/60 sm:p-5 ${FOCUS_RING}`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${styles.chip}`}
        >
          {icon}
        </div>
        <ArrowRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-500 dark:text-slate-600 dark:group-hover:text-slate-400" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="mt-1 break-words text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 break-words text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">
        {description}
      </p>

      {progress !== undefined && (
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              {progressLabel}
            </span>
            <span className="font-medium text-slate-700 tabular-nums dark:text-slate-200">
              {progressUnavailable ? progressLabel : `${progress}%`}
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

/* =========================================================
   PAGE
========================================================= */

const DashboardPage = () => {
  // Hooks must run unconditionally, so this stays above the loading return.
  const { t, language, money, date } = useLocale();

  // Number formatting follows the language in use (sidebar switch).
  // Falls back to en-US if the language code isn't a valid locale tag.
  const formatNumber = (value = 0, maxFractionDigits = 0) => {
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

  // Date-only strings are parsed as local time so the day never shifts.
  const dateLabel = (value: string) => {
    if (!value) return "";
    const d = new Date(`${value.slice(0, 10)}T00:00:00`);
    return Number.isNaN(d.getTime()) ? value : date(d);
  };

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
  const periodLabel = `${dateLabel(startDate)} – ${dateLabel(endDate)}`;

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
    ? t("dashboard.resultUnavailable")
    : resultsLoading
      ? t("dashboard.calculating")
      : totalPossibleMarks === 0
        ? t("dashboard.noMarks")
        : `${formatNumber(totalObtainedMarks)} ${t("dashboard.of")} ${formatNumber(
            totalPossibleMarks,
          )} ${t("dashboard.marks")} · ${formatNumber(resultsInRange.length)} ${t(
            "dashboard.records",
          )}`;

  const performanceLabel =
    totalPossibleMarks === 0
      ? t("dashboard.noResultData")
      : resultPercentage >= 80
        ? t("dashboard.excellent")
        : resultPercentage >= 60
          ? t("dashboard.good")
          : resultPercentage >= 40
            ? t("dashboard.average")
            : t("dashboard.needsImprovement");

  // ---------------------------------------------------------
  // Attendance
  // ---------------------------------------------------------

  const { data: attendanceResponse } = useGetAttendanceDashboardQuery(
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
      title: t("dashboard.students"),
      value: formatNumber(studentCount),
      description: t("dashboard.enrolledStudents"),
      href: "/instituteInfo/studentInfo",
      icon: <UsersIcon />,
      tone: "blue",
    },
    {
      title: t("dashboard.teachers"),
      value: formatNumber(teacherCount),
      description: t("dashboard.teachingStaff"),
      href: "/instituteInfo/teacherInfo",
      icon: <CapIcon />,
      tone: "violet",
    },
    {
      title: t("dashboard.officials"),
      value: formatNumber(officialCount),
      description: t("dashboard.administrativeStaff"),
      href: "/instituteInfo/officialInfo",
      icon: <BriefcaseIcon />,
      tone: "emerald",
    },
    {
      title: t("dashboard.studentAttendance"),
      value: `${formatNumber(studentAttendance.percentage, 1)}%`,
      description: isDefaultRange
        ? `${t("dashboard.presentRate")} · ${t("dashboard.thisMonth")}`
        : `${t("dashboard.presentRate")}, ${periodLabel}`,
      href: ATTENDANCE_URL,
      icon: <CalendarCheckIcon />,
      tone: "amber",
      progress: studentAttendance.percentage,
      progressLabel: t("dashboard.presentRate"),
    },
    {
      title: t("dashboard.averageResult"),
      value: resultsLoading
        ? "…"
        : resultsError
          ? "N/A"
          : `${formatNumber(resultPercentage, 2)}%`,
      description: resultDescription,
      href: MARKSHEET_URL,
      icon: <ChartIcon />,
      tone: "rose",
      progress: resultPercentage,
      progressLabel: resultsLoading
        ? t("status.loading")
        : resultsError
          ? t("dashboard.unavailable")
          : performanceLabel,
      progressUnavailable: resultsError,
    },
    {
      title: t("dashboard.feesCollected"),
      value: money(totalFees),
      description: `${formatNumber(feesInRange.length)} ${t("dashboard.payments")} ${
        isDefaultRange ? t("dashboard.thisMonth") : periodLabel
      }`,
      href: "/feesManagement/paymentHistory",
      icon: <WalletIcon />,
      tone: "sky",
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
    <div className="min-h-full w-full min-w-0 overflow-x-hidden bg-slate-50 px-3 py-4 dark:bg-slate-950 sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl min-w-0 space-y-5 sm:space-y-6">
        {/* HEADER */}
        <header className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl md:text-3xl">
              {t("nav.dashboard")}
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {t("dashboard.overview")}
            </p>
          </div>

          <Link
            href={ADD_STUDENT_URL}
            className={`inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 ${FOCUS_RING}`}
          >
            <PlusIcon className="h-4 w-4" />
            {t("nav.addStudent")}
          </Link>
        </header>

        {/* STAT CARDS */}
        <div className="grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {undatedResultCount > 0 && (
          <p className="-mt-3 text-xs text-slate-500 dark:text-slate-400">
            {formatNumber(undatedResultCount)}{" "}
            {undatedResultCount === 1
              ? t("dashboard.undatedOne")
              : t("dashboard.undatedMany")}
          </p>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;