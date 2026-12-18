
"use client";

import { Loader } from "@/components/Loader";
import PrintButton from "@/components/PrintButton";
import { useStudentsQuery } from "@/redux/api/studentApi";
import { useMemo, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";

/* =========================================================
   CONSTANTS
========================================================= */

const CLASSES = [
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

const QUERY = { limit: 100, page: 1, sortBy: "", sortOrder: "" };

/* =========================================================
   TYPES & HELPERS
========================================================= */

type StudentLike = {
  admission?: string;
  gender?: string;
};

const isGender = (student: StudentLike, gender: "male" | "female") =>
  String(student?.gender ?? "").toLowerCase() === gender;

const formatNumber = (value: number) => value.toLocaleString("en-US");

const percentOf = (value: number, total: number) =>
  total > 0 ? Math.round((value / total) * 100) : 0;

const printStyle = `
  @page {
    size: A4 portrait;
    margin: 15mm;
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

    .print-header {
      display: flex !important;
      align-items: flex-end !important;
      justify-content: space-between !important;
      padding-bottom: 10px !important;
      margin-bottom: 16px !important;
      border-bottom: 2px solid #0f172a !important;
    }

    .print-notice {
      background: transparent !important;
      border: 1px solid #94a3b8 !important;
      color: #0f172a !important;
      margin-bottom: 16px !important;
    }

    .print-card {
      border: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      overflow: visible !important;
      background: #ffffff !important;
    }

    .print-summary {
      border: 1px solid #cbd5e1 !important;
      border-radius: 4px !important;
      box-shadow: none !important;
      margin-bottom: 16px !important;
    }

    .print-table {
      width: 100% !important;
      min-width: 0 !important;
      border-collapse: collapse !important;
    }

    .print-table thead {
      display: table-header-group !important;
    }

    .print-table th {
      background: #f1f5f9 !important;
      color: #334155 !important;
      font-size: 10px !important;
      padding: 8px 10px !important;
      border-bottom: 1px solid #94a3b8 !important;
    }

    .print-table td {
      font-size: 12px !important;
      color: #0f172a !important;
      padding: 8px 10px !important;
      border-bottom: 1px solid #e2e8f0 !important;
    }

    .print-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
  }
`;

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const SummaryItem = ({
  label,
  value,
  note,
}: {
  label: string;
  value: number;
  note?: string;
}) => (
  <div className="px-6 py-5">
    <p className="text-sm font-medium text-slate-500">{label}</p>
    <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
      {formatNumber(value)}
    </p>
    {note && <p className="mt-0.5 text-xs text-slate-500">{note}</p>}
  </div>
);

const Notices = ({ messages }: { messages: string[] }) => {
  if (messages.length === 0) return null;

  return (
    <div
      role="status"
      className="print-notice rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
    >
      <ul className="list-inside list-disc space-y-0.5">
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  );
};

/* =========================================================
   PAGE
========================================================= */

const StudentInfoPage = () => {
  const componentRef = useRef<HTMLElement>(null);

  const { data, isLoading, isError, refetch } = useStudentsQuery(QUERY);

  const students: StudentLike[] = useMemo(() => data?.students ?? [], [data]);

  const classStatistics = useMemo(
    () =>
      CLASSES.map((className) => {
        const inClass = students.filter(
          (student) => student?.admission === className,
        );

        return {
          className,
          male: inClass.filter((s) => isGender(s, "male")).length,
          female: inClass.filter((s) => isGender(s, "female")).length,
          // Counts every student in the class, even without a gender.
          total: inClass.length,
        };
      }),
    [students],
  );

  const totalMale = classStatistics.reduce((sum, item) => sum + item.male, 0);
  const totalFemale = classStatistics.reduce(
    (sum, item) => sum + item.female,
    0,
  );
  const totalStudents = classStatistics.reduce(
    (sum, item) => sum + item.total,
    0,
  );

  const notices = useMemo(() => {
    const messages: string[] = [];

    const serverTotal: number | undefined = (data as any)?.meta?.total;
    if (serverTotal !== undefined && serverTotal > students.length) {
      messages.push(
        `These figures cover the first ${formatNumber(students.length)} of ${formatNumber(serverTotal)} students.`,
      );
    }

    const withoutGender = totalStudents - totalMale - totalFemale;
    if (withoutGender > 0) {
      messages.push(
        `${formatNumber(withoutGender)} ${withoutGender === 1 ? "student has" : "students have"} no gender recorded, so Male + Female is lower than Total.`,
      );
    }

    const outsideClasses = students.length - totalStudents;
    if (outsideClasses > 0) {
      messages.push(
        `${formatNumber(outsideClasses)} ${outsideClasses === 1 ? "student is" : "students are"} not assigned to Class One to Ten and ${outsideClasses === 1 ? "is" : "are"} left out of this report.`,
      );
    }

    return messages;
  }, [data, students, totalStudents, totalMale, totalFemale]);

  const generatedOn = useMemo(
    () =>
      new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    [],
  );

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Student-Information-Report",
    pageStyle: printStyle,
    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
      toast.error("Failed to print student information.");
    },
  });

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
            Unable to load students
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/15"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="h-auto bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* HEADER (screen only) */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Student Information
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Enrollment by class and gender, Class One to Ten.
            </p>
          </div>
          <PrintButton handlePrint={handlePrint} />
        </header>

        {/* PRINTABLE REPORT */}
        <section ref={componentRef} className="space-y-6">
          {/* Print-only header */}
          <div className="print-header hidden">
            <h1 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
              Student Information Report
            </h1>
            <p style={{ fontSize: 11, color: "#475569" }}>
              Generated {generatedOn}
            </p>
          </div>

          {/* Summary */}
          <div className="print-summary grid grid-cols-1 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <SummaryItem label="Total students" value={totalStudents} />
            <SummaryItem
              label="Male"
              value={totalMale}
              note={`${percentOf(totalMale, totalStudents)}% of students`}
            />
            <SummaryItem
              label="Female"
              value={totalFemale}
              note={`${percentOf(totalFemale, totalStudents)}% of students`}
            />
          </div>

          <Notices messages={notices} />

          {/* Table */}
          <div className="print-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="print-table w-full min-w-[480px] border-collapse text-sm">
                <caption className="sr-only">
                  Number of male and female students in each class
                </caption>

                <thead className="bg-slate-50">
                  <tr className="border-b border-slate-200 text-xs font-medium uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-6 py-3 text-left">
                      Class
                    </th>
                    <th scope="col" className="px-6 py-3 text-right">
                      Male
                    </th>
                    <th scope="col" className="px-6 py-3 text-right">
                      Female
                    </th>
                    <th scope="col" className="px-6 py-3 text-right">
                      Total
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {totalStudents === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-12 text-center text-sm text-slate-500"
                      >
                        No students found.
                      </td>
                    </tr>
                  ) : (
                    classStatistics.map((item) => (
                      <tr
                        key={item.className}
                        className="transition-colors hover:bg-slate-50/70"
                      >
                        <th
                          scope="row"
                          className="px-6 py-3.5 text-left font-medium text-slate-900"
                        >
                          Class {item.className}
                        </th>
                        <td className="px-6 py-3.5 text-right tabular-nums text-slate-700">
                          {item.male}
                        </td>
                        <td className="px-6 py-3.5 text-right tabular-nums text-slate-700">
                          {item.female}
                        </td>
                        <td className="px-6 py-3.5 text-right font-semibold tabular-nums text-slate-900">
                          {item.total}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default StudentInfoPage;