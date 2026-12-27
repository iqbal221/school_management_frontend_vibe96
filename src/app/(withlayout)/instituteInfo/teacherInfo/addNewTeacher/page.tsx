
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
// import { useteacherInfoWithFormDataMutation } from "@/redux/api/teacherApi";

// /* =========================================================
//    CONSTANTS
// ========================================================= */

// const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
//   (value) => ({ value, label: value }),
// );

// const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg"];
// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// const TEACHERS_HREF = "/instituteInfo/teacherInfo";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// // min-w-0 lets grid cells and inputs shrink instead of forcing the card wider.
// const INPUT_CLASS =
//   "block h-10 w-full min-w-0 max-w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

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
//   required = false,
// }: {
//   label: string;
//   name: string;
//   type?: string;
//   placeholder?: string;
//   required?: boolean;
// }) => (
//   <div className="min-w-0">
//     <label
//       htmlFor={name}
//       className="mb-1.5 block text-sm font-medium text-slate-700"
//     >
//       {label}
//       {required && <RequiredMark />}
//     </label>
//     <input
//       id={name}
//       name={name}
//       type={type}
//       placeholder={placeholder}
//       required={required}
//       className={INPUT_CLASS}
//     />
//   </div>
// );

// const BloodGroupField = ({
//   value,
//   onChange,
// }: {
//   value: string;
//   onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
// }) => (
//   <div className="min-w-0">
//     <label
//       htmlFor="bloodGroup"
//       className="mb-1.5 block text-sm font-medium text-slate-700"
//     >
//       Blood group
//       <RequiredMark />
//     </label>

//     <div className="relative">
//       <select
//         id="bloodGroup"
//         name="bloodGroup"
//         value={value}
//         onChange={onChange}
//         required
//         className={`${INPUT_CLASS} appearance-none pr-9`}
//       >
//         <option value="">Select blood group</option>
//         {BLOOD_GROUPS.map((group) => (
//           <option key={group.value} value={group.value}>
//             {group.label}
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

// const teacherInfoPage = () => {
//   const router = useRouter();

//   const [teacherInfoWithFormData, { isLoading }] =
//     useteacherInfoWithFormDataMutation();

//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [bloodGroup, setBloodGroup] = useState("");
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);

//   // Release the object URL when it changes or the page unmounts.
//   useEffect(() => {
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, [previewUrl]);

//   /* ---------- Handlers ---------- */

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

//     const teacher = {
//       name: readField("name"),
//       designation: readField("designation"),
//       email: readField("email"),
//       contact: readField("contact"),
//       address: readField("address"),
//       bloodGroup,
//     };

//     // Native `required` handles empty fields; this catches whitespace-only input.
//     if (Object.values(teacher).some((value) => !value)) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }

//     if (!selectedFile) {
//       toast.error("Please add a teacher photo.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", selectedFile);
//     formData.append("data", JSON.stringify(teacher));

//     try {
//       const res = await teacherInfoWithFormData(formData).unwrap();

//       if (res?.id) {
//         toast.success("Teacher added.");
//         router.push(TEACHERS_HREF);
//       }
//     } catch (error) {
//       console.error("Add teacher error:", error);
//       toast.error("Could not add the teacher. Please try again.");
//     }
//   };

//   /* ---------- Page ---------- */

//   // No min-h-screen or h-screen. The layout's <main> scrolls, and this
//   // content simply makes it taller. pb-16 keeps the footer clear of the edge.
//   return (
//     <div className="w-full min-w-0 bg-slate-50 px-4  py-6 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-3xl min-w-0">
//         <header className="mb-6">
//           <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Add teacher
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Create a new teacher record.
//           </p>
//         </header>

//         <form
//           onSubmit={handleSubmit}
//           className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//         >
//           <div className="space-y-8 p-6 sm:p-8">
//             <FormSection title="Details">
//               <div className="sm:col-span-2">
//                 <TextField
//                   label="Full name"
//                   name="name"
//                   placeholder="e.g. Rahim Uddin"
//                   required
//                 />
//               </div>

//               <TextField
//                 label="Designation"
//                 name="designation"
//                 placeholder="e.g. Senior teacher"
//                 required
//               />

//               <TextField
//                 label="Email"
//                 name="email"
//                 type="email"
//                 placeholder="name@school.edu"
//                 required
//               />

//               <TextField
//                 label="Contact number"
//                 name="contact"
//                 type="tel"
//                 placeholder="01XXXXXXXXX"
//                 required
//               />

//               <BloodGroupField
//                 value={bloodGroup}
//                 onChange={(e) => setBloodGroup(e.target.value)}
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
//                       alt="Selected teacher photo"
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
//                     id="teacher-photo"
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
//                   Add teacher
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default teacherInfoPage;


"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ChevronDown, ImageUp, Loader2, Plus, UserRound } from "lucide-react";
import { useAddTeacherWithFormDataMutation } from "@/redux/api/teacherApi";
import { useLocale } from "@/components/common/locale-provider";

/* =========================================================
   CONSTANTS
========================================================= */

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
  (value) => ({ value, label: value }),
);

const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const TEACHERS_HREF = "/instituteInfo/teacherInfo";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "block h-10 w-full min-w-0 max-w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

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
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) => (
  <div className="min-w-0">
    <label
      htmlFor={name}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
      {required && <RequiredMark />}
    </label>

    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      required={required}
      className={INPUT_CLASS}
    />
  </div>
);

const BloodGroupField = ({
  value,
  onChange,
  label,
  placeholder,
}: {
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  label: string;
  placeholder: string;
}) => (
  <div className="min-w-0">
    <label
      htmlFor="bloodGroup"
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
      <RequiredMark />
    </label>

    <div className="relative">
      <select
        id="bloodGroup"
        name="bloodGroup"
        value={value}
        onChange={onChange}
        required
        className={`${INPUT_CLASS} appearance-none pr-9`}
      >
        <option value="">{placeholder}</option>

        {BLOOD_GROUPS.map((group) => (
          <option key={group.value} value={group.value}>
            {group.label}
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

    <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
      {children}
    </div>
  </section>
);

/* =========================================================
   PAGE
========================================================= */

const AddNewTeacherPage = () => {
  const router = useRouter();
  const { t } = useLocale();

  const [teacherInfoWithFormData, { isLoading }] =
    useAddTeacherWithFormDataMutation();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [bloodGroup, setBloodGroup] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Release the object URL when it changes or the page unmounts.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  /* ---------- Handlers ---------- */

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    // Reset so the same file can be selected again after rejection.
    e.target.value = "";

    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error(t("teacherInfo.invalidImageType"));
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(t("teacherInfo.imageTooLarge"));
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const readField = (name: string) =>
      (
        form.elements.namedItem(name) as HTMLInputElement | null
      )?.value.trim() ?? "";

    const teacher = {
      name: readField("name"),
      designation: readField("designation"),
      email: readField("email"),
      contact: readField("contact"),
      address: readField("address"),
      bloodGroup,
    };

    // Native required handles empty fields; this catches whitespace-only input.
    if (Object.values(teacher).some((value) => !value)) {
      toast.error(t("teacherInfo.requiredFieldsError"));
      return;
    }

    if (!selectedFile) {
      toast.error(t("teacherInfo.photoRequired"));
      return;
    }

    const formData = new FormData();

    formData.append("file", selectedFile);
    formData.append("data", JSON.stringify(teacher));

    try {
      const res = await teacherInfoWithFormData(formData).unwrap();

      if (res?.id) {
        toast.success(t("teacherInfo.success"));
        router.push(TEACHERS_HREF);
      }
    } catch (error) {
      console.error("Add teacher error:", error);
      toast.error(t("teacherInfo.submitError"));
    }
  };

  /* ---------- Page ---------- */

  return (
    <div className="w-full min-w-0 bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl min-w-0">
        <header className="mb-6">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
            {t("teacherInfo.addTeacher")}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            {t("teacherInfo.createTeacherRecord")}
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="space-y-8 p-6 sm:p-8">
            <FormSection title={t("teacherInfo.details")}>
              <div className="sm:col-span-2">
                <TextField
                  label={t("teacherInfo.fullName")}
                  name="name"
                  placeholder={t("teacherInfo.fullNamePlaceholder")}
                  required
                />
              </div>

              <TextField
                label={t("teacherInfo.designation")}
                name="designation"
                placeholder={t("teacherInfo.designationPlaceholder")}
                required
              />

              <TextField
                label={t("teacherInfo.email")}
                name="email"
                type="email"
                placeholder={t("teacherInfo.emailPlaceholder")}
                required
              />

              <TextField
                label={t("teacherInfo.contactNumber")}
                name="contact"
                type="tel"
                placeholder={t("teacherInfo.contactNumberPlaceholder")}
                required
              />

              <BloodGroupField
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                label={t("teacherInfo.bloodGroup")}
                placeholder={t("teacherInfo.selectBloodGroup")}
              />

              <div className="min-w-0 sm:col-span-2">
                <TextField
                  label={t("teacherInfo.address")}
                  name="address"
                  placeholder={t("teacherInfo.addressPlaceholder")}
                  required
                />
              </div>
            </FormSection>

            {/* PHOTO */}
            <section className="min-w-0 border-t border-slate-200 pt-8">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("teacherInfo.photo")}
                <RequiredMark />
              </h2>

              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt={t("teacherInfo.selectedPhotoAlt")}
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

                    {selectedFile
                      ? t("teacherInfo.changePhoto")
                      : t("teacherInfo.uploadPhoto")}
                  </button>

                  <p
                    className="mt-2 max-w-full truncate text-xs text-slate-500"
                    title={selectedFile?.name}
                  >
                    {selectedFile
                      ? selectedFile.name
                      : t("teacherInfo.photoRequirements")}
                  </p>

                  <input
                    ref={fileInputRef}
                    id="teacher-photo"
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
              {t("common.cancel")}
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isLoading ? (
                <>
                  <Loader2
                    size={16}
                    className="animate-spin"
                    aria-hidden="true"
                  />
                  {t("common.saving")}
                </>
              ) : (
                <>
                  <Plus size={16} aria-hidden="true" />
                  {t("teacherInfo.addTeacher")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewTeacherPage;
