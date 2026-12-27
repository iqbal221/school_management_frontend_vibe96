
// "use client";

// import {
//   useMemo,
//   useRef,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
// } from "react";
// import { useReactToPrint } from "react-to-print";
// import { ChevronDown, Search, Users } from "lucide-react";
// import PrintButton from "@/components/PrintButton";
// import StudentInformation from "@/components/StudentInformation/StudentInformation";
// import { useStudentsQuery } from "@/redux/api/studentApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const SELECT_CLASS =
//   "h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// type Student = {
//   id: string;
//   name: string;
//   admission: string;
//   roll: string | number;
//   [key: string]: any;
// };

// type StudentSearch = {
//   name: string;
//   admission: string;
//   roll: string;
// };

// const EMPTY_SEARCH: StudentSearch = { name: "", admission: "", roll: "" };

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// type SelectFieldProps = {
//   id: string;
//   label: string;
//   name: keyof StudentSearch;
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
//       <span className="ml-0.5 text-rose-500" aria-hidden="true">
//         *
//       </span>
//     </label>

//     <div className="relative">
//       <select
//         id={id}
//         name={name}
//         value={value}
//         onChange={onChange}
//         disabled={disabled}
//         required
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

// const StudentInformationPage = () => {
//   const componentRef = useRef<HTMLDivElement>(null);

//   const [search, setSearch] = useState<StudentSearch>(EMPTY_SEARCH);
//   const [studentInfo, setStudentInfo] = useState<Student[]>([]);
//   const [hasSearched, setHasSearched] = useState(false);
//   const [searchError, setSearchError] = useState("");

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading, isError } = useStudentsQuery({
//     limit: 1000,
//     page: 1,
//   });

//   // Normalise the common API response shapes.
//   const studentData = useMemo<Student[]>(() => {
//     const response = data as any;

//     const students =
//       response?.students ??
//       response?.data?.students ??
//       response?.data?.data ??
//       response?.data ??
//       [];

//     return Array.isArray(students) ? students : [];
//   }, [data]);

//   // --------------------------------------------------
//   // Dependent dropdown options
//   // --------------------------------------------------

//   const studentNames = useMemo(
//     () =>
//       Array.from(
//         new Set(
//           studentData
//             .map((student) => student.name)
//             .filter((name): name is string => Boolean(name)),
//         ),
//       ),
//     [studentData],
//   );

//   const studentsWithName = useMemo(
//     () =>
//       search.name
//         ? studentData.filter((student) => student.name === search.name)
//         : [],
//     [studentData, search.name],
//   );

//   const classOptions = useMemo(
//     () =>
//       Array.from(
//         new Set(
//           studentsWithName
//             .map((student) => student.admission)
//             .filter(Boolean),
//         ),
//       ),
//     [studentsWithName],
//   );

//   const rollOptions = useMemo(
//     () =>
//       Array.from(
//         new Set(
//           studentsWithName
//             .filter((student) => student.admission === search.admission)
//             .map((student) => student.roll)
//             .filter((roll) => roll !== undefined && roll !== null && roll !== "")
//             .map((roll) => String(roll)),
//         ),
//       ),
//     [studentsWithName, search.admission],
//   );

//   // --------------------------------------------------
//   // Handlers
//   // --------------------------------------------------

//   const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const { name, value } = e.target;

//     // Any change invalidates the previous result.
//     setStudentInfo([]);
//     setSearchError("");
//     setHasSearched(false);

//     setSearch((prev) => {
//       if (name === "name") return { name: value, admission: "", roll: "" };
//       if (name === "admission") return { ...prev, admission: value, roll: "" };
//       return { ...prev, roll: value };
//     });
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const { name, admission, roll } = search;
//     if (!name || !admission || !roll) return;

//     const result = studentData.filter(
//       (student) =>
//         student.name === name &&
//         student.admission === admission &&
//         String(student.roll) === roll,
//     );

//     setStudentInfo(result);
//     setHasSearched(true);
//     setSearchError(
//       result.length === 0 ? "No student matches these details." : "",
//     );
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
//       <div className="mx-auto w-full max-w-7xl space-y-6">
//         {/* HEADER */}

//         <header className="flex items-end justify-between gap-4">
//           <h1 className="text:xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Student information
//           </h1>

//           {studentInfo.length > 0 && (
//             <PrintButton handlePrint={handlePrint} />
//           )}
//         </header>

//         {/* SEARCH */}

//         <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//           <form
//             onSubmit={handleSubmit}
//             className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
//           >
//             <SelectField
//               id="student-name"
//               label="Name"
//               name="name"
//               value={search.name}
//               onChange={handleChange}
//               options={studentNames}
//               placeholder={isLoading ? "Loading…" : "Select name"}
//               disabled={isLoading}
//             />

//             <SelectField
//               id="student-class"
//               label="Class"
//               name="admission"
//               value={search.admission}
//               onChange={handleChange}
//               options={classOptions}
//               placeholder="Select class"
//               disabled={!search.name}
//             />

//             <SelectField
//               id="student-roll"
//               label="Roll number"
//               name="roll"
//               value={search.roll}
//               onChange={handleChange}
//               options={rollOptions}
//               placeholder="Select roll"
//               disabled={!search.admission}
//             />

//             <button
//               type="submit"
//               disabled={isLoading || isError || !search.roll}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//             >
//               <Search size={16} aria-hidden="true" />
//               Search
//             </button>
//           </form>

//           {isError && (
//             <p role="alert" className="mt-4 text-sm text-rose-600">
//               Student records could not be loaded. Refresh the page and try again.
//             </p>
//           )}

//           {searchError && !isError && (
//             <p role="status" className="mt-4 text-sm text-amber-700">
//               {searchError}
//             </p>
//           )}
//         </section>

//         {/* RESULTS */}

//         {studentInfo.length > 0 ? (
//           <StudentInformation
//             componentRef={componentRef}
//             studentInfo={studentInfo}
//           />
//         ) : (
//           !hasSearched && (
//             <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
//                 <Users size={22} aria-hidden="true" />
//               </div>

//               <p className="mt-4 text-sm text-slate-500">
//                 Choose a student to view their profile.
//               </p>
//             </div>
//           )
//         )}
//       </div>
//     </div>
//   );
// };

// export default StudentInformationPage;

"use client";

import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useReactToPrint } from "react-to-print";
import { ChevronDown, Search, Users } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import StudentInformation from "@/components/StudentInformation/StudentInformation";
import { useStudentsQuery } from "@/redux/api/studentApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const SELECT_CLASS =
  "h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 pr-9 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

type Student = {
  id: string;
  name: string;
  admission: string;
  roll: string | number;
  [key: string]: any;
};

type StudentSearch = {
  name: string;
  admission: string;
  roll: string;
};

const EMPTY_SEARCH: StudentSearch = { name: "", admission: "", roll: "" };

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

type SelectFieldProps = {
  id: string;
  label: string;
  name: keyof StudentSearch;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  placeholder: string;
  disabled?: boolean;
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
}: SelectFieldProps) => (
  <div className="min-w-0">
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
      <span className="ml-0.5 text-rose-500" aria-hidden="true">
        *
      </span>
    </label>

    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required
        className={SELECT_CLASS}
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

const StudentInformationPage = () => {
  const { t } = useLocale();
  const componentRef = useRef<HTMLDivElement>(null);

  const [search, setSearch] = useState<StudentSearch>(EMPTY_SEARCH);
  const [studentInfo, setStudentInfo] = useState<Student[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState("");

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading, isError } = useStudentsQuery({
    limit: 1000,
    page: 1,
  });

  // Normalise the common API response shapes.
  const studentData = useMemo<Student[]>(() => {
    const response = data as any;

    const students =
      response?.students ??
      response?.data?.students ??
      response?.data?.data ??
      response?.data ??
      [];

    return Array.isArray(students) ? students : [];
  }, [data]);

  // --------------------------------------------------
  // Dependent dropdown options
  // --------------------------------------------------

  const studentNames = useMemo(
    () =>
      Array.from(
        new Set(
          studentData
            .map((student) => student.name)
            .filter((name): name is string => Boolean(name)),
        ),
      ),
    [studentData],
  );

  const studentsWithName = useMemo(
    () =>
      search.name
        ? studentData.filter((student) => student.name === search.name)
        : [],
    [studentData, search.name],
  );

  const classOptions = useMemo(
    () =>
      Array.from(
        new Set(
          studentsWithName
            .map((student) => student.admission)
            .filter(Boolean),
        ),
      ),
    [studentsWithName],
  );

  const rollOptions = useMemo(
    () =>
      Array.from(
        new Set(
          studentsWithName
            .filter((student) => student.admission === search.admission)
            .map((student) => student.roll)
            .filter((roll) => roll !== undefined && roll !== null && roll !== "")
            .map((roll) => String(roll)),
        ),
      ),
    [studentsWithName, search.admission],
  );

  // --------------------------------------------------
  // Handlers
  // --------------------------------------------------

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Any change invalidates the previous result.
    setStudentInfo([]);
    setSearchError("");
    setHasSearched(false);

    setSearch((prev) => {
      if (name === "name") return { name: value, admission: "", roll: "" };
      if (name === "admission") return { ...prev, admission: value, roll: "" };
      return { ...prev, roll: value };
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, admission, roll } = search;
    if (!name || !admission || !roll) return;

    const result = studentData.filter(
      (student) =>
        student.name === name &&
        student.admission === admission &&
        String(student.roll) === roll,
    );

    setStudentInfo(result);
    setHasSearched(true);
    setSearchError(result.length === 0 ? t("student.noMatch") : "");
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
      <div className="mx-auto w-full max-w-7xl space-y-6">
        {/* HEADER */}

        <header className="flex items-end justify-between gap-4">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("student.infoTitle")}
          </h1>

          {studentInfo.length > 0 && (
            <PrintButton handlePrint={handlePrint} />
          )}
        </header>

        {/* SEARCH */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
          >
            <SelectField
              id="student-name"
              label={t("student.nameLabel")}
              name="name"
              value={search.name}
              onChange={handleChange}
              options={studentNames}
              placeholder={isLoading ? t("status.loading") : t("student.selectName")}
              disabled={isLoading}
            />

            <SelectField
              id="student-class"
              label={t("student.class")}
              name="admission"
              value={search.admission}
              onChange={handleChange}
              options={classOptions}
              placeholder={t("student.selectClass")}
              disabled={!search.name}
            />

            <SelectField
              id="student-roll"
              label={t("student.rollNumber")}
              name="roll"
              value={search.roll}
              onChange={handleChange}
              options={rollOptions}
              placeholder={t("student.selectRoll")}
              disabled={!search.admission}
            />

            <button
              type="submit"
              disabled={isLoading || isError || !search.roll}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              <Search size={16} aria-hidden="true" />
              {t("student.search")}
            </button>
          </form>

          {isError && (
            <p role="alert" className="mt-4 text-sm text-rose-600">
              {t("student.recordsUnavailable")}
            </p>
          )}

          {searchError && !isError && (
            <p role="status" className="mt-4 text-sm text-amber-700">
              {searchError}
            </p>
          )}
        </section>

        {/* RESULTS */}

        {studentInfo.length > 0 ? (
          <StudentInformation
            componentRef={componentRef}
            studentInfo={studentInfo}
          />
        ) : (
          !hasSearched && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                <Users size={22} aria-hidden="true" />
              </div>

              <p className="mt-4 text-sm text-slate-500">
                {t("student.infoPrompt")}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default StudentInformationPage;
