

// "use client";

// import {
//   useEffect,
//   useRef,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
//   type ReactNode,
// } from "react";
// import { useRouter } from "next/navigation";
// import { toast } from "react-toastify";
// import { ChevronDown, ImageUp, Loader2, Plus, UserRound } from "lucide-react";
// import { useAddStudentWithFormDataMutation } from "@/redux/api/studentApi";

// /* =========================================================
//    CONSTANTS
// ========================================================= */

// const CLASSES = [
//   "One", "Two", "Three", "Four", "Five",
//   "Six", "Seven", "Eight", "Nine", "Ten",
// ].map((value) => ({ value, label: value }));

// const GENDERS = [
//   { value: "male", label: "Male" },
//   { value: "female", label: "Female" },
// ];

// const RELIGIONS = [
//   { value: "islam", label: "Islam" },
//   { value: "hindu", label: "Hindu" },
//   { value: "buddist", label: "Buddhist" },
// ];

// const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
//   (value) => ({ value, label: value }),
// );

// const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg"];
// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// const STUDENTS_HREF = "/student/studentInformation";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// // min-w-0 lets grid cells and inputs shrink instead of forcing the card wider.
// const INPUT_CLASS =
//   "block h-10 w-full min-w-0 max-w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// type SelectOption = { value: string; label: string };

// type DetailKey =
//   | "admission"
//   | "gender"
//   | "religious"
//   | "dateOfBirth"
//   | "bloodGroup";

// type Details = Record<DetailKey, string>;

// const EMPTY_DETAILS: Details = {
//   admission: "",
//   gender: "",
//   religious: "",
//   dateOfBirth: "",
//   bloodGroup: "",
// };

// /* =========================================================
//    FIELD COMPONENTS
// ========================================================= */

// const RequiredMark = () => (
//   <span className="ml-0.5 text-rose-500" aria-hidden="true">
//     *
//   </span>
// );

// const TextField = ({
//   label,
//   name,
//   type = "text",
//   placeholder,
//   value,
//   onChange,
//   required = false,
// }: {
//   label: string;
//   name: string;
//   type?: string;
//   placeholder?: string;
//   value?: string;
//   onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
//   required?: boolean;
// }) => (
//   <div className="min-w-0">
//     <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//       {required && <RequiredMark />}
//     </label>
//     <input
//       id={name}
//       name={name}
//       type={type}
//       placeholder={placeholder}
//       required={required}
//       {...(value !== undefined ? { value, onChange } : {})}
//       className={INPUT_CLASS}
//     />
//   </div>
// );

// const SelectField = ({
//   label,
//   name,
//   value,
//   onChange,
//   options,
//   placeholder,
//   required = false,
// }: {
//   label: string;
//   name: DetailKey;
//   value: string;
//   onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
//   options: SelectOption[];
//   placeholder: string;
//   required?: boolean;
// }) => (
//   <div className="min-w-0">
//     <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-700">
//       {label}
//       {required && <RequiredMark />}
//     </label>

//     <div className="relative">
//       <select
//         id={name}
//         name={name}
//         value={value}
//         onChange={onChange}
//         required={required}
//         className={`${INPUT_CLASS} appearance-none pr-9`}
//       >
//         <option value="">{placeholder}</option>
//         {options.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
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

// const FormSection = ({
//   title,
//   children,
//   className = "",
// }: {
//   title: string;
//   children: ReactNode;
//   className?: string;
// }) => (
//   <section className={`min-w-0 ${className}`}>
//     <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
//     <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
//   </section>
// );

// /* =========================================================
//    PAGE
// ========================================================= */

// const AddStudentPage = () => {
//   const router = useRouter();

//   const [addStudentWithFormData, { isLoading }] =
//     useAddStudentWithFormDataMutation();

//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);

//   // Release the object URL when it changes or the page unmounts.
//   useEffect(() => {
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, [previewUrl]);

//   /* ---------- Handlers ---------- */

//   const handleDetailChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
//   ) => {
//     const { name, value } = e.target;
//     setDetails((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     // Reset so the same file can be picked again after a rejection.
//     e.target.value = "";
//     if (!file) return;

//     if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
//       toast.error("Please choose a JPG or PNG image.");
//       return;
//     }

//     if (file.size > MAX_IMAGE_BYTES) {
//       toast.error("The image must be 5 MB or smaller.");
//       return;
//     }

//     setSelectedFile(file);
//     setPreviewUrl(URL.createObjectURL(file));
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const readField = (name: string) =>
//       (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ??
//       "";

//     const student = {
//       name: readField("name"),
//       studentIdNumber: readField("studentIdNumber"),
//       roll: readField("roll"),
//       fatherName: readField("fatherName"),
//       motherName: readField("motherName"),
//       email: readField("email"),
//       contact: readField("contact"),
//       emergencyContactNo: readField("emergencyContactNo"),
//       address: readField("address"),
//       ...details,
//     };

//     // Native `required` handles empty fields; this catches whitespace-only input.
//     if (Object.values(student).some((value) => !value)) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }

//     if (!selectedFile) {
//       toast.error("Please add a student photo.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", selectedFile);
//     formData.append("data", JSON.stringify(student));

//     try {
//       const res = await addStudentWithFormData(formData).unwrap();

//       if (res?.id) {
//         toast.success("Student added.");
//         router.push(STUDENTS_HREF);
//       }
//     } catch (error) {
//       console.error("Add student error:", error);
//       toast.error("Could not add the student. Please try again.");
//     }
//   };

//   /* ---------- Page ---------- */

//   // No min-h-screen or h-screen here. The layout's <main> scrolls, and this
//   // content simply makes it taller. pb-16 keeps the footer clear of the edge.
//   return (
//     <div className="w-full min-w-0 bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-3xl min-w-0">
//         <header className="mb-6">
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Add student
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Create a new student record.
//           </p>
//         </header>

//         <form
//           onSubmit={handleSubmit}
//           className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//         >
//           <div className="space-y-8 p-6 sm:p-8">
//             <FormSection title="Personal">
//               <div className="sm:col-span-2">
//                 <TextField
//                   label="Full name"
//                   name="name"
//                   placeholder="e.g. Nusaiba Tasnim"
//                   required
//                 />
//               </div>

//               <TextField
//                 label="Student ID"
//                 name="studentIdNumber"
//                 placeholder="e.g. S-1001"
//                 required
//               />

//               <SelectField
//                 label="Class"
//                 name="admission"
//                 value={details.admission}
//                 onChange={handleDetailChange}
//                 options={CLASSES}
//                 placeholder="Select class"
//                 required
//               />

//               <TextField
//                 label="Roll number"
//                 name="roll"
//                 placeholder="e.g. 23"
//                 required
//               />

//               <SelectField
//                 label="Gender"
//                 name="gender"
//                 value={details.gender}
//                 onChange={handleDetailChange}
//                 options={GENDERS}
//                 placeholder="Select gender"
//                 required
//               />

//               <TextField
//                 label="Date of birth"
//                 name="dateOfBirth"
//                 type="date"
//                 value={details.dateOfBirth}
//                 onChange={handleDetailChange}
//                 required
//               />

//               <SelectField
//                 label="Blood group"
//                 name="bloodGroup"
//                 value={details.bloodGroup}
//                 onChange={handleDetailChange}
//                 options={BLOOD_GROUPS}
//                 placeholder="Select blood group"
//                 required
//               />

//               <SelectField
//                 label="Religion"
//                 name="religious"
//                 value={details.religious}
//                 onChange={handleDetailChange}
//                 options={RELIGIONS}
//                 placeholder="Select religion"
//                 required
//               />
//             </FormSection>

//             <FormSection title="Family" className="border-t border-slate-200 pt-8">
//               <TextField
//                 label="Father's name"
//                 name="fatherName"
//                 placeholder="e.g. Zahed Iqbal"
//                 required
//               />
//               <TextField
//                 label="Mother's name"
//                 name="motherName"
//                 placeholder="e.g. Jarin Tasnim"
//                 required
//               />
//             </FormSection>

//             <FormSection title="Contact" className="border-t border-slate-200 pt-8">
//               <TextField
//                 label="Email"
//                 name="email"
//                 type="email"
//                 placeholder="name@example.com"
//                 required
//               />
//               <TextField
//                 label="Contact number"
//                 name="contact"
//                 type="tel"
//                 placeholder="01XXXXXXXXX"
//                 required
//               />
//               <TextField
//                 label="Emergency contact"
//                 name="emergencyContactNo"
//                 type="tel"
//                 placeholder="01XXXXXXXXX"
//                 required
//               />
//               <div className="min-w-0 sm:col-span-2">
//                 <TextField
//                   label="Address"
//                   name="address"
//                   placeholder="House, road, area, city"
//                   required
//                 />
//               </div>
//             </FormSection>

//             {/* PHOTO */}
//             <section className="min-w-0 border-t border-slate-200 pt-8">
//               <h2 className="text-sm font-semibold text-slate-900">
//                 Photo
//                 <span className="ml-0.5 font-normal text-rose-500">*</span>
//               </h2>

//               <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
//                 <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
//                   {previewUrl ? (
//                     // Blob URL preview; next/image does not apply here.
//                     <img
//                       src={previewUrl}
//                       alt="Selected student photo"
//                       className="h-full w-full object-cover"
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

//                 <div className="min-w-0 flex-1">
//                   <button
//                     type="button"
//                     onClick={() => fileInputRef.current?.click()}
//                     className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
//                   >
//                     <ImageUp size={16} aria-hidden="true" />
//                     {selectedFile ? "Change photo" : "Upload photo"}
//                   </button>

//                   <p
//                     className="mt-2 max-w-full truncate text-xs text-slate-500"
//                     title={selectedFile?.name}
//                   >
//                     {selectedFile ? selectedFile.name : "JPG or PNG, up to 5 MB"}
//                   </p>

//                   <input
//                     ref={fileInputRef}
//                     id="student-photo"
//                     type="file"
//                     name="file"
//                     accept={ACCEPTED_IMAGE_TYPES.join(",")}
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                 </div>
//               </div>
//             </section>
//           </div>

//           {/* FOOTER */}
//           <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
//             <button
//               type="button"
//               onClick={() => router.back()}
//               disabled={isLoading}
//               className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
//             >
//               {isLoading ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" aria-hidden="true" />
//                   Saving…
//                 </>
//               ) : (
//                 <>
//                   <Plus size={16} aria-hidden="true" />
//                   Add student
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddStudentPage;

"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ChevronDown, ImageUp, Loader2, Plus, UserRound } from "lucide-react";
import { useAddStudentWithFormDataMutation } from "@/redux/api/studentApi";
import { useLocale } from "@/components/common/locale-provider";

/* =========================================================
   CONSTANTS
========================================================= */

// `value` is what the API stores. `labelKey` is translated for display.
const CLASS_VALUES = [
  { value: "One", key: "one" },
  { value: "Two", key: "two" },
  { value: "Three", key: "three" },
  { value: "Four", key: "four" },
  { value: "Five", key: "five" },
  { value: "Six", key: "six" },
  { value: "Seven", key: "seven" },
  { value: "Eight", key: "eight" },
  { value: "Nine", key: "nine" },
  { value: "Ten", key: "ten" },
];

const GENDER_VALUES = [
  { value: "male", labelKey: "student.genderMale" },
  { value: "female", labelKey: "student.genderFemale" },
];

const RELIGION_VALUES = [
  { value: "islam", labelKey: "student.religionIslam" },
  { value: "hindu", labelKey: "student.religionHindu" },
  { value: "buddist", labelKey: "student.religionBuddhist" },
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const STUDENTS_HREF = "/student/studentInformation";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// min-w-0 lets grid cells and inputs shrink instead of forcing the card wider.
const INPUT_CLASS =
  "block h-10 w-full min-w-0 max-w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

type SelectOption = { value: string; label: string };

type DetailKey =
  | "admission"
  | "gender"
  | "religious"
  | "dateOfBirth"
  | "bloodGroup";

type Details = Record<DetailKey, string>;

const EMPTY_DETAILS: Details = {
  admission: "",
  gender: "",
  religious: "",
  dateOfBirth: "",
  bloodGroup: "",
};

// Replaces {name} placeholders, e.g. fill("Class {class}", { class: "Three" })
const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );

/* =========================================================
   FIELD COMPONENTS
========================================================= */

const RequiredMark = () => (
  <span className="ml-0.5 text-rose-500" aria-hidden="true">
    *
  </span>
);

const TextField = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) => (
  <div className="min-w-0">
    <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
      {required && <RequiredMark />}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      required={required}
      {...(value !== undefined ? { value, onChange } : {})}
      className={INPUT_CLASS}
    />
  </div>
);

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  required = false,
}: {
  label: string;
  name: DetailKey;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  options: SelectOption[];
  placeholder: string;
  required?: boolean;
}) => (
  <div className="min-w-0">
    <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-700">
      {label}
      {required && <RequiredMark />}
    </label>

    <div className="relative">
      <select
        id={name}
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
  </div>
);

const FormSection = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) => (
  <section className={`min-w-0 ${className}`}>
    <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
    <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
  </section>
);

/* =========================================================
   PAGE
========================================================= */

const AddStudentPage = () => {
  const { t, language } = useLocale();
  const router = useRouter();

  // Number formatting follows the language in use.
  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  const classOptions = useMemo<SelectOption[]>(
    () =>
      CLASS_VALUES.map((c) => ({
        value: c.value,
        label: t(`studentInfo.classes.${c.key}`),
      })),
    [t],
  );

  const genderOptions = useMemo<SelectOption[]>(
    () => GENDER_VALUES.map((g) => ({ value: g.value, label: t(g.labelKey) })),
    [t],
  );

  const religionOptions = useMemo<SelectOption[]>(
    () => RELIGION_VALUES.map((r) => ({ value: r.value, label: t(r.labelKey) })),
    [t],
  );

  const bloodGroupOptions = useMemo<SelectOption[]>(
    () => BLOOD_GROUPS.map((value) => ({ value, label: value })),
    [],
  );

  const [addStudentWithFormData, { isLoading }] =
    useAddStudentWithFormDataMutation();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Release the object URL when it changes or the page unmounts.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  /* ---------- Handlers ---------- */

  const handleDetailChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so the same file can be picked again after a rejection.
    e.target.value = "";
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error(t("student.invalidImage"));
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(t("student.imageTooLarge"));
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const readField = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ??
      "";

    const student = {
      name: readField("name"),
      studentIdNumber: readField("studentIdNumber"),
      roll: readField("roll"),
      fatherName: readField("fatherName"),
      motherName: readField("motherName"),
      email: readField("email"),
      contact: readField("contact"),
      emergencyContactNo: readField("emergencyContactNo"),
      address: readField("address"),
      ...details,
    };

    // Native `required` handles empty fields; this catches whitespace-only input.
    if (Object.values(student).some((value) => !value)) {
      toast.error(t("student.fillRequired"));
      return;
    }

    if (!selectedFile) {
      toast.error(t("student.photoRequired"));
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("data", JSON.stringify(student));

    try {
      const res = await addStudentWithFormData(formData).unwrap();

      if (res?.id) {
        toast.success(t("student.added"));
        router.push(STUDENTS_HREF);
      }
    } catch (error) {
      console.error("Add student error:", error);
      toast.error(t("student.addFailed"));
    }
  };

  /* ---------- Page ---------- */

  // No min-h-screen or h-screen here. The layout's <main> scrolls, and this
  // content simply makes it taller. pb-16 keeps the footer clear of the edge.
  return (
    <div className="w-full min-w-0 bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl min-w-0">
        <header className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("student.addTitle")}
          </h1>
          <p className="mt-1 text-sm text-slate-500">{t("student.addDescription")}</p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="space-y-8 p-6 sm:p-8">
            <FormSection title={t("student.sectionPersonal")}>
              <div className="sm:col-span-2">
                <TextField
                  label={t("student.fullName")}
                  name="name"
                  placeholder={t("student.namePlaceholder")}
                  required
                />
              </div>

              <TextField
                label={t("student.studentId")}
                name="studentIdNumber"
                placeholder={t("student.studentIdPlaceholder")}
                required
              />

              <SelectField
                label={t("student.class")}
                name="admission"
                value={details.admission}
                onChange={handleDetailChange}
                options={classOptions}
                placeholder={t("student.selectClass")}
                required
              />

              <TextField
                label={t("student.rollNumber")}
                name="roll"
                placeholder={t("student.rollPlaceholder")}
                required
              />

              <SelectField
                label={t("student.gender")}
                name="gender"
                value={details.gender}
                onChange={handleDetailChange}
                options={genderOptions}
                placeholder={t("student.selectGender")}
                required
              />

              <TextField
                label={t("student.dateOfBirth")}
                name="dateOfBirth"
                type="date"
                value={details.dateOfBirth}
                onChange={handleDetailChange}
                required
              />

              <SelectField
                label={t("student.bloodGroup")}
                name="bloodGroup"
                value={details.bloodGroup}
                onChange={handleDetailChange}
                options={bloodGroupOptions}
                placeholder={t("student.selectBloodGroup")}
                required
              />

              <SelectField
                label={t("student.religion")}
                name="religious"
                value={details.religious}
                onChange={handleDetailChange}
                options={religionOptions}
                placeholder={t("student.selectReligion")}
                required
              />
            </FormSection>

            <FormSection
              title={t("student.sectionFamily")}
              className="border-t border-slate-200 pt-8"
            >
              <TextField
                label={t("student.fatherName")}
                name="fatherName"
                placeholder={t("student.fatherPlaceholder")}
                required
              />
              <TextField
                label={t("student.motherName")}
                name="motherName"
                placeholder={t("student.motherPlaceholder")}
                required
              />
            </FormSection>

            <FormSection
              title={t("student.sectionContact")}
              className="border-t border-slate-200 pt-8"
            >
              <TextField
                label={t("student.email")}
                name="email"
                type="email"
                placeholder={t("student.emailPlaceholder")}
                required
              />
              <TextField
                label={t("student.contactNumber")}
                name="contact"
                type="tel"
                placeholder="01XXXXXXXXX"
                required
              />
              <TextField
                label={t("student.emergencyContact")}
                name="emergencyContactNo"
                type="tel"
                placeholder="01XXXXXXXXX"
                required
              />
              <div className="min-w-0 sm:col-span-2">
                <TextField
                  label={t("student.address")}
                  name="address"
                  placeholder={t("student.addressPlaceholder")}
                  required
                />
              </div>
            </FormSection>

            {/* PHOTO */}
            <section className="min-w-0 border-t border-slate-200 pt-8">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("student.photo")}
                <span className="ml-0.5 font-normal text-rose-500">*</span>
              </h2>

              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {previewUrl ? (
                    // Blob URL preview; next/image does not apply here.
                    <img
                      src={previewUrl}
                      alt={t("student.photoAlt")}
                      className="h-full w-full object-cover"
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

                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
                  >
                    <ImageUp size={16} aria-hidden="true" />
                    {selectedFile ? t("student.changePhoto") : t("student.uploadPhoto")}
                  </button>

                  <p
                    className="mt-2 max-w-full truncate text-xs text-slate-500"
                    title={selectedFile?.name}
                  >
                    {selectedFile ? selectedFile.name : t("student.photoRequirements")}
                  </p>

                  <input
                    ref={fileInputRef}
                    id="student-photo"
                    type="file"
                    name="file"
                    accept={ACCEPTED_IMAGE_TYPES.join(",")}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* FOOTER */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
            <button
              type="button"
              onClick={() => router.back()}
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
            >
              {t("action.cancel")}
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  {t("action.saving")}
                </>
              ) : (
                <>
                  <Plus size={16} aria-hidden="true" />
                  {t("student.add")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentPage;