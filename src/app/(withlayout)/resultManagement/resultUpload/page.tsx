
// "use client";

// import {
//   useMemo,
//   useRef,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
// } from "react";
// import { ChevronDown, Loader2, RotateCcw, Save, Upload, X } from "lucide-react";
// import { toast } from "react-toastify";
// import * as XLSX from "xlsx";
// import {
//   useStudentsQuery,
//   useUploadResultWithFormDataMutation,
// } from "@/redux/api/studentApi";

// // --------------------------------------------------
// // Constants & types
// // --------------------------------------------------

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const CONTROL_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// // One entry per subject. The order here is the order on screen.
// const SUBJECTS = [
//   { label: "Bangla", marks: "banglaMarks", grade: "banglaGrade" },
//   { label: "English", marks: "englishMarks", grade: "englishGrade" },
//   { label: "Mathematics", marks: "mathematicsMarks", grade: "mathematicsGrade" },
//   { label: "Science", marks: "scienceMarks", grade: "scienceGrade" },
//   { label: "Religious Studies", marks: "religiousMarks", grade: "religiousGrade" },
// ] as const;

// type MarksKey = (typeof SUBJECTS)[number]["marks"];
// type GradeKey = (typeof SUBJECTS)[number]["grade"];

// interface ResultFormData {
//   name: string;
//   admission: string;
//   roll: string;
//   banglaMarks: string;
//   banglaGrade: string;
//   englishMarks: string;
//   englishGrade: string;
//   mathematicsMarks: string;
//   mathematicsGrade: string;
//   scienceMarks: string;
//   scienceGrade: string;
//   religiousMarks: string;
//   religiousGrade: string;
// }

// type ImportedResult = {
//   name: string;
//   admission: string;
//   roll: string;
// } & Record<MarksKey, string>;

// interface Student {
//   id?: string;
//   _id?: string;
//   name?: string;
//   admission?: string | number;
//   roll?: string | number;
// }

// const CLEARED_SUBJECTS: Pick<ResultFormData, MarksKey | GradeKey> = {
//   banglaMarks: "",
//   banglaGrade: "",
//   englishMarks: "",
//   englishGrade: "",
//   mathematicsMarks: "",
//   mathematicsGrade: "",
//   scienceMarks: "",
//   scienceGrade: "",
//   religiousMarks: "",
//   religiousGrade: "",
// };

// const INITIAL_FORM: ResultFormData = {
//   name: "",
//   admission: "",
//   roll: "",
//   ...CLEARED_SUBJECTS,
// };

// // --------------------------------------------------
// // Grading
// // --------------------------------------------------

// const getGradeInfo = (marks: number): { grade: string; point: number } => {
//   if (marks >= 80) return { grade: "A+", point: 5.0 };
//   if (marks >= 70) return { grade: "A", point: 4.0 };
//   if (marks >= 60) return { grade: "A-", point: 3.5 };
//   if (marks >= 50) return { grade: "B", point: 3.0 };
//   if (marks >= 40) return { grade: "C", point: 2.0 };
//   if (marks >= 33) return { grade: "D", point: 1.0 };
//   return { grade: "F", point: 0 };
// };

// const getOverallGrade = (point: number): string => {
//   if (point >= 5) return "A+";
//   if (point >= 4) return "A";
//   if (point >= 3.5) return "A-";
//   if (point >= 3) return "B";
//   if (point >= 2) return "C";
//   if (point >= 1) return "D";
//   return "F";
// };

// // Grade for a stored marks string. Empty or out-of-range gives no grade.
// const gradeFromText = (value: string): string => {
//   if (value.trim() === "") return "";

//   const marks = Number(value);
//   if (!Number.isFinite(marks) || marks < 0 || marks > 100) return "";

//   return getGradeInfo(marks).grade;
// };

// // --------------------------------------------------
// // Import helpers
// // --------------------------------------------------

// const normalizeHeader = (value: unknown) =>
//   String(value ?? "")
//     .trim()
//     .toLowerCase()
//     .replace(/[\s_\-./()]+/g, "");

// const getRowValue = (row: Record<string, unknown>, aliases: string[]) => {
//   const wanted = aliases.map(normalizeHeader);
//   const key = Object.keys(row).find((k) => wanted.includes(normalizeHeader(k)));

//   return key ? String(row[key] ?? "").trim() : "";
// };

// // Maps one spreadsheet or Word row to a student result. Rows without a
// // name or roll are skipped.
// const parseImportedRow = (row: Record<string, unknown>): ImportedResult | null => {
//   const name = getRowValue(row, ["name", "studentname", "student", "student_name"]);
//   const roll = getRowValue(row, ["roll", "rollnumber", "rollno", "roll_number"]);

//   if (!name || !roll) return null;

//   return {
//     name,
//     admission: getRowValue(row, ["admission", "class", "classname", "class_name"]),
//     roll,
//     banglaMarks: getRowValue(row, ["bangla", "banglamarks", "banglascore", "bangla_marks"]),
//     englishMarks: getRowValue(row, ["english", "englishmarks", "englishscore", "english_marks"]),
//     mathematicsMarks: getRowValue(row, [
//       "mathematics",
//       "math",
//       "maths",
//       "mathematicsmarks",
//       "mathmarks",
//       "mathscore",
//     ]),
//     scienceMarks: getRowValue(row, ["science", "sciencemarks", "sciencescore", "science_marks"]),
//     religiousMarks: getRowValue(row, [
//       "religious",
//       "religiousstudies",
//       "religiousmarks",
//       "religion",
//       "religionmarks",
//     ]),
//   };
// };

// // Throws if the file has no usable rows or any marks are out of range.
// const validateImportedResults = (results: ImportedResult[]) => {
//   if (results.length === 0) {
//     throw new Error("No student result rows were found in the file.");
//   }

//   results.forEach((item, index) => {
//     SUBJECTS.forEach(({ marks, label }) => {
//       const value = item[marks].trim();
//       if (value === "") return;

//       const n = Number(value);
//       if (!Number.isFinite(n) || n < 0 || n > 100) {
//         throw new Error(`Invalid ${label} marks in row ${index + 2} (${item.name}).`);
//       }
//     });
//   });

//   return results;
// };

// const importExcel = async (file: File): Promise<ImportedResult[]> => {
//   const workbook = XLSX.read(await file.arrayBuffer(), { type: "array" });
//   const sheetName = workbook.SheetNames[0];

//   if (!sheetName) throw new Error("The Excel file has no sheets.");

//   const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
//     workbook.Sheets[sheetName],
//     { defval: "" },
//   );

//   return validateImportedResults(
//     rows
//       .map(parseImportedRow)
//       .filter((item): item is ImportedResult => Boolean(item)),
//   );
// };

// // Word: the results must be in the first table. The first row is the header.
// const importWord = async (file: File): Promise<ImportedResult[]> => {
//   const JSZip = (await import("jszip")).default;

//   const zip = await JSZip.loadAsync(await file.arrayBuffer());
//   const documentXml = zip.file("word/document.xml");

//   if (!documentXml) throw new Error("This is not a valid Word document.");

//   const xml = await documentXml.async("text");
//   const doc = new DOMParser().parseFromString(xml, "application/xml");

//   if (doc.querySelector("parsererror")) {
//     throw new Error("The Word document could not be read.");
//   }

//   const table = doc.getElementsByTagName("w:tbl")[0];
//   if (!table) throw new Error("The Word file must contain a results table.");

//   const rows = Array.from(table.getElementsByTagName("w:tr"));
//   if (rows.length < 2) {
//     throw new Error("The results table needs a header row and at least one student.");
//   }

//   const cellText = (cell: Element) =>
//     Array.from(cell.getElementsByTagName("w:t"))
//       .map((node) => node.textContent ?? "")
//       .join("")
//       .trim();

//   const cellsOf = (row: Element) =>
//     Array.from(row.getElementsByTagName("w:tc")).map(cellText);

//   const headers = cellsOf(rows[0]);

//   const records = rows.slice(1).map((row) => {
//     const values = cellsOf(row);
//     const record: Record<string, unknown> = {};

//     headers.forEach((header, i) => {
//       record[header] = values[i] ?? "";
//     });

//     return record;
//   });

//   return validateImportedResults(
//     records
//       .map(parseImportedRow)
//       .filter((item): item is ImportedResult => Boolean(item)),
//   );
// };

// // --------------------------------------------------
// // Small UI pieces
// // --------------------------------------------------

// type SelectFieldProps = {
//   id: string;
//   label: string;
//   name: string;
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

// const SubjectRow = ({
//   label,
//   marksName,
//   marksValue,
//   gradeValue,
//   disabled,
//   onChange,
// }: {
//   label: string;
//   marksName: MarksKey;
//   marksValue: string;
//   gradeValue: string;
//   disabled: boolean;
//   onChange: (e: ChangeEvent<HTMLInputElement>) => void;
// }) => {
//   const gradeTone =
//     gradeValue === "F"
//       ? "text-rose-600"
//       : gradeValue
//         ? "text-emerald-700"
//         : "text-slate-300";

//   return (
//     <div className="grid grid-cols-[1fr_7rem_3rem] items-center gap-4 px-4 py-3">
//       <label htmlFor={marksName} className="text-sm font-medium text-slate-900">
//         {label}
//       </label>

//       <input
//         id={marksName}
//         name={marksName}
//         type="text"
//         inputMode="numeric"
//         autoComplete="off"
//         placeholder="0–100"
//         value={marksValue}
//         onChange={onChange}
//         disabled={disabled}
//         className={`${CONTROL_CLASS} text-right tabular-nums`}
//       />

//       <span className={`text-center text-sm font-semibold tabular-nums ${gradeTone}`}>
//         {gradeValue || "–"}
//       </span>
//     </div>
//   );
// };

// const ResultStat = ({
//   label,
//   value,
//   suffix,
//   tone = "default",
// }: {
//   label: string;
//   value: string;
//   suffix?: string;
//   tone?: "default" | "fail";
// }) => (
//   <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
//     <dt className="text-xs font-medium text-slate-500">{label}</dt>
//     <dd
//       className={`mt-1 text-2xl font-semibold tracking-tight tabular-nums ${
//         tone === "fail" ? "text-rose-600" : "text-slate-900"
//       }`}
//     >
//       {value}
//       {suffix && <span className="ml-1 text-sm font-normal text-slate-400">{suffix}</span>}
//     </dd>
//   </div>
// );

// // --------------------------------------------------
// // Page
// // --------------------------------------------------

// const ResultUploadPage = () => {
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const [formData, setFormData] = useState<ResultFormData>(INITIAL_FORM);
//   const [importedResults, setImportedResults] = useState<ImportedResult[]>([]);
//   const [importedFileName, setImportedFileName] = useState("");
//   const [isImporting, setIsImporting] = useState(false);

//   // --------------------------------------------------
//   // Data
//   // --------------------------------------------------

//   const { data, isLoading } = useStudentsQuery({
//     limit: 100,
//     page: 1,
//     sortBy: "",
//     sortOrder: "",
//   });

//   const students: Student[] = useMemo(() => data?.students ?? [], [data]);

//   const [uploadResultWithFormData, { isLoading: isUploading }] =
//     useUploadResultWithFormDataMutation();

//   const studentNames = useMemo(
//     () =>
//       Array.from(
//         new Set(students.map((s) => s.name?.trim()).filter((n): n is string => Boolean(n))),
//       ).sort((a, b) => a.localeCompare(b)),
//     [students],
//   );

//   const availableClasses = useMemo(
//     () =>
//       formData.name
//         ? Array.from(
//             new Set(
//               students
//                 .filter((s) => s.name === formData.name)
//                 .map((s) => s.admission)
//                 .filter((v) => v !== undefined && v !== null && v !== "")
//                 .map(String),
//             ),
//           )
//         : [],
//     [students, formData.name],
//   );

//   const availableRolls = useMemo(
//     () =>
//       formData.name && formData.admission
//         ? Array.from(
//             new Set(
//               students
//                 .filter(
//                   (s) =>
//                     s.name === formData.name &&
//                     String(s.admission) === formData.admission,
//                 )
//                 .map((s) => s.roll)
//                 .filter((v) => v !== undefined && v !== null && v !== "")
//                 .map(String),
//             ),
//           )
//         : [],
//     [students, formData.name, formData.admission],
//   );

//   const selectedStudent = useMemo(
//     () =>
//       students.find(
//         (s) =>
//           s.name === formData.name &&
//           String(s.admission) === formData.admission &&
//           String(s.roll) === formData.roll,
//       ),
//     [students, formData.name, formData.admission, formData.roll],
//   );

//   // --------------------------------------------------
//   // Imported marks
//   // --------------------------------------------------

//   // Finds the imported row for a student. Matches name, class and roll,
//   // falling back to name and roll when the class in the file differs.
//   const findImported = (
//     list: ImportedResult[],
//     name: string,
//     admission: string,
//     roll: string,
//   ) => {
//     const n = name.trim().toLowerCase();
//     const r = roll.trim();

//     return (
//       list.find(
//         (item) =>
//           item.name.trim().toLowerCase() === n &&
//           item.admission.trim() === admission.trim() &&
//           item.roll.trim() === r,
//       ) ??
//       list.find((item) => item.name.trim().toLowerCase() === n && item.roll.trim() === r)
//     );
//   };

//   const applyImported = (imported: ImportedResult, base: ResultFormData): ResultFormData => {
//     const next = { ...base };

//     SUBJECTS.forEach(({ marks, grade }) => {
//       const value = imported[marks].trim();
//       next[marks] = value;
//       next[grade] = gradeFromText(value);
//     });

//     return next;
//   };

//   // --------------------------------------------------
//   // Handlers
//   // --------------------------------------------------

//   const handleChange = (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setFormData((prev) => {
//       if (name === "name") {
//         return { ...prev, name: value, admission: "", roll: "", ...CLEARED_SUBJECTS };
//       }

//       if (name === "admission") {
//         return { ...prev, admission: value, roll: "", ...CLEARED_SUBJECTS };
//       }

//       if (name === "roll") {
//         const next = { ...prev, roll: value };
//         const imported = findImported(importedResults, prev.name, prev.admission, value);

//         return imported ? applyImported(imported, next) : next;
//       }

//       const subject = SUBJECTS.find((s) => s.marks === name);

//       if (subject) {
//         if (value === "") {
//           return { ...prev, [subject.marks]: "", [subject.grade]: "" };
//         }

//         const marks = Number(value);

//         // Only clamp when out of range, so typing a decimal point is not overwritten.
//         if (Number.isFinite(marks) && (marks < 0 || marks > 100)) {
//           const clamped = String(marks < 0 ? 0 : 100);
//           return { ...prev, [subject.marks]: clamped, [subject.grade]: gradeFromText(clamped) };
//         }

//         return { ...prev, [subject.marks]: value, [subject.grade]: gradeFromText(value) };
//       }

//       return { ...prev, [name]: value };
//     });
//   };

//   const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];

//     // Clear the input so choosing the same file again still fires onChange.
//     e.target.value = "";

//     if (!file) return;

//     setIsImporting(true);

//     try {
//       const extension = file.name.split(".").pop()?.toLowerCase();

//       let results: ImportedResult[];

//       if (extension === "xlsx" || extension === "xls") {
//         results = await importExcel(file);
//       } else if (extension === "docx") {
//         results = await importWord(file);
//       } else {
//         throw new Error("Choose an Excel (.xlsx, .xls) or Word (.docx) file.");
//       }

//       setImportedResults(results);
//       setImportedFileName(file.name);

//       // If a student is already selected, fill their marks straight away.
//       const match =
//         formData.name && formData.admission && formData.roll
//           ? findImported(results, formData.name, formData.admission, formData.roll)
//           : undefined;

//       if (match) {
//         setFormData((prev) => applyImported(match, prev));
//         toast.success("Marks loaded for the selected student.");
//       } else {
//         toast.success(`${results.length} student result(s) imported.`);
//       }
//     } catch (error) {
//       console.error("Import error:", error);
//       toast.error(error instanceof Error ? error.message : "Could not read the file.");
//       setImportedResults([]);
//       setImportedFileName("");
//     } finally {
//       setIsImporting(false);
//     }
//   };

//   const removeImportedFile = () => {
//     setImportedResults([]);
//     setImportedFileName("");
//   };

//   const handleReset = () => {
//     setFormData(INITIAL_FORM);
//     setImportedResults([]);
//     setImportedFileName("");
//   };

//   // --------------------------------------------------
//   // Result calculation
//   // --------------------------------------------------

//   const result = useMemo(() => {
//     const marks = SUBJECTS.map((s) => formData[s.marks])
//       .filter((value) => value.trim() !== "" && Number.isFinite(Number(value)))
//       .map(Number);

//     const completed = marks.length;

//     if (completed === 0) {
//       return {
//         total: 0,
//         average: 0,
//         point: 0,
//         grade: "",
//         completed,
//         isComplete: false,
//         hasFailed: false,
//       };
//     }

//     const total = marks.reduce((sum, m) => sum + m, 0);
//     const point = marks.reduce((sum, m) => sum + getGradeInfo(m).point, 0) / completed;
//     const hasFailed = marks.some((m) => m < 33);

//     return {
//       total,
//       average: total / completed,
//       point,
//       grade: hasFailed ? "F" : getOverallGrade(point),
//       completed,
//       isComplete: completed === SUBJECTS.length,
//       hasFailed,
//     };
//   }, [formData]);

//   // --------------------------------------------------
//   // Submit
//   // --------------------------------------------------

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!formData.name || !formData.admission || !formData.roll) {
//       toast.error("Select a student, class and roll number.");
//       return;
//     }

//     for (const subject of SUBJECTS) {
//       const value = formData[subject.marks].trim();
//       const marks = Number(value);

//       if (value === "") {
//         toast.error(`Enter ${subject.label} marks.`);
//         return;
//       }

//       if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
//         toast.error(`${subject.label} marks must be between 0 and 100.`);
//         return;
//       }
//     }

//     const payload = {
//       name: formData.name,
//       admission: formData.admission,
//       roll: formData.roll,

//       banglaMarks: Number(formData.banglaMarks),
//       banglaGrade: formData.banglaGrade,
//       englishMarks: Number(formData.englishMarks),
//       englishGrade: formData.englishGrade,
//       mathematicsMarks: Number(formData.mathematicsMarks),
//       mathematicsGrade: formData.mathematicsGrade,
//       scienceMarks: Number(formData.scienceMarks),
//       scienceGrade: formData.scienceGrade,
//       religiousMarks: Number(formData.religiousMarks),
//       religiousGrade: formData.religiousGrade,

//       point: result.point.toFixed(2),
//       grade: result.grade,
//     };

//     try {
//       await uploadResultWithFormData(payload).unwrap();
//       toast.success("Result uploaded.");
//       setFormData(INITIAL_FORM);
//     } catch (error: any) {
//       console.error("Result upload error:", error);
//       toast.error(error?.data?.message || error?.message || "Could not upload the result.");
//     }
//   };

//   const busy = isImporting || isUploading;

//   // --------------------------------------------------
//   // Page
//   // --------------------------------------------------

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-4xl space-y-6">
//         <header>
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Upload results
//           </h1>
//         </header>

//         {/* IMPORT */}

//         <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <h2 className="text-sm font-semibold text-slate-900">Import from file</h2>
//               <p className="mt-1 text-sm text-slate-500">
//                 Excel (.xlsx, .xls) or Word (.docx, results in a table). Columns: Name,
//                 Class, Roll, then each subject.
//               </p>
//             </div>

//             <label
//               htmlFor="result-file"
//               className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING} ${
//                 busy ? "pointer-events-none opacity-50" : ""
//               }`}
//             >
//               {isImporting ? (
//                 <Loader2 size={16} className="animate-spin" aria-hidden="true" />
//               ) : (
//                 <Upload size={16} aria-hidden="true" />
//               )}
//               {isImporting ? "Reading file…" : "Choose file"}
//             </label>

//             <input
//               ref={fileInputRef}
//               id="result-file"
//               type="file"
//               accept=".xlsx,.xls,.docx"
//               onChange={handleFileChange}
//               disabled={busy}
//               className="sr-only"
//             />
//           </div>

//           {importedFileName && (
//             <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-emerald-50 px-4 py-3">
//               <p className="min-w-0 truncate text-sm text-emerald-800">
//                 <span className="font-semibold">{importedFileName}</span>
//                 <span className="mx-2 text-emerald-300">·</span>
//                 {importedResults.length} {importedResults.length === 1 ? "student" : "students"}
//               </p>

//               <button
//                 type="button"
//                 onClick={removeImportedFile}
//                 aria-label="Clear imported file"
//                 className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-900 ${FOCUS_RING}`}
//               >
//                 <X size={14} aria-hidden="true" />
//                 Clear
//               </button>
//             </div>
//           )}
//         </section>

//         {/* FORM */}

//         <form
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//         >
//           {/* STUDENT */}

//           <section className="p-5 sm:p-6">
//             <h2 className="text-sm font-semibold text-slate-900">Student</h2>

//             <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
//               <SelectField
//                 id="student-name"
//                 label="Name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder={isLoading ? "Loading…" : "Select student"}
//                 options={studentNames}
//                 disabled={isLoading || isUploading}
//               />

//               <SelectField
//                 id="student-class"
//                 label="Class"
//                 name="admission"
//                 value={formData.admission}
//                 onChange={handleChange}
//                 placeholder={formData.name ? "Select class" : "Select student first"}
//                 options={availableClasses}
//                 disabled={!formData.name || isUploading}
//               />

//               <SelectField
//                 id="student-roll"
//                 label="Roll number"
//                 name="roll"
//                 value={formData.roll}
//                 onChange={handleChange}
//                 placeholder={formData.admission ? "Select roll" : "Select class first"}
//                 options={availableRolls}
//                 disabled={!formData.admission || isUploading}
//               />
//             </div>
//           </section>

//           {/* MARKS */}

//           <section className="border-t border-slate-200 p-5 sm:p-6">
//             <div className="flex items-center justify-between">
//               <h2 className="text-sm font-semibold text-slate-900">Marks</h2>

//               <p className="text-sm text-slate-500 tabular-nums">
//                 {result.completed} of {SUBJECTS.length} entered
//               </p>
//             </div>

//             <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
//               <div className="grid grid-cols-[1fr_7rem_3rem] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                 <span>Subject</span>
//                 <span className="text-right">Marks</span>
//                 <span className="text-center">Grade</span>
//               </div>

//               <div className="divide-y divide-slate-100">
//                 {SUBJECTS.map((subject) => (
//                   <SubjectRow
//                     key={subject.marks}
//                     label={subject.label}
//                     marksName={subject.marks}
//                     marksValue={formData[subject.marks]}
//                     gradeValue={formData[subject.grade]}
//                     disabled={isUploading}
//                     onChange={handleChange}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>

//           {/* RESULT */}

//           <section className="border-t border-slate-200 p-5 sm:p-6">
//             <h2 className="text-sm font-semibold text-slate-900">Result</h2>

//             <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
//               <ResultStat
//                 label="Total"
//                 value={result.completed ? String(result.total) : "–"}
//                 suffix={result.isComplete ? "/ 500" : undefined}
//               />
//               <ResultStat
//                 label="Average"
//                 value={result.completed ? result.average.toFixed(2) : "–"}
//               />
//               <ResultStat
//                 label="GPA"
//                 value={result.isComplete ? result.point.toFixed(2) : "–"}
//               />
//               <ResultStat
//                 label="Grade"
//                 value={result.isComplete ? result.grade : "–"}
//                 tone={result.isComplete && result.hasFailed ? "fail" : "default"}
//               />
//             </dl>

//             {result.isComplete && result.hasFailed && (
//               <p className="mt-4 text-sm text-rose-600">
//                 One or more subjects are below 33 marks.
//               </p>
//             )}
//           </section>

//           {/* ACTIONS */}

//           <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
//             <button
//               type="button"
//               onClick={handleReset}
//               disabled={busy}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//             >
//               <RotateCcw size={15} aria-hidden="true" />
//               Reset
//             </button>

//             <button
//               type="submit"
//               disabled={busy || isLoading || !result.isComplete || !selectedStudent}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//             >
//               {isUploading ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" aria-hidden="true" />
//                   Uploading…
//                 </>
//               ) : (
//                 <>
//                   <Save size={16} aria-hidden="true" />
//                   Upload result
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ResultUploadPage;


"use client";

import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ChevronDown, Loader2, RotateCcw, Save, Upload, X } from "lucide-react";
import { toast } from "react-toastify";
import * as XLSX from "xlsx";
import {
  useStudentsQuery,
  useUploadResultWithFormDataMutation,
} from "@/redux/api/studentApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants & types
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

type Translate = (key: string) => string;

// One entry per subject. The order here is the order on screen.
const SUBJECTS = [
  { labelKey: "resultUpload.subjectBangla", marks: "banglaMarks", grade: "banglaGrade" },
  { labelKey: "resultUpload.subjectEnglish", marks: "englishMarks", grade: "englishGrade" },
  { labelKey: "resultUpload.subjectMathematics", marks: "mathematicsMarks", grade: "mathematicsGrade" },
  { labelKey: "resultUpload.subjectScience", marks: "scienceMarks", grade: "scienceGrade" },
  { labelKey: "resultUpload.subjectReligious", marks: "religiousMarks", grade: "religiousGrade" },
] as const;

type MarksKey = (typeof SUBJECTS)[number]["marks"];
type GradeKey = (typeof SUBJECTS)[number]["grade"];

interface ResultFormData {
  name: string;
  admission: string;
  roll: string;
  banglaMarks: string;
  banglaGrade: string;
  englishMarks: string;
  englishGrade: string;
  mathematicsMarks: string;
  mathematicsGrade: string;
  scienceMarks: string;
  scienceGrade: string;
  religiousMarks: string;
  religiousGrade: string;
}

type ImportedResult = {
  name: string;
  admission: string;
  roll: string;
} & Record<MarksKey, string>;

interface Student {
  id?: string;
  _id?: string;
  name?: string;
  admission?: string | number;
  roll?: string | number;
}

const CLEARED_SUBJECTS: Pick<ResultFormData, MarksKey | GradeKey> = {
  banglaMarks: "",
  banglaGrade: "",
  englishMarks: "",
  englishGrade: "",
  mathematicsMarks: "",
  mathematicsGrade: "",
  scienceMarks: "",
  scienceGrade: "",
  religiousMarks: "",
  religiousGrade: "",
};

const INITIAL_FORM: ResultFormData = {
  name: "",
  admission: "",
  roll: "",
  ...CLEARED_SUBJECTS,
};

// --------------------------------------------------
// Helpers
// --------------------------------------------------

// Replaces {name} placeholders, e.g. fill("Roll {roll}", { roll: 4 })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

// Converts Bangla, Arabic-Indic and Devanagari digits to ASCII so that
// Number() can read marks and roll numbers typed in those scripts.
const DIGIT_GROUPS = ["০১২৩৪৫৬৭৮৯", "٠١٢٣٤٥٦٧٨٩", "०१२३४५६७८९"];

const toAsciiDigits = (value: string) =>
  value.replace(/[০-৯٠-٩०-९]/g, (char) => {
    for (const group of DIGIT_GROUPS) {
      const index = group.indexOf(char);
      if (index !== -1) return String(index);
    }
    return char;
  });

// --------------------------------------------------
// Grading
// --------------------------------------------------

const getGradeInfo = (marks: number): { grade: string; point: number } => {
  if (marks >= 80) return { grade: "A+", point: 5.0 };
  if (marks >= 70) return { grade: "A", point: 4.0 };
  if (marks >= 60) return { grade: "A-", point: 3.5 };
  if (marks >= 50) return { grade: "B", point: 3.0 };
  if (marks >= 40) return { grade: "C", point: 2.0 };
  if (marks >= 33) return { grade: "D", point: 1.0 };
  return { grade: "F", point: 0 };
};

const getOverallGrade = (point: number): string => {
  if (point >= 5) return "A+";
  if (point >= 4) return "A";
  if (point >= 3.5) return "A-";
  if (point >= 3) return "B";
  if (point >= 2) return "C";
  if (point >= 1) return "D";
  return "F";
};

// Grade for a stored marks string. Empty or out-of-range gives no grade.
const gradeFromText = (value: string): string => {
  if (value.trim() === "") return "";

  const marks = Number(toAsciiDigits(value));
  if (!Number.isFinite(marks) || marks < 0 || marks > 100) return "";

  return getGradeInfo(marks).grade;
};

// --------------------------------------------------
// Import helpers
// --------------------------------------------------

const normalizeHeader = (value: unknown) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s_\-./()]+/g, "");

const getRowValue = (row: Record<string, unknown>, aliases: string[]) => {
  const wanted = aliases.map(normalizeHeader);
  const key = Object.keys(row).find((k) => wanted.includes(normalizeHeader(k)));

  return key ? toAsciiDigits(String(row[key] ?? "").trim()) : "";
};

// Maps one spreadsheet or Word row to a student result. Rows without a
// name or roll are skipped.
const parseImportedRow = (row: Record<string, unknown>): ImportedResult | null => {
  const name = getRowValue(row, ["name", "studentname", "student", "student_name"]);
  const roll = getRowValue(row, ["roll", "rollnumber", "rollno", "roll_number"]);

  if (!name || !roll) return null;

  return {
    name,
    admission: getRowValue(row, ["admission", "class", "classname", "class_name"]),
    roll,
    banglaMarks: getRowValue(row, ["bangla", "banglamarks", "banglascore", "bangla_marks"]),
    englishMarks: getRowValue(row, ["english", "englishmarks", "englishscore", "english_marks"]),
    mathematicsMarks: getRowValue(row, [
      "mathematics",
      "math",
      "maths",
      "mathematicsmarks",
      "mathmarks",
      "mathscore",
    ]),
    scienceMarks: getRowValue(row, ["science", "sciencemarks", "sciencescore", "science_marks"]),
    religiousMarks: getRowValue(row, [
      "religious",
      "religiousstudies",
      "religiousmarks",
      "religion",
      "religionmarks",
    ]),
  };
};

// Throws if the file has no usable rows or any marks are out of range.
const validateImportedResults = (results: ImportedResult[], t: Translate) => {
  if (results.length === 0) {
    throw new Error(t("resultUpload.noRows"));
  }

  results.forEach((item, index) => {
    SUBJECTS.forEach(({ marks, labelKey }) => {
      const value = item[marks].trim();
      if (value === "") return;

      const n = Number(value);
      if (!Number.isFinite(n) || n < 0 || n > 100) {
        throw new Error(
          fill(t("resultUpload.invalidMarks"), {
            subject: t(labelKey),
            row: index + 2,
            name: item.name,
          }),
        );
      }
    });
  });

  return results;
};

const importExcel = async (file: File, t: Translate): Promise<ImportedResult[]> => {
  const workbook = XLSX.read(await file.arrayBuffer(), { type: "array" });
  const sheetName = workbook.SheetNames[0];

  if (!sheetName) throw new Error(t("resultUpload.noSheets"));

  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
    workbook.Sheets[sheetName],
    { defval: "" },
  );

  return validateImportedResults(
    rows
      .map(parseImportedRow)
      .filter((item): item is ImportedResult => Boolean(item)),
    t,
  );
};

// Word: the results must be in the first table. The first row is the header.
const importWord = async (file: File, t: Translate): Promise<ImportedResult[]> => {
  const JSZip = (await import("jszip")).default;

  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const documentXml = zip.file("word/document.xml");

  if (!documentXml) throw new Error(t("resultUpload.invalidWord"));

  const xml = await documentXml.async("text");
  const doc = new DOMParser().parseFromString(xml, "application/xml");

  if (doc.querySelector("parsererror")) {
    throw new Error(t("resultUpload.wordParseError"));
  }

  const table = doc.getElementsByTagName("w:tbl")[0];
  if (!table) throw new Error(t("resultUpload.noTable"));

  const rows = Array.from(table.getElementsByTagName("w:tr"));
  if (rows.length < 2) {
    throw new Error(t("resultUpload.tableTooShort"));
  }

  const cellText = (cell: Element) =>
    Array.from(cell.getElementsByTagName("w:t"))
      .map((node) => node.textContent ?? "")
      .join("")
      .trim();

  const cellsOf = (row: Element) =>
    Array.from(row.getElementsByTagName("w:tc")).map(cellText);

  const headers = cellsOf(rows[0]);

  const records = rows.slice(1).map((row) => {
    const values = cellsOf(row);
    const record: Record<string, unknown> = {};

    headers.forEach((header, i) => {
      record[header] = values[i] ?? "";
    });

    return record;
  });

  return validateImportedResults(
    records
      .map(parseImportedRow)
      .filter((item): item is ImportedResult => Boolean(item)),
    t,
  );
};

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

type SelectFieldProps = {
  id: string;
  label: string;
  name: string;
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

const SubjectRow = ({
  label,
  marksName,
  marksValue,
  gradeValue,
  placeholder,
  disabled,
  onChange,
}: {
  label: string;
  marksName: MarksKey;
  marksValue: string;
  gradeValue: string;
  placeholder: string;
  disabled: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) => {
  const gradeTone =
    gradeValue === "F"
      ? "text-rose-600"
      : gradeValue
        ? "text-emerald-700"
        : "text-slate-300";

  return (
    <div className="grid grid-cols-[1fr_7rem_3rem] items-center gap-4 px-4 py-3">
      <label htmlFor={marksName} className="text-sm font-medium text-slate-900">
        {label}
      </label>

      <input
        id={marksName}
        name={marksName}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={placeholder}
        value={marksValue}
        onChange={onChange}
        disabled={disabled}
        className={`${CONTROL_CLASS} text-right tabular-nums`}
      />

      <span className={`text-center text-sm font-semibold tabular-nums ${gradeTone}`}>
        {gradeValue || "–"}
      </span>
    </div>
  );
};

const ResultStat = ({
  label,
  value,
  suffix,
  tone = "default",
}: {
  label: string;
  value: string;
  suffix?: string;
  tone?: "default" | "fail";
}) => (
  <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
    <dt className="text-xs font-medium text-slate-500">{label}</dt>
    <dd
      className={`mt-1 text-2xl font-semibold tracking-tight tabular-nums ${
        tone === "fail" ? "text-rose-600" : "text-slate-900"
      }`}
    >
      {value}
      {suffix && <span className="ml-1 text-sm font-normal text-slate-400">{suffix}</span>}
    </dd>
  </div>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const ResultUploadPage = () => {
  const { t, language } = useLocale();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Number formatting follows the language in use.
  const formatNumber = (value: number, fractionDigits = 0) => {
    try {
      return new Intl.NumberFormat(language, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(value);
    } catch {
      return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(value);
    }
  };

  const [formData, setFormData] = useState<ResultFormData>(INITIAL_FORM);
  const [importedResults, setImportedResults] = useState<ImportedResult[]>([]);
  const [importedFileName, setImportedFileName] = useState("");
  const [isImporting, setIsImporting] = useState(false);

  // --------------------------------------------------
  // Data
  // --------------------------------------------------

  const { data, isLoading } = useStudentsQuery({
    limit: 100,
    page: 1,
    sortBy: "",
    sortOrder: "",
  });

  const students: Student[] = useMemo(() => data?.students ?? [], [data]);

  const [uploadResultWithFormData, { isLoading: isUploading }] =
    useUploadResultWithFormDataMutation();

  const studentNames = useMemo(
    () =>
      Array.from(
        new Set(students.map((s) => s.name?.trim()).filter((n): n is string => Boolean(n))),
      ).sort((a, b) => a.localeCompare(b, language)),
    [students, language],
  );

  const availableClasses = useMemo(
    () =>
      formData.name
        ? Array.from(
            new Set(
              students
                .filter((s) => s.name === formData.name)
                .map((s) => s.admission)
                .filter((v) => v !== undefined && v !== null && v !== "")
                .map(String),
            ),
          )
        : [],
    [students, formData.name],
  );

  const availableRolls = useMemo(
    () =>
      formData.name && formData.admission
        ? Array.from(
            new Set(
              students
                .filter(
                  (s) =>
                    s.name === formData.name &&
                    String(s.admission) === formData.admission,
                )
                .map((s) => s.roll)
                .filter((v) => v !== undefined && v !== null && v !== "")
                .map(String),
            ),
          )
        : [],
    [students, formData.name, formData.admission],
  );

  const selectedStudent = useMemo(
    () =>
      students.find(
        (s) =>
          s.name === formData.name &&
          String(s.admission) === formData.admission &&
          String(s.roll) === formData.roll,
      ),
    [students, formData.name, formData.admission, formData.roll],
  );

  // --------------------------------------------------
  // Imported marks
  // --------------------------------------------------

  // Finds the imported row for a student. Matches name, class and roll,
  // falling back to name and roll when the class in the file differs.
  const findImported = (
    list: ImportedResult[],
    name: string,
    admission: string,
    roll: string,
  ) => {
    const n = name.trim().toLowerCase();
    const r = roll.trim();

    return (
      list.find(
        (item) =>
          item.name.trim().toLowerCase() === n &&
          item.admission.trim() === admission.trim() &&
          item.roll.trim() === r,
      ) ??
      list.find((item) => item.name.trim().toLowerCase() === n && item.roll.trim() === r)
    );
  };

  const applyImported = (imported: ImportedResult, base: ResultFormData): ResultFormData => {
    const next = { ...base };

    SUBJECTS.forEach(({ marks, grade }) => {
      const value = imported[marks].trim();
      next[marks] = value;
      next[grade] = gradeFromText(value);
    });

    return next;
  };

  // --------------------------------------------------
  // Handlers
  // --------------------------------------------------

  const handleChange = (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      if (name === "name") {
        return { ...prev, name: value, admission: "", roll: "", ...CLEARED_SUBJECTS };
      }

      if (name === "admission") {
        return { ...prev, admission: value, roll: "", ...CLEARED_SUBJECTS };
      }

      if (name === "roll") {
        const next = { ...prev, roll: value };
        const imported = findImported(importedResults, prev.name, prev.admission, value);

        return imported ? applyImported(imported, next) : next;
      }

      const subject = SUBJECTS.find((s) => s.marks === name);

      if (subject) {
        const ascii = toAsciiDigits(value);

        if (ascii === "") {
          return { ...prev, [subject.marks]: "", [subject.grade]: "" };
        }

        const marks = Number(ascii);

        // Only clamp when out of range, so typing a decimal point is not overwritten.
        if (Number.isFinite(marks) && (marks < 0 || marks > 100)) {
          const clamped = String(marks < 0 ? 0 : 100);
          return { ...prev, [subject.marks]: clamped, [subject.grade]: gradeFromText(clamped) };
        }

        return { ...prev, [subject.marks]: ascii, [subject.grade]: gradeFromText(ascii) };
      }

      return { ...prev, [name]: value };
    });
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    // Clear the input so choosing the same file again still fires onChange.
    e.target.value = "";

    if (!file) return;

    setIsImporting(true);

    try {
      const extension = file.name.split(".").pop()?.toLowerCase();

      let results: ImportedResult[];

      if (extension === "xlsx" || extension === "xls") {
        results = await importExcel(file, t);
      } else if (extension === "docx") {
        results = await importWord(file, t);
      } else {
        throw new Error(t("resultUpload.chooseFileType"));
      }

      setImportedResults(results);
      setImportedFileName(file.name);

      // If a student is already selected, fill their marks straight away.
      const match =
        formData.name && formData.admission && formData.roll
          ? findImported(results, formData.name, formData.admission, formData.roll)
          : undefined;

      if (match) {
        setFormData((prev) => applyImported(match, prev));
        toast.success(t("resultUpload.marksLoaded"));
      } else {
        toast.success(
          fill(t("resultUpload.rowsImported"), {
            count: formatNumber(results.length),
          }),
        );
      }
    } catch (error) {
      console.error("Import error:", error);
      toast.error(
        error instanceof Error && error.message
          ? error.message
          : t("resultUpload.readError"),
      );
      setImportedResults([]);
      setImportedFileName("");
    } finally {
      setIsImporting(false);
    }
  };

  const removeImportedFile = () => {
    setImportedResults([]);
    setImportedFileName("");
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setImportedResults([]);
    setImportedFileName("");
  };

  // --------------------------------------------------
  // Result calculation
  // --------------------------------------------------

  const result = useMemo(() => {
    const marks = SUBJECTS.map((s) => toAsciiDigits(formData[s.marks]))
      .filter((value) => value.trim() !== "" && Number.isFinite(Number(value)))
      .map(Number);

    const completed = marks.length;

    if (completed === 0) {
      return {
        total: 0,
        average: 0,
        point: 0,
        grade: "",
        completed,
        isComplete: false,
        hasFailed: false,
      };
    }

    const total = marks.reduce((sum, m) => sum + m, 0);
    const point = marks.reduce((sum, m) => sum + getGradeInfo(m).point, 0) / completed;
    const hasFailed = marks.some((m) => m < 33);

    return {
      total,
      average: total / completed,
      point,
      grade: hasFailed ? "F" : getOverallGrade(point),
      completed,
      isComplete: completed === SUBJECTS.length,
      hasFailed,
    };
  }, [formData]);

  // --------------------------------------------------
  // Submit
  // --------------------------------------------------

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.admission || !formData.roll) {
      toast.error(t("resultUpload.selectRequired"));
      return;
    }

    for (const subject of SUBJECTS) {
      const value = toAsciiDigits(formData[subject.marks]).trim();
      const marks = Number(value);

      if (value === "") {
        toast.error(fill(t("resultUpload.enterMarks"), { subject: t(subject.labelKey) }));
        return;
      }

      if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
        toast.error(fill(t("resultUpload.marksRange"), { subject: t(subject.labelKey) }));
        return;
      }
    }

    const payload = {
      name: formData.name,
      admission: formData.admission,
      roll: formData.roll,

      banglaMarks: Number(toAsciiDigits(formData.banglaMarks)),
      banglaGrade: formData.banglaGrade,
      englishMarks: Number(toAsciiDigits(formData.englishMarks)),
      englishGrade: formData.englishGrade,
      mathematicsMarks: Number(toAsciiDigits(formData.mathematicsMarks)),
      mathematicsGrade: formData.mathematicsGrade,
      scienceMarks: Number(toAsciiDigits(formData.scienceMarks)),
      scienceGrade: formData.scienceGrade,
      religiousMarks: Number(toAsciiDigits(formData.religiousMarks)),
      religiousGrade: formData.religiousGrade,

      point: result.point.toFixed(2),
      grade: result.grade,
    };

    try {
      await uploadResultWithFormData(payload).unwrap();
      toast.success(t("resultUpload.uploaded"));
      setFormData(INITIAL_FORM);
    } catch (error: any) {
      console.error("Result upload error:", error);
      toast.error(
        error?.data?.message || error?.message || t("resultUpload.uploadError"),
      );
    }
  };

  const busy = isImporting || isUploading;

  const studentCountLabel = `${formatNumber(importedResults.length)} ${t(
    importedResults.length === 1 ? "resultUpload.student" : "resultUpload.students",
  )}`;

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <header>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("resultUpload.title")}
          </h1>
        </header>

        {/* IMPORT */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                {t("resultUpload.importTitle")}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {t("resultUpload.importDescription")}
              </p>
            </div>

            <label
              htmlFor="result-file"
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING} ${
                busy ? "pointer-events-none opacity-50" : ""
              }`}
            >
              {isImporting ? (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <Upload size={16} aria-hidden="true" />
              )}
              {isImporting
                ? t("resultUpload.readingFile")
                : t("resultUpload.chooseFile")}
            </label>

            <input
              ref={fileInputRef}
              id="result-file"
              type="file"
              accept=".xlsx,.xls,.docx"
              onChange={handleFileChange}
              disabled={busy}
              className="sr-only"
            />
          </div>

          {importedFileName && (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-emerald-50 px-4 py-3">
              <p className="min-w-0 truncate text-sm text-emerald-800">
                <span className="font-semibold">{importedFileName}</span>
                <span className="mx-2 text-emerald-300">·</span>
                {studentCountLabel}
              </p>

              <button
                type="button"
                onClick={removeImportedFile}
                aria-label={t("resultUpload.clearFile")}
                className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-900 ${FOCUS_RING}`}
              >
                <X size={14} aria-hidden="true" />
                {t("resultUpload.clear")}
              </button>
            </div>
          )}
        </section>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          {/* STUDENT */}

          <section className="p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("resultUpload.studentSection")}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <SelectField
                id="student-name"
                label={t("resultUpload.name")}
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={
                  isLoading
                    ? t("resultUpload.loading")
                    : t("resultUpload.selectStudent")
                }
                options={studentNames}
                disabled={isLoading || isUploading}
              />

              <SelectField
                id="student-class"
                label={t("resultUpload.class")}
                name="admission"
                value={formData.admission}
                onChange={handleChange}
                placeholder={
                  formData.name
                    ? t("resultUpload.selectClass")
                    : t("resultUpload.selectClassFirst")
                }
                options={availableClasses}
                disabled={!formData.name || isUploading}
              />

              <SelectField
                id="student-roll"
                label={t("resultUpload.rollNumber")}
                name="roll"
                value={formData.roll}
                onChange={handleChange}
                placeholder={
                  formData.admission
                    ? t("resultUpload.selectRoll")
                    : t("resultUpload.selectClassFirst")
                }
                options={availableRolls}
                disabled={!formData.admission || isUploading}
              />
            </div>
          </section>

          {/* MARKS */}

          <section className="border-t border-slate-200 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("resultUpload.marks")}
              </h2>

              <p className="text-sm text-slate-500 tabular-nums">
                {fill(t("resultUpload.entered"), {
                  completed: formatNumber(result.completed),
                  total: formatNumber(SUBJECTS.length),
                })}
              </p>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              <div className="grid grid-cols-[1fr_7rem_3rem] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <span>{t("resultUpload.subject")}</span>
                <span className="text-right">{t("resultUpload.marks")}</span>
                <span className="text-center">{t("resultUpload.grade")}</span>
              </div>

              <div className="divide-y divide-slate-100">
                {SUBJECTS.map((subject) => (
                  <SubjectRow
                    key={subject.marks}
                    label={t(subject.labelKey)}
                    marksName={subject.marks}
                    marksValue={formData[subject.marks]}
                    gradeValue={formData[subject.grade]}
                    placeholder={t("resultUpload.marksPlaceholder")}
                    disabled={isUploading}
                    onChange={handleChange}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* RESULT */}

          <section className="border-t border-slate-200 p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">
              {t("resultUpload.result")}
            </h2>

            <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <ResultStat
                label={t("resultUpload.total")}
                value={result.completed ? formatNumber(result.total) : "–"}
                suffix={result.isComplete ? t("resultUpload.outOf") : undefined}
              />
              <ResultStat
                label={t("resultUpload.average")}
                value={result.completed ? formatNumber(result.average, 2) : "–"}
              />
              <ResultStat
                label={t("resultUpload.gpa")}
                value={result.isComplete ? formatNumber(result.point, 2) : "–"}
              />
              <ResultStat
                label={t("resultUpload.grade")}
                value={result.isComplete ? result.grade : "–"}
                tone={result.isComplete && result.hasFailed ? "fail" : "default"}
              />
            </dl>

            {result.isComplete && result.hasFailed && (
              <p className="mt-4 text-sm text-rose-600">
                {t("resultUpload.failedSubjects")}
              </p>
            )}
          </section>

          {/* ACTIONS */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <button
              type="button"
              onClick={handleReset}
              disabled={busy}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
            >
              <RotateCcw size={15} aria-hidden="true" />
              {t("resultUpload.reset")}
            </button>

            <button
              type="submit"
              disabled={busy || isLoading || !result.isComplete || !selectedStudent}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isUploading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  {t("resultUpload.uploading")}
                </>
              ) : (
                <>
                  <Save size={16} aria-hidden="true" />
                  {t("resultUpload.uploadResult")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResultUploadPage;