

// "use client";

// import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
// import { ChevronDown, FileSearch, Loader2, Printer, RotateCcw, Search } from "lucide-react";
// import { useReactToPrint } from "react-to-print";
// import { toast } from "react-toastify";
// import StudentMarksheet from "@/components/StudentResult/StudentMarksheet";
// import { useStudentsQuery } from "@/redux/api/studentApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const CONTROL_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// const STUDENTS_QUERY = { limit: 100, page: 1, sortBy: "", sortOrder: "" };

// // Controls the paper itself. Applied only when printing.
// const PRINT_PAGE_STYLE = `
//   @page {
//     size: A4 portrait;
//     margin: 10mm;
//   }

//   @media print {
//     html, body {
//       background: #ffffff !important;
//       -webkit-print-color-adjust: exact;
//       print-color-adjust: exact;
//     }
//   }
// `;

// interface Student {
//   id?: string;
//   _id?: string;
//   name?: string;
//   admission?: string | number;
//   roll?: string | number;
// }

// interface Selection {
//   name: string;
//   admission: string;
//   roll: string;
// }

// const EMPTY_SELECTION: Selection = { name: "", admission: "", roll: "" };

// // --------------------------------------------------
// // Helpers
// // --------------------------------------------------

// const uniqueSorted = (values: string[]) =>
//   Array.from(new Set(values)).sort((a, b) =>
//     a.localeCompare(b, undefined, { numeric: true }),
//   );

// const present = (value: unknown) => value !== undefined && value !== null && String(value).trim() !== "";

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// type SelectFieldProps = {
//   id: string;
//   label: string;
//   name: keyof Selection;
//   value: string;
//   placeholder: string;
//   options: string[];
//   disabled?: boolean;
//   onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
// };

// const SelectField = ({
//   id,
//   label,
//   name,
//   value,
//   placeholder,
//   options,
//   disabled = false,
//   onChange,
// }: SelectFieldProps) => (
//   <div className="min-w-0">
//     <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//     </label>

//     <div className="relative">
//       <select
//         id={id}
//         name={name}
//         value={value}
//         onChange={onChange}
//         disabled={disabled}
//         className={`${CONTROL_CLASS} appearance-none pr-9`}
//       >
//         <option value="">{placeholder}</option>
//         {options.map((option) => (
//           <option key={option} value={option}>
//             {option}
//           </option>
//         ))}
//       </select>

//       <ChevronDown
//         size={16}
//         aria-hidden="true"
//         className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//       />
//     </div>
//   </div>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const StudentMarksheetPage = () => {
//   // Printed area (the marksheet only).
//   const printRef = useRef<HTMLDivElement>(null);
//   // Passed to StudentMarksheet, which uses it internally.
//   const componentRef = useRef<HTMLDivElement>(null);

//   const [selection, setSelection] = useState<Selection>(EMPTY_SELECTION);
//   const [results, setResults] = useState<Student[]>([]);
//   const [hasSearched, setHasSearched] = useState(false);

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading, isError } = useStudentsQuery(STUDENTS_QUERY);

//   const students: Student[] = useMemo(() => data?.students ?? [], [data]);

//   // --------------------------------------------------
//   // Dependent dropdown options
//   // --------------------------------------------------

//   const studentNames = useMemo(
//     () =>
//       uniqueSorted(
//         students
//           .map((s) => s.name?.trim() ?? "")
//           .filter((n) => n !== ""),
//       ),
//     [students],
//   );

//   const classOptions = useMemo(
//     () =>
//       selection.name
//         ? uniqueSorted(
//             students
//               .filter((s) => s.name?.trim() === selection.name)
//               .filter((s) => present(s.admission))
//               .map((s) => String(s.admission)),
//           )
//         : [],
//     [students, selection.name],
//   );

//   const rollOptions = useMemo(
//     () =>
//       selection.name && selection.admission
//         ? uniqueSorted(
//             students
//               .filter(
//                 (s) =>
//                   s.name?.trim() === selection.name &&
//                   String(s.admission) === selection.admission,
//               )
//               .filter((s) => present(s.roll))
//               .map((s) => String(s.roll)),
//           )
//         : [],
//     [students, selection.name, selection.admission],
//   );

//   const canSearch = Boolean(selection.name && selection.admission && selection.roll);

//   // --------------------------------------------------
//   // Handlers
//   // --------------------------------------------------

//   // Changing a higher-level choice clears the lower ones and the result.
//   const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const { name, value } = e.target;

//     setSelection((prev) => {
//       if (name === "name") return { name: value, admission: "", roll: "" };
//       if (name === "admission") return { ...prev, admission: value, roll: "" };
//       return { ...prev, roll: value };
//     });

//     setResults([]);
//     setHasSearched(false);
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!canSearch) return;

//     const matches = students.filter(
//       (s) =>
//         s.name?.trim() === selection.name &&
//         String(s.admission) === selection.admission &&
//         String(s.roll) === selection.roll,
//     );

//     setResults(matches);
//     setHasSearched(true);
//   };

//   const handleReset = () => {
//     setSelection(EMPTY_SELECTION);
//     setResults([]);
//     setHasSearched(false);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: printRef,
//     documentTitle: `Marksheet-${selection.roll || "Student"}`,
//     pageStyle: PRINT_PAGE_STYLE,
//     onPrintError: (location, error) => {
//       console.error(`Print error at ${location}:`, error);
//       toast.error("Could not print the marksheet.");
//     },
//   });

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   const emptyMessage = isLoading
//     ? "Loading students…"
//     : hasSearched
//       ? "No marksheet found for this selection."
//       : "Select a student, class and roll to view the marksheet.";

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-6xl space-y-6">
//         <header>
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Student marksheet
//           </h1>
//         </header>

//         {/* SEARCH */}

//         <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//           <form
//             onSubmit={handleSubmit}
//             className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
//           >
//             <SelectField
//               id="marksheet-name"
//               label="Student"
//               name="name"
//               value={selection.name}
//               onChange={handleChange}
//               placeholder={isLoading ? "Loading…" : "Select student"}
//               options={studentNames}
//               disabled={isLoading || isError}
//             />

//             <SelectField
//               id="marksheet-class"
//               label="Class"
//               name="admission"
//               value={selection.admission}
//               onChange={handleChange}
//               placeholder={selection.name ? "Select class" : "Select student first"}
//               options={classOptions}
//               disabled={!selection.name || isLoading || isError}
//             />

//             <SelectField
//               id="marksheet-roll"
//               label="Roll number"
//               name="roll"
//               value={selection.roll}
//               onChange={handleChange}
//               placeholder={selection.admission ? "Select roll" : "Select class first"}
//               options={rollOptions}
//               disabled={!selection.admission || isLoading || isError}
//             />

//             <div className="flex items-center gap-2">
//               <button
//                 type="submit"
//                 disabled={!canSearch || isLoading || isError}
//                 className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//               >
//                 <Search size={16} aria-hidden="true" />
//                 Find marksheet
//               </button>

//               <button
//                 type="button"
//                 onClick={handleReset}
//                 aria-label="Reset"
//                 title="Reset"
//                 className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 ${FOCUS_RING}`}
//               >
//                 <RotateCcw size={16} aria-hidden="true" />
//               </button>
//             </div>
//           </form>

//           {isError && (
//             <p role="alert" className="mt-4 text-sm text-rose-600">
//               Student records could not be loaded. Refresh the page and try again.
//             </p>
//           )}
//         </section>

//         {/* RESULT */}

//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           {results.length > 0 ? (
//             <>
//               <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 print:hidden">
//                 <h2 className="text-sm font-semibold text-slate-900">Marksheet</h2>

//                 <button
//                   type="button"
//                   onClick={() => handlePrint()}
//                   className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
//                 >
//                   <Printer size={16} aria-hidden="true" />
//                   Print
//                 </button>
//               </div>

//               <div ref={printRef} className="p-4 sm:p-6 print:p-0">
//                 <StudentMarksheet studentInfo={results} componentRef={componentRef} />
//               </div>
//             </>
//           ) : (
//             <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
//                 {isLoading ? (
//                   <Loader2 size={22} className="animate-spin" aria-hidden="true" />
//                 ) : (
//                   <FileSearch size={22} aria-hidden="true" />
//                 )}
//               </div>

//               <p className="mt-4 text-sm text-slate-500">{emptyMessage}</p>
//             </div>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default StudentMarksheetPage;

"use client";

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ChevronDown, FileSearch, Loader2, Printer, RotateCcw, Search } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";
import StudentMarksheet from "@/components/StudentResult/StudentMarksheet";
import { useStudentsQuery } from "@/redux/api/studentApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const STUDENTS_QUERY = { limit: 100, page: 1, sortBy: "", sortOrder: "" };

// Controls the paper itself. Applied only when printing.
const PRINT_PAGE_STYLE = `
  @page {
    size: A4 portrait;
    margin: 10mm;
  }

  @media print {
    html, body {
      background: #ffffff !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
`;

interface Student {
  id?: string;
  _id?: string;
  name?: string;
  admission?: string | number;
  roll?: string | number;
}

interface Selection {
  name: string;
  admission: string;
  roll: string;
}

const EMPTY_SELECTION: Selection = { name: "", admission: "", roll: "" };

// --------------------------------------------------
// Helpers
// --------------------------------------------------

// Replaces {name} placeholders, e.g. fill("Roll {roll}", { roll: 4 })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

const uniqueSorted = (values: string[], locale: string) =>
  Array.from(new Set(values)).sort((a, b) =>
    a.localeCompare(b, locale, { numeric: true }),
  );

const present = (value: unknown) =>
  value !== undefined && value !== null && String(value).trim() !== "";

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

type SelectFieldProps = {
  id: string;
  label: string;
  name: keyof Selection;
  value: string;
  placeholder: string;
  options: string[];
  disabled?: boolean;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
};

const SelectField = ({
  id,
  label,
  name,
  value,
  placeholder,
  options,
  disabled = false,
  onChange,
}: SelectFieldProps) => (
  <div className="min-w-0">
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
    </label>

    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${CONTROL_CLASS} appearance-none pr-9`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <ChevronDown
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
    </div>
  </div>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const StudentMarksheetPage = () => {
  const { t, language } = useLocale();

  // Printed area (the marksheet only).
  const printRef = useRef<HTMLDivElement>(null);
  // Passed to StudentMarksheet, which uses it internally.
  const componentRef = useRef<HTMLDivElement>(null);

  const [selection, setSelection] = useState<Selection>(EMPTY_SELECTION);
  const [results, setResults] = useState<Student[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading, isError } = useStudentsQuery(STUDENTS_QUERY);

  const students: Student[] = useMemo(() => data?.students ?? [], [data]);

  // --------------------------------------------------
  // Dependent dropdown options
  // --------------------------------------------------

  const studentNames = useMemo(
    () =>
      uniqueSorted(
        students.map((s) => s.name?.trim() ?? "").filter((n) => n !== ""),
        language,
      ),
    [students, language],
  );

  const classOptions = useMemo(
    () =>
      selection.name
        ? uniqueSorted(
            students
              .filter((s) => s.name?.trim() === selection.name)
              .filter((s) => present(s.admission))
              .map((s) => String(s.admission)),
            language,
          )
        : [],
    [students, selection.name, language],
  );

  const rollOptions = useMemo(
    () =>
      selection.name && selection.admission
        ? uniqueSorted(
            students
              .filter(
                (s) =>
                  s.name?.trim() === selection.name &&
                  String(s.admission) === selection.admission,
              )
              .filter((s) => present(s.roll))
              .map((s) => String(s.roll)),
            language,
          )
        : [],
    [students, selection.name, selection.admission, language],
  );

  const canSearch = Boolean(selection.name && selection.admission && selection.roll);

  // --------------------------------------------------
  // Handlers
  // --------------------------------------------------

  // Changing a higher-level choice clears the lower ones and the result.
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;

    setSelection((prev) => {
      if (name === "name") return { name: value, admission: "", roll: "" };
      if (name === "admission") return { ...prev, admission: value, roll: "" };
      return { ...prev, roll: value };
    });

    setResults([]);
    setHasSearched(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!canSearch) return;

    const matches = students.filter(
      (s) =>
        s.name?.trim() === selection.name &&
        String(s.admission) === selection.admission &&
        String(s.roll) === selection.roll,
    );

    setResults(matches);
    setHasSearched(true);
  };

  const handleReset = () => {
    setSelection(EMPTY_SELECTION);
    setResults([]);
    setHasSearched(false);
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${t("marksheet.marksheet")}-${selection.roll || t("marksheet.student")}`,
    pageStyle: PRINT_PAGE_STYLE,
    onPrintError: (location, error) => {
      console.error(`Print error at ${location}:`, error);
      toast.error(t("marksheet.printError"));
    },
  });

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  const emptyMessage = isLoading
    ? t("marksheet.loadingStudents")
    : hasSearched
      ? t("marksheet.notFound")
      : t("marksheet.selectPrompt");

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("marksheet.title")}
          </h1>
        </header>

        {/* SEARCH */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
          >
            <SelectField
              id="marksheet-name"
              label={t("marksheet.student")}
              name="name"
              value={selection.name}
              onChange={handleChange}
              placeholder={isLoading ? t("marksheet.loading") : t("marksheet.selectStudent")}
              options={studentNames}
              disabled={isLoading || isError}
            />

            <SelectField
              id="marksheet-class"
              label={t("marksheet.class")}
              name="admission"
              value={selection.admission}
              onChange={handleChange}
              placeholder={
                selection.name
                  ? t("marksheet.selectClass")
                  : t("marksheet.selectClassFirst")
              }
              options={classOptions}
              disabled={!selection.name || isLoading || isError}
            />

            <SelectField
              id="marksheet-roll"
              label={t("marksheet.rollNumber")}
              name="roll"
              value={selection.roll}
              onChange={handleChange}
              placeholder={
                selection.admission
                  ? t("marksheet.selectRoll")
                  : t("marksheet.selectClassFirst")
              }
              options={rollOptions}
              disabled={!selection.admission || isLoading || isError}
            />

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={!canSearch || isLoading || isError}
                className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
              >
                <Search size={16} aria-hidden="true" />
                {t("marksheet.findMarksheet")}
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label={t("marksheet.reset")}
                title={t("marksheet.reset")}
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 ${FOCUS_RING}`}
              >
                <RotateCcw size={16} aria-hidden="true" />
              </button>
            </div>
          </form>

          {isError && (
            <p role="alert" className="mt-4 text-sm text-rose-600">
              {t("marksheet.loadError")}
            </p>
          )}
        </section>

        {/* RESULT */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {results.length > 0 ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 print:hidden">
                <h2 className="text-sm font-semibold text-slate-900">
                  {t("marksheet.marksheet")}
                </h2>

                <button
                  type="button"
                  onClick={() => handlePrint()}
                  className={`inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
                >
                  <Printer size={16} aria-hidden="true" />
                  {t("marksheet.print")}
                </button>
              </div>

              <div ref={printRef} className="p-4 sm:p-6 print:p-0">
                <StudentMarksheet studentInfo={results} componentRef={componentRef} />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                {isLoading ? (
                  <Loader2 size={22} className="animate-spin" aria-hidden="true" />
                ) : (
                  <FileSearch size={22} aria-hidden="true" />
                )}
              </div>

              <p className="mt-4 text-sm text-slate-500">{emptyMessage}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default StudentMarksheetPage;