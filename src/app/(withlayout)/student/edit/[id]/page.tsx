

// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import {
//   useEffect,
//   useRef,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
//   type ReactNode,
// } from "react";
// import { toast } from "react-toastify";
// import { ChevronDown, ImageUp, Loader2, UserRound } from "lucide-react";
// import {
//   useStudentQuery,
//   useUpdateStudentMutation,
// } from "@/redux/api/studentApi";

// /* =========================================================
//    CONSTANTS & TYPES
// ========================================================= */

// const CLASSES = [
//   "One",
//   "Two",
//   "Three",
//   "Four",
//   "Five",
//   "Six",
//   "Seven",
//   "Eight",
//   "Nine",
//   "Ten",
// ];

// const GENDERS = [
//   { value: "male", label: "Male" },
//   { value: "female", label: "Female" },
// ];

// const RELIGIONS = [
//   { value: "islam", label: "Islam" },
//   { value: "hindu", label: "Hindu" },
//   { value: "buddist", label: "Buddhist" },
// ];

// const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// const STUDENTS_HREF = "/student/studentInformation";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const INPUT_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// // Fields chosen from lists or pickers. Once changed, the user's choice
// // takes priority over the saved value.
// type ChoiceKey =
//   | "admission"
//   | "gender"
//   | "religious"
//   | "bloodGroup"
//   | "dateOfBirth";

// type Choices = Partial<Record<ChoiceKey, string>>;

// type StudentRecord = {
//   _id?: string;
//   id?: string;
//   name?: string;
//   roll?: string | number;
//   fatherName?: string;
//   motherName?: string;
//   email?: string;
//   contact?: string;
//   emergencyContactNo?: string;
//   address?: string;
//   admission?: string;
//   gender?: string;
//   religious?: string;
//   bloodGroup?: string;
//   dateOfBirth?: string;
//   image?: string[] | string | null;
// };

// type SelectOption = { value: string; label: string };

// /* =========================================================
//    SMALL UI PIECES
// ========================================================= */

// const Field = ({
//   label,
//   htmlFor,
//   required = false,
//   className = "",
//   children,
// }: {
//   label: string;
//   htmlFor: string;
//   required?: boolean;
//   className?: string;
//   children: ReactNode;
// }) => (
//   <div className={`min-w-0 ${className}`}>
//     <label
//       htmlFor={htmlFor}
//       className="mb-1.5 block text-sm font-medium text-slate-700"
//     >
//       {label}
//       {required && (
//         <span className="ml-0.5 text-rose-500" aria-hidden="true">
//           *
//         </span>
//       )}
//     </label>
//     {children}
//   </div>
// );

// const SelectField = ({
//   id,
//   name,
//   value,
//   placeholder,
//   options,
//   onChange,
//   required,
// }: {
//   id: string;
//   name: ChoiceKey;
//   value: string;
//   placeholder: string;
//   options: SelectOption[];
//   onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
//   required?: boolean;
// }) => (
//   <div className="relative">
//     <select
//       id={id}
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       className={`${INPUT_CLASS} appearance-none pr-9`}
//     >
//       <option value="">{placeholder}</option>
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     <ChevronDown
//       size={16}
//       aria-hidden="true"
//       className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//     />
//   </div>
// );

// const FormSection = ({
//   title,
//   className = "",
//   children,
// }: {
//   title: string;
//   className?: string;
//   children: ReactNode;
// }) => (
//   <section className={className}>
//     <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
//     <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
//   </section>
// );

// /* =========================================================
//    PAGE
// ========================================================= */

// const EditStudentPage = ({ params }: { params: { id: string } }) => {
//   const { id } = params;
//   const router = useRouter();

//   const { data, isLoading, isError } = useStudentQuery(id);
//   const student = data as StudentRecord | undefined;

//   const [updateStudent, { isLoading: isUpdating }] = useUpdateStudentMutation();

//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const [choices, setChoices] = useState<Choices>({});
//   const [newFile, setNewFile] = useState<File | null>(null);
//   const [newPreview, setNewPreview] = useState<string | null>(null);

//   // Release the preview URL when it changes or the page unmounts.
//   useEffect(() => {
//     return () => {
//       if (newPreview) URL.revokeObjectURL(newPreview);
//     };
//   }, [newPreview]);

//   /* ---------- Values ---------- */

//   // A user's choice wins over the saved value.
//   const valueOf = (key: ChoiceKey): string => {
//     const chosen = choices[key];
//     if (chosen !== undefined) return chosen;

//     if (key === "dateOfBirth") {
//       return String(student?.dateOfBirth ?? "").slice(0, 10);
//     }

//     return String(student?.[key] ?? "");
//   };

//   const existingImage: string | null = Array.isArray(student?.image)
//     ? (student?.image[0] ?? null)
//     : (student?.image ?? null);

//   const imageSrc = newPreview ?? existingImage;

//   /* ---------- Handlers ---------- */

//   const handleChoiceChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
//   ) => {
//     const { name, value } = e.target;
//     setChoices((prev) => ({ ...prev, [name]: value }));
//   };

//   const resetFileInput = () => {
//     if (fileInputRef.current) fileInputRef.current.value = "";
//   };

//   const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
//       toast.error("Please choose a JPG, PNG or WebP image.");
//       resetFileInput();
//       return;
//     }

//     if (file.size > MAX_IMAGE_BYTES) {
//       toast.error("The image must be 5 MB or smaller.");
//       resetFileInput();
//       return;
//     }

//     setNewFile(file);
//     setNewPreview(URL.createObjectURL(file));
//   };

//   const discardNewFile = () => {
//     setNewFile(null);
//     setNewPreview(null);
//     resetFileInput();
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const readField = (name: string) =>
//       (
//         form.elements.namedItem(name) as HTMLInputElement | null
//       )?.value.trim() ?? "";

//     const payload = {
//       name: readField("name"),
//       roll: readField("roll"),
//       fatherName: readField("fatherName"),
//       motherName: readField("motherName"),
//       email: readField("email"),
//       contact: readField("contact"),
//       emergencyContactNo: readField("emergencyContactNo"),
//       address: readField("address"),
//       admission: valueOf("admission"),
//       gender: valueOf("gender"),
//       religious: valueOf("religious"),
//       bloodGroup: valueOf("bloodGroup"),
//       dateOfBirth: valueOf("dateOfBirth"),
//     };

//     // Native `required` catches empty fields; this catches whitespace-only input.
//     if (Object.values(payload).some((value) => !value)) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("data", JSON.stringify(payload));

//     // Only send a file when a new photo was chosen.
//     if (newFile) {
//       formData.append("file", newFile);
//     }

//     try {
//       const res = await updateStudent({ id, data: formData }).unwrap();

//       if (res?.id) {
//         toast.success("Student updated.");
//         router.push(STUDENTS_HREF);
//       }
//     } catch (error) {
//       console.error("Update student error:", error);
//       toast.error("Could not update the student. Please try again.");
//     }
//   };

//   /* ---------- States ---------- */

//   if (isLoading) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-slate-50">
//         <Loader2
//           size={24}
//           className="animate-spin text-blue-600"
//           aria-hidden="true"
//         />
//         <p className="text-sm text-slate-500">Loading student…</p>
//       </div>
//     );
//   }

//   if (isError || !student) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
//         <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
//           <h2 className="text-base font-semibold text-slate-900">
//             Student not found
//           </h2>
//           <p className="mt-1 text-sm text-slate-500">
//             This record may have been removed.
//           </p>
//           <button
//             type="button"
//             onClick={() => router.push(STUDENTS_HREF)}
//             className={`mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
//           >
//             Back to students
//           </button>
//         </div>
//       </div>
//     );
//   }

//   /* ---------- Page ---------- */

//   return (
//     <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-3xl">
//         <header className="mb-6">
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Edit student
//           </h1>
//         </header>

//         <form
//           key={student._id ?? student.id ?? id}
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//         >
//           <div className="space-y-8 p-6 sm:p-8">
//             <FormSection title="Personal">
//               <Field
//                 label="Full name"
//                 htmlFor="name"
//                 required
//                 className="sm:col-span-2"
//               >
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   required
//                   defaultValue={student.name ?? ""}
//                   placeholder="e.g. Rahim Uddin"
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field label="Class" htmlFor="admission" required>
//                 <SelectField
//                   id="admission"
//                   name="admission"
//                   value={valueOf("admission")}
//                   onChange={handleChoiceChange}
//                   placeholder="Select class"
//                   options={CLASSES.map((c) => ({ value: c, label: c }))}
//                   required
//                 />
//               </Field>

//               <Field label="Roll number" htmlFor="roll" required>
//                 <input
//                   id="roll"
//                   name="roll"
//                   type="text"
//                   required
//                   defaultValue={student.roll ?? ""}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field label="Gender" htmlFor="gender" required>
//                 <SelectField
//                   id="gender"
//                   name="gender"
//                   value={valueOf("gender")}
//                   onChange={handleChoiceChange}
//                   placeholder="Select gender"
//                   options={GENDERS}
//                   required
//                 />
//               </Field>

//               <Field label="Date of birth" htmlFor="dateOfBirth" required>
//                 <input
//                   id="dateOfBirth"
//                   name="dateOfBirth"
//                   type="date"
//                   required
//                   value={valueOf("dateOfBirth")}
//                   onChange={handleChoiceChange}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field label="Blood group" htmlFor="bloodGroup" required>
//                 <SelectField
//                   id="bloodGroup"
//                   name="bloodGroup"
//                   value={valueOf("bloodGroup")}
//                   onChange={handleChoiceChange}
//                   placeholder="Select blood group"
//                   options={BLOOD_GROUPS.map((g) => ({ value: g, label: g }))}
//                   required
//                 />
//               </Field>

//               <Field label="Religion" htmlFor="religious" required>
//                 <SelectField
//                   id="religious"
//                   name="religious"
//                   value={valueOf("religious")}
//                   onChange={handleChoiceChange}
//                   placeholder="Select religion"
//                   options={RELIGIONS}
//                   required
//                 />
//               </Field>
//             </FormSection>

//             <FormSection
//               title="Family"
//               className="border-t border-slate-200 pt-8"
//             >
//               <Field label="Father's name" htmlFor="fatherName" required>
//                 <input
//                   id="fatherName"
//                   name="fatherName"
//                   type="text"
//                   required
//                   defaultValue={student.fatherName ?? ""}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field label="Mother's name" htmlFor="motherName" required>
//                 <input
//                   id="motherName"
//                   name="motherName"
//                   type="text"
//                   required
//                   defaultValue={student.motherName ?? ""}
//                   className={INPUT_CLASS}
//                 />
//               </Field>
//             </FormSection>

//             <FormSection
//               title="Contact"
//               className="border-t border-slate-200 pt-8"
//             >
//               <Field label="Email" htmlFor="email" required>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   required
//                   defaultValue={student.email ?? ""}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field label="Contact number" htmlFor="contact" required>
//                 <input
//                   id="contact"
//                   name="contact"
//                   type="tel"
//                   required
//                   defaultValue={student.contact ?? ""}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field
//                 label="Emergency contact"
//                 htmlFor="emergencyContactNo"
//                 required
//               >
//                 <input
//                   id="emergencyContactNo"
//                   name="emergencyContactNo"
//                   type="tel"
//                   required
//                   defaultValue={student.emergencyContactNo ?? ""}
//                   className={INPUT_CLASS}
//                 />
//               </Field>

//               <Field
//                 label="Address"
//                 htmlFor="address"
//                 required
//                 className="sm:col-span-2"
//               >
//                 <input
//                   id="address"
//                   name="address"
//                   type="text"
//                   required
//                   defaultValue={student.address ?? ""}
//                   placeholder="House, road, area, city"
//                   className={INPUT_CLASS}
//                 />
//               </Field>
//             </FormSection>

//             {/* PHOTO */}
//             <section className="border-t border-slate-200 pt-8">
//               <h2 className="text-sm font-semibold text-slate-900">Photo</h2>

//               <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
//                 <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
//                   {imageSrc ? (
//                     <Image
//                       src={imageSrc}
//                       alt="Student photo"
//                       fill
//                       unoptimized
//                       className="object-cover"
//                     />
//                   ) : (
//                     <UserRound
//                       size={36}
//                       strokeWidth={1.5}
//                       aria-hidden="true"
//                       className="text-slate-300"
//                     />
//                   )}
//                 </div>

//                 <div className="min-w-0">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <label
//                       htmlFor="student-photo"
//                       className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
//                     >
//                       <ImageUp size={16} aria-hidden="true" />
//                       {newFile ? "Change photo" : "Upload photo"}
//                     </label>

//                     {newFile && (
//                       <button
//                         type="button"
//                         onClick={discardNewFile}
//                         className={`rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 ${FOCUS_RING}`}
//                       >
//                         Undo
//                       </button>
//                     )}
//                   </div>

//                   <p className="mt-2 text-xs text-slate-500">
//                     {newFile ? newFile.name : "JPG, PNG or WebP, up to 5 MB"}
//                   </p>

//                   <input
//                     ref={fileInputRef}
//                     id="student-photo"
//                     type="file"
//                     name="file"
//                     accept={ACCEPTED_IMAGE_TYPES.join(",")}
//                     onChange={handleFileChange}
//                     className="sr-only"
//                   />
//                 </div>
//               </div>
//             </section>
//           </div>

//           <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
//             <button
//               type="button"
//               onClick={() => router.back()}
//               disabled={isUpdating}
//               className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={isUpdating}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//             >
//               {isUpdating ? (
//                 <>
//                   <Loader2
//                     size={16}
//                     className="animate-spin"
//                     aria-hidden="true"
//                   />
//                   Saving…
//                 </>
//               ) : (
//                 "Save changes"
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EditStudentPage;

"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { toast } from "react-toastify";
import { ChevronDown, ImageUp, Loader2, UserRound } from "lucide-react";
import {
  useStudentQuery,
  useUpdateStudentMutation,
} from "@/redux/api/studentApi";
import { useLocale } from "@/components/common/locale-provider";

/* =========================================================
   CONSTANTS & TYPES
========================================================= */

// Stored values never change; only the labels are translated.
const CLASS_OPTIONS = [
  { value: "One", labelKey: "studentInfo.classes.one" },
  { value: "Two", labelKey: "studentInfo.classes.two" },
  { value: "Three", labelKey: "studentInfo.classes.three" },
  { value: "Four", labelKey: "studentInfo.classes.four" },
  { value: "Five", labelKey: "studentInfo.classes.five" },
  { value: "Six", labelKey: "studentInfo.classes.six" },
  { value: "Seven", labelKey: "studentInfo.classes.seven" },
  { value: "Eight", labelKey: "studentInfo.classes.eight" },
  { value: "Nine", labelKey: "studentInfo.classes.nine" },
  { value: "Ten", labelKey: "studentInfo.classes.ten" },
];

const GENDER_OPTIONS = [
  { value: "male", labelKey: "student.genderMale" },
  { value: "female", labelKey: "student.genderFemale" },
];

const RELIGION_OPTIONS = [
  { value: "islam", labelKey: "student.religionIslam" },
  { value: "hindu", labelKey: "student.religionHindu" },
  { value: "buddist", labelKey: "student.religionBuddhist" },
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const STUDENTS_HREF = "/student/studentInformation";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// Fields chosen from lists or pickers. Once changed, the user's choice
// takes priority over the saved value.
type ChoiceKey =
  | "admission"
  | "gender"
  | "religious"
  | "bloodGroup"
  | "dateOfBirth";

type Choices = Partial<Record<ChoiceKey, string>>;

type StudentRecord = {
  _id?: string;
  id?: string;
  name?: string;
  roll?: string | number;
  fatherName?: string;
  motherName?: string;
  email?: string;
  contact?: string;
  emergencyContactNo?: string;
  address?: string;
  admission?: string;
  gender?: string;
  religious?: string;
  bloodGroup?: string;
  dateOfBirth?: string;
  image?: string[] | string | null;
};

type SelectOption = { value: string; label: string };

/* =========================================================
   SMALL UI PIECES
========================================================= */

const Field = ({
  label,
  htmlFor,
  required = false,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <div className={`min-w-0 ${className}`}>
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
      {required && (
        <span className="ml-0.5 text-rose-500" aria-hidden="true">
          *
        </span>
      )}
    </label>
    {children}
  </div>
);

const SelectField = ({
  id,
  name,
  value,
  placeholder,
  options,
  onChange,
  required,
}: {
  id: string;
  name: ChoiceKey;
  value: string;
  placeholder: string;
  options: SelectOption[];
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  required?: boolean;
}) => (
  <div className="relative">
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className={`${INPUT_CLASS} appearance-none pr-9`}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>

    <ChevronDown
      size={16}
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
    />
  </div>
);

const FormSection = ({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) => (
  <section className={className}>
    <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
    <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
  </section>
);

/* =========================================================
   PAGE
========================================================= */

const EditStudentPage = ({ params }: { params: { id: string } }) => {
  const { id } = params;
  const router = useRouter();
  const { t } = useLocale();

  const { data, isLoading, isError } = useStudentQuery(id);
  const student = data as StudentRecord | undefined;

  const [updateStudent, { isLoading: isUpdating }] = useUpdateStudentMutation();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [choices, setChoices] = useState<Choices>({});
  const [newFile, setNewFile] = useState<File | null>(null);
  const [newPreview, setNewPreview] = useState<string | null>(null);

  // Release the preview URL when it changes or the page unmounts.
  useEffect(() => {
    return () => {
      if (newPreview) URL.revokeObjectURL(newPreview);
    };
  }, [newPreview]);

  /* ---------- Translated option lists ---------- */

  const classOptions: SelectOption[] = CLASS_OPTIONS.map((c) => ({
    value: c.value,
    label: t(c.labelKey),
  }));

  const genderOptions: SelectOption[] = GENDER_OPTIONS.map((g) => ({
    value: g.value,
    label: t(g.labelKey),
  }));

  const religionOptions: SelectOption[] = RELIGION_OPTIONS.map((r) => ({
    value: r.value,
    label: t(r.labelKey),
  }));

  const bloodGroupOptions: SelectOption[] = BLOOD_GROUPS.map((g) => ({
    value: g,
    label: g,
  }));

  /* ---------- Values ---------- */

  // A user's choice wins over the saved value.
  const valueOf = (key: ChoiceKey): string => {
    const chosen = choices[key];
    if (chosen !== undefined) return chosen;

    if (key === "dateOfBirth") {
      return String(student?.dateOfBirth ?? "").slice(0, 10);
    }

    return String(student?.[key] ?? "");
  };

  const existingImage: string | null = Array.isArray(student?.image)
    ? (student?.image[0] ?? null)
    : (student?.image ?? null);

  const imageSrc = newPreview ?? existingImage;

  /* ---------- Handlers ---------- */

  const handleChoiceChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setChoices((prev) => ({ ...prev, [name]: value }));
  };

  const resetFileInput = () => {
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error(t("student.invalidImageEdit"));
      resetFileInput();
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(t("student.imageTooLarge"));
      resetFileInput();
      return;
    }

    setNewFile(file);
    setNewPreview(URL.createObjectURL(file));
  };

  const discardNewFile = () => {
    setNewFile(null);
    setNewPreview(null);
    resetFileInput();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const readField = (name: string) =>
      (
        form.elements.namedItem(name) as HTMLInputElement | null
      )?.value.trim() ?? "";

    const payload = {
      name: readField("name"),
      roll: readField("roll"),
      fatherName: readField("fatherName"),
      motherName: readField("motherName"),
      email: readField("email"),
      contact: readField("contact"),
      emergencyContactNo: readField("emergencyContactNo"),
      address: readField("address"),
      admission: valueOf("admission"),
      gender: valueOf("gender"),
      religious: valueOf("religious"),
      bloodGroup: valueOf("bloodGroup"),
      dateOfBirth: valueOf("dateOfBirth"),
    };

    // Native `required` catches empty fields; this catches whitespace-only input.
    if (Object.values(payload).some((value) => !value)) {
      toast.error(t("student.fillRequired"));
      return;
    }

    const formData = new FormData();
    formData.append("data", JSON.stringify(payload));

    // Only send a file when a new photo was chosen.
    if (newFile) {
      formData.append("file", newFile);
    }

    try {
      const res = await updateStudent({ id, data: formData }).unwrap();

      if (res?.id) {
        toast.success(t("student.updated"));
        router.push(STUDENTS_HREF);
      }
    } catch (error) {
      console.error("Update student error:", error);
      toast.error(t("student.updateFailed"));
    }
  };

  /* ---------- States ---------- */

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-slate-50">
        <Loader2
          size={24}
          className="animate-spin text-blue-600"
          aria-hidden="true"
        />
        <p className="text-sm text-slate-500">{t("student.loading")}</p>
      </div>
    );
  }

  if (isError || !student) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">
            {t("student.notFound")}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {t("student.notFoundHint")}
          </p>
          <button
            type="button"
            onClick={() => router.push(STUDENTS_HREF)}
            className={`mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
          >
            {t("student.backToStudents")}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Page ---------- */

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("student.editTitle")}
          </h1>
        </header>

        <form
          key={student._id ?? student.id ?? id}
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="space-y-8 p-6 sm:p-8">
            <FormSection title={t("student.sectionPersonal")}>
              <Field
                label={t("student.fullName")}
                htmlFor="name"
                required
                className="sm:col-span-2"
              >
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  defaultValue={student.name ?? ""}
                  placeholder={t("student.namePlaceholder")}
                  className={INPUT_CLASS}
                />
              </Field>

              <Field label={t("student.class")} htmlFor="admission" required>
                <SelectField
                  id="admission"
                  name="admission"
                  value={valueOf("admission")}
                  onChange={handleChoiceChange}
                  placeholder={t("student.selectClass")}
                  options={classOptions}
                  required
                />
              </Field>

              <Field label={t("student.rollNumber")} htmlFor="roll" required>
                <input
                  id="roll"
                  name="roll"
                  type="text"
                  required
                  defaultValue={student.roll ?? ""}
                  className={INPUT_CLASS}
                />
              </Field>

              <Field label={t("student.gender")} htmlFor="gender" required>
                <SelectField
                  id="gender"
                  name="gender"
                  value={valueOf("gender")}
                  onChange={handleChoiceChange}
                  placeholder={t("student.selectGender")}
                  options={genderOptions}
                  required
                />
              </Field>

              <Field label={t("student.dateOfBirth")} htmlFor="dateOfBirth" required>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  required
                  value={valueOf("dateOfBirth")}
                  onChange={handleChoiceChange}
                  className={INPUT_CLASS}
                />
              </Field>

              <Field label={t("student.bloodGroup")} htmlFor="bloodGroup" required>
                <SelectField
                  id="bloodGroup"
                  name="bloodGroup"
                  value={valueOf("bloodGroup")}
                  onChange={handleChoiceChange}
                  placeholder={t("student.selectBloodGroup")}
                  options={bloodGroupOptions}
                  required
                />
              </Field>

              <Field label={t("student.religion")} htmlFor="religious" required>
                <SelectField
                  id="religious"
                  name="religious"
                  value={valueOf("religious")}
                  onChange={handleChoiceChange}
                  placeholder={t("student.selectReligion")}
                  options={religionOptions}
                  required
                />
              </Field>
            </FormSection>

            <FormSection
              title={t("student.sectionFamily")}
              className="border-t border-slate-200 pt-8"
            >
              <Field label={t("student.fatherName")} htmlFor="fatherName" required>
                <input
                  id="fatherName"
                  name="fatherName"
                  type="text"
                  required
                  defaultValue={student.fatherName ?? ""}
                  className={INPUT_CLASS}
                />
              </Field>

              <Field label={t("student.motherName")} htmlFor="motherName" required>
                <input
                  id="motherName"
                  name="motherName"
                  type="text"
                  required
                  defaultValue={student.motherName ?? ""}
                  className={INPUT_CLASS}
                />
              </Field>
            </FormSection>

            <FormSection
              title={t("student.sectionContact")}
              className="border-t border-slate-200 pt-8"
            >
              <Field label={t("student.email")} htmlFor="email" required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  defaultValue={student.email ?? ""}
                  className={INPUT_CLASS}
                />
              </Field>

              <Field label={t("student.contactNumber")} htmlFor="contact" required>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  required
                  defaultValue={student.contact ?? ""}
                  className={INPUT_CLASS}
                />
              </Field>

              <Field
                label={t("student.emergencyContact")}
                htmlFor="emergencyContactNo"
                required
              >
                <input
                  id="emergencyContactNo"
                  name="emergencyContactNo"
                  type="tel"
                  required
                  defaultValue={student.emergencyContactNo ?? ""}
                  className={INPUT_CLASS}
                />
              </Field>

              <Field
                label={t("student.address")}
                htmlFor="address"
                required
                className="sm:col-span-2"
              >
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  defaultValue={student.address ?? ""}
                  placeholder={t("student.addressPlaceholder")}
                  className={INPUT_CLASS}
                />
              </Field>
            </FormSection>

            {/* PHOTO */}
            <section className="border-t border-slate-200 pt-8">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("student.photo")}
              </h2>

              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {imageSrc ? (
                    <Image
                      src={imageSrc}
                      alt={t("student.studentPhotoAlt")}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <UserRound
                      size={36}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-slate-300"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <label
                      htmlFor="student-photo"
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
                    >
                      <ImageUp size={16} aria-hidden="true" />
                      {newFile ? t("student.changePhoto") : t("student.uploadPhoto")}
                    </label>

                    {newFile && (
                      <button
                        type="button"
                        onClick={discardNewFile}
                        className={`rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 ${FOCUS_RING}`}
                      >
                        {t("student.undo")}
                      </button>
                    )}
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    {newFile ? newFile.name : t("student.photoRequirementsEdit")}
                  </p>

                  <input
                    ref={fileInputRef}
                    id="student-photo"
                    type="file"
                    name="file"
                    accept={ACCEPTED_IMAGE_TYPES.join(",")}
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
            <button
              type="button"
              onClick={() => router.back()}
              disabled={isUpdating}
              className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
            >
              {t("action.cancel")}
            </button>

            <button
              type="submit"
              disabled={isUpdating}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isUpdating ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  {t("action.saving")}
                </>
              ) : (
                t("action.save")
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditStudentPage;