
// "use client";

// import PrintButton from "@/components/PrintButton";
// import StudentIdCard from "@/components/StudentIdCard/StudentIdCard";
// import { useStudentsQuery } from "@/redux/api/studentApi";
// import { ChevronDown, IdCard, RotateCcw, Search } from "lucide-react";
// import {
//   useMemo,
//   useRef,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
// } from "react";
// import { useReactToPrint } from "react-to-print";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const SELECT_CLASS =
//   "h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// type Student = {
//   name?: string;
//   admission?: string;
//   roll?: string | number;
//   [key: string]: any;
// };

// type Selection = {
//   name: string;
//   admission: string;
//   roll: string;
// };

// const EMPTY_SELECTION: Selection = { name: "", admission: "", roll: "" };

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// type SelectFieldProps = {
//   id: string;
//   label: string;
//   name: keyof Selection;
//   value: string;
//   onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
//   options: string[];
//   placeholder: string;
//   disabled?: boolean;
// };

// const SelectField = ({
//   id,
//   label,
//   name,
//   value,
//   onChange,
//   options,
//   placeholder,
//   disabled = false,
// }: SelectFieldProps) => (
//   <div className="min-w-0">
//     <label
//       htmlFor={id}
//       className="mb-1.5 block text-sm font-medium text-slate-700"
//     >
//       {label}
//     </label>

//     <div className="relative">
//       <select
//         id={id}
//         name={name}
//         value={value}
//         onChange={onChange}
//         disabled={disabled}
//         className={SELECT_CLASS}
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

// const StudentIdCardPage = () => {
//   const componentRef = useRef<HTMLDivElement | null>(null);

//   const [selection, setSelection] = useState<Selection>(EMPTY_SELECTION);
//   const [studentInfo, setStudentInfo] = useState<Student[]>([]);
//   const [hasSearched, setHasSearched] = useState(false);

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading } = useStudentsQuery({
//     limit: 1000,
//     page: 1,
//     sortBy: "",
//     sortOrder: "",
//   });

//   const students: Student[] = useMemo(() => data?.students || [], [data]);

//   // --------------------------------------------------
//   // Dependent dropdown options
//   // --------------------------------------------------

//   const studentNames = useMemo(
//     () =>
//       Array.from(
//         new Set(students.map((s) => s?.name).filter(Boolean) as string[]),
//       ),
//     [students],
//   );

//   const classOptions = useMemo(() => {
//     if (!selection.name) return [];

//     return Array.from(
//       new Set(
//         students
//           .filter((s) => s?.name === selection.name)
//           .map((s) => s?.admission)
//           .filter(Boolean) as string[],
//       ),
//     );
//   }, [students, selection.name]);

//   const rollOptions = useMemo(() => {
//     if (!selection.name || !selection.admission) return [];

//     return Array.from(
//       new Set(
//         students
//           .filter(
//             (s) =>
//               s?.name === selection.name &&
//               s?.admission === selection.admission,
//           )
//           .map((s) => s?.roll)
//           .filter((roll) => roll !== undefined && roll !== null && roll !== "")
//           .map((roll) => String(roll)),
//       ),
//     );
//   }, [students, selection.name, selection.admission]);

//   const canFind = Boolean(
//     selection.name && selection.admission && selection.roll,
//   );

//   // --------------------------------------------------
//   // Handlers
//   // --------------------------------------------------

//   const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const { name, value } = e.target;

//     // Any change clears the previous card.
//     setStudentInfo([]);
//     setHasSearched(false);

//     setSelection((prev) => {
//       if (name === "name") return { name: value, admission: "", roll: "" };
//       if (name === "admission") return { ...prev, admission: value, roll: "" };
//       return { ...prev, roll: value };
//     });
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (!canFind) return;

//     const result = students.filter(
//       (s) =>
//         s?.name === selection.name &&
//         String(s?.admission) === selection.admission &&
//         String(s?.roll) === selection.roll,
//     );

//     setStudentInfo(result);
//     setHasSearched(true);
//   };

//   const handleReset = () => {
//     setSelection(EMPTY_SELECTION);
//     setStudentInfo([]);
//     setHasSearched(false);
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: componentRef,
//     documentTitle: "Student-Information",
//   });

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-6xl space-y-6">
//         {/* HEADER */}

//         <header>
//           <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Student ID cards
//           </h1>
//         </header>

//         <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//           {/* SEARCH */}

//           <form
//             onSubmit={handleSubmit}
//             className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
//           >
//             <SelectField
//               id="student-name"
//               label="Name"
//               name="name"
//               value={selection.name}
//               onChange={handleChange}
//               options={studentNames}
//               placeholder={isLoading ? "Loading…" : "Select name"}
//               disabled={isLoading}
//             />

//             <SelectField
//               id="student-class"
//               label="Class"
//               name="admission"
//               value={selection.admission}
//               onChange={handleChange}
//               options={classOptions}
//               placeholder="Select class"
//               disabled={!selection.name || isLoading}
//             />

//             <SelectField
//               id="student-roll"
//               label="Roll number"
//               name="roll"
//               value={selection.roll}
//               onChange={handleChange}
//               options={rollOptions}
//               placeholder="Select roll"
//               disabled={!selection.admission || isLoading}
//             />

//             <div className="flex items-center gap-2">
//               <button
//                 type="submit"
//                 disabled={!canFind || isLoading}
//                 className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//               >
//                 <Search size={16} aria-hidden="true" />
//                 Find student
//               </button>

//               <button
//                 type="button"
//                 onClick={handleReset}
//                 aria-label="Reset"
//                 title="Reset"
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 ${FOCUS_RING}`}
//               >
//                 <RotateCcw size={16} aria-hidden="true" />
//               </button>
//             </div>
//           </form>

//           {/* PREVIEW */}

//           <div className="border-t border-slate-200 bg-slate-50/60">
//             {isLoading ? (
//               <div className="flex flex-col items-center justify-center gap-3 px-6 py-16">
//                 <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
//                 <p className="text-sm text-slate-500">Loading students…</p>
//               </div>
//             ) : studentInfo.length > 0 ? (
//               <div className="p-4 sm:p-6">
//                 <div className="mb-4 flex justify-end">
//                   <PrintButton handlePrint={handlePrint} />
//                 </div>

//                 <div
//                   ref={componentRef}
//                   className="flex items-center justify-center"
//                 >
//                   <StudentIdCard studentInfo={studentInfo} />
//                 </div>
//               </div>
//             ) : (
//               <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
//                   <IdCard size={22} aria-hidden="true" />
//                 </div>

//                 <p className="mt-4 text-sm text-slate-500">
//                   {hasSearched
//                     ? "No student matches these details."
//                     : "No student selected."}
//                 </p>
//               </div>
//             )}
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default StudentIdCardPage;

"use client";

import PrintButton from "@/components/PrintButton";
import StudentIdCard from "@/components/StudentIdCard/StudentIdCard";
import { useLocale } from "@/components/common/locale-provider";
import { useStudentsQuery } from "@/redux/api/studentApi";
import { ChevronDown, IdCard, RotateCcw, Search } from "lucide-react";
import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useReactToPrint } from "react-to-print";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const SELECT_CLASS =
  "h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

type Student = {
  name?: string;
  admission?: string;
  roll?: string | number;
  [key: string]: any;
};

type Selection = {
  name: string;
  admission: string;
  roll: string;
};

const EMPTY_SELECTION: Selection = { name: "", admission: "", roll: "" };

// --------------------------------------------------
// Helpers
// --------------------------------------------------

// Replaces {name} placeholders, e.g. fill("Class {class}", { class: "One" })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

type SelectFieldProps = {
  id: string;
  label: string;
  name: keyof Selection;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  placeholder: string;
  disabled?: boolean;
  optionLabel?: (option: string) => string;
};

const SelectField = ({
  id,
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  optionLabel = (option) => option,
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
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={SELECT_CLASS}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {optionLabel(option)}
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

const StudentIdCardPage = () => {
  const { t, language } = useLocale();

  const componentRef = useRef<HTMLDivElement | null>(null);

  const [selection, setSelection] = useState<Selection>(EMPTY_SELECTION);
  const [studentInfo, setStudentInfo] = useState<Student[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading } = useStudentsQuery({
    limit: 1000,
    page: 1,
    sortBy: "",
    sortOrder: "",
  });

  const students: Student[] = useMemo(() => data?.students || [], [data]);

  // --------------------------------------------------
  // Dependent dropdown options
  // --------------------------------------------------

  const studentNames = useMemo(
    () =>
      Array.from(
        new Set(students.map((s) => s?.name).filter(Boolean) as string[]),
      ),
    [students],
  );

  const classOptions = useMemo(() => {
    if (!selection.name) return [];

    return Array.from(
      new Set(
        students
          .filter((s) => s?.name === selection.name)
          .map((s) => s?.admission)
          .filter(Boolean) as string[],
      ),
    );
  }, [students, selection.name]);

  const rollOptions = useMemo(() => {
    if (!selection.name || !selection.admission) return [];

    return Array.from(
      new Set(
        students
          .filter(
            (s) =>
              s?.name === selection.name &&
              s?.admission === selection.admission,
          )
          .map((s) => s?.roll)
          .filter((roll) => roll !== undefined && roll !== null && roll !== "")
          .map((roll) => String(roll)),
      ),
    );
  }, [students, selection.name, selection.admission]);

  const canFind = Boolean(
    selection.name && selection.admission && selection.roll,
  );

  // Class values are stored as "One" to "Ten". Only the label is translated.
  const classLabel = (value: string) => {
    const key = value.toLowerCase();
    const translated = t(`studentInfo.classes.${key}`);
    return translated === `studentInfo.classes.${key}` ? value : translated;
  };

  // --------------------------------------------------
  // Handlers
  // --------------------------------------------------

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Any change clears the previous card.
    setStudentInfo([]);
    setHasSearched(false);

    setSelection((prev) => {
      if (name === "name") return { name: value, admission: "", roll: "" };
      if (name === "admission") return { ...prev, admission: value, roll: "" };
      return { ...prev, roll: value };
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canFind) return;

    const result = students.filter(
      (s) =>
        s?.name === selection.name &&
        String(s?.admission) === selection.admission &&
        String(s?.roll) === selection.roll,
    );

    setStudentInfo(result);
    setHasSearched(true);
  };

  const handleReset = () => {
    setSelection(EMPTY_SELECTION);
    setStudentInfo([]);
    setHasSearched(false);
  };

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: t("student.printInformationTitle"),
  });

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        {/* HEADER */}

        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            {t("student.idCardsTitle")}
          </h1>
        </header>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* SEARCH */}

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
          >
            <SelectField
              id="student-name"
              label={t("student.nameLabel")}
              name="name"
              value={selection.name}
              onChange={handleChange}
              options={studentNames}
              placeholder={isLoading ? t("status.loading") : t("student.selectName")}
              disabled={isLoading}
            />

            <SelectField
              id="student-class"
              label={t("student.class")}
              name="admission"
              value={selection.admission}
              onChange={handleChange}
              options={classOptions}
              placeholder={t("student.selectClass")}
              disabled={!selection.name || isLoading}
              optionLabel={classLabel}
            />

            <SelectField
              id="student-roll"
              label={t("student.rollNumber")}
              name="roll"
              value={selection.roll}
              onChange={handleChange}
              options={rollOptions}
              placeholder={t("student.selectRoll")}
              disabled={!selection.admission || isLoading}
            />

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={!canFind || isLoading}
                className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
              >
                <Search size={16} aria-hidden="true" />
                {t("student.findStudent")}
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label={t("student.reset")}
                title={t("student.reset")}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 ${FOCUS_RING}`}
              >
                <RotateCcw size={16} aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* PREVIEW */}

          <div className="border-t border-slate-200 bg-slate-50/60">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-16">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
                <p className="text-sm text-slate-500">{t("student.loadingStudents")}</p>
              </div>
            ) : studentInfo.length > 0 ? (
              <div className="p-4 sm:p-6">
                <div className="mb-4 flex justify-end">
                  <PrintButton handlePrint={handlePrint} />
                </div>

                <div
                  ref={componentRef}
                  className="flex items-center justify-center"
                >
                  <StudentIdCard studentInfo={studentInfo} />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
                  <IdCard size={22} aria-hidden="true" />
                </div>

                <p className="mt-4 text-sm text-slate-500">
                  {hasSearched ? t("student.noMatch") : t("student.noneSelected")}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentIdCardPage;