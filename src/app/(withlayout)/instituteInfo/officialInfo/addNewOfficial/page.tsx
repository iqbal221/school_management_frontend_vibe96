// "use client";

// import {
//   useEffect,
//   useState,
//   type ChangeEvent,
//   type FormEvent,
//   type ReactNode,
// } from "react";
// import { useRouter } from "next/navigation";
// import { toast } from "react-toastify";
// import { ChevronDown, ImageUp, Loader2, Plus, UserRound } from "lucide-react";
// import { useAddOfficialWithFormDataMutation } from "@/redux/api/officialApi";

// // --------------------------------------------------
// // Constants
// // --------------------------------------------------

// const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
// const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg"];
// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// const OFFICIALS_HREF = "/instituteInfo/officialInfo";

// const FOCUS_RING =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// const INPUT_CLASS =
//   "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// // --------------------------------------------------
// // Field components
// // --------------------------------------------------

// type FieldProps = {
//   label: string;
//   name: string;
//   type?: string;
//   placeholder?: string;
//   required?: boolean;
// };

// const Field = ({
//   label,
//   name,
//   type = "text",
//   placeholder,
//   required = false,
// }: FieldProps) => (
//   <div>
//     <label
//       htmlFor={name}
//       className="mb-1.5 block text-sm font-medium text-slate-700"
//     >
//       {label}
//       {required && (
//         <span className="ml-0.5 text-rose-500" aria-hidden="true">
//           *
//         </span>
//       )}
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

// type SelectFieldProps = {
//   label: string;
//   name: string;
//   value: string;
//   onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
//   children: ReactNode;
//   required?: boolean;
// };

// const SelectField = ({
//   label,
//   name,
//   value,
//   onChange,
//   children,
//   required = false,
// }: SelectFieldProps) => (
//   <div>
//     <label
//       htmlFor={name}
//       className="mb-1.5 block text-sm font-medium text-slate-700"
//     >
//       {label}
//       {required && (
//         <span className="ml-0.5 text-rose-500" aria-hidden="true">
//           *
//         </span>
//       )}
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
//         {children}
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

// const AddOfficialPage = () => {
//   const router = useRouter();

//   const [addOfficialWithFormData, { isLoading }] =
//     useAddOfficialWithFormDataMutation();

//   const [bloodGroup, setBloodGroup] = useState("");
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);

//   // Release the object URL when it changes or the page unmounts.
//   useEffect(() => {
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, [previewUrl]);

//   const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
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

//     const official = {
//       name: readField("name"),
//       officialId: readField("officialId"),
//       designation: readField("designation"),
//       email: readField("email"),
//       contact: readField("contact"),
//       address: readField("address"),
//       bloodGroup,
//     };

//     // Native `required` handles empty fields; this catches whitespace-only input.
//     if (Object.values(official).some((value) => !value)) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }

//     if (!selectedFile) {
//       toast.error("Please add an official photo.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", selectedFile);
//     formData.append("data", JSON.stringify(official));

//     try {
//       const res = await addOfficialWithFormData(formData).unwrap();

//       if (res?.id) {
//         toast.success("Official added.");
//         router.push(OFFICIALS_HREF);
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Could not add the official. Please try again.");
//     }
//   };

//   return (
//     // pb-24 keeps the footer clear of the bottom edge when <main> is scrolled to the end.
//     <div className="w-full bg-slate-50 px-4 pt-6 pb-24 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-3xl">
//         <header className="mb-6">
//           <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
//             Add official
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Create a new official record.
//           </p>
//         </header>

//         <form
//           onSubmit={handleSubmit}
//           className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//         >
//           <div className="space-y-8 p-6 sm:p-8">
//             {/* DETAILS */}

//             <section>
//               <h2 className="text-sm font-semibold text-slate-900">Details</h2>

//               <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <Field placeholder="e.g. Jawad Iqbal" label="Full name" name="name" required />

//                 <Field placeholder="e.g. OFF-1001" label="Official ID" name="officialId" required />

//                 <Field
//                   label="Designation"
//                   name="designation"
//                   placeholder="e.g. Headmaster, Chairman"
//                   required
//                 />

//                 <Field
//                   label="Email"
//                   name="email"
//                   type="email"
//                   placeholder="name@example.com"
//                   required
//                 />

//                 <Field
//                   label="Contact number"
//                   name="contact"
//                   type="tel"
//                   placeholder="01XXXXXXXXX"
//                   required
//                 />

//                 <SelectField
//                   label="Blood group"
//                   name="bloodGroup"
//                   value={bloodGroup}
//                   onChange={(e) => setBloodGroup(e.target.value)}
//                   required
//                 >
//                   <option value="">Select blood group</option>
//                   {BLOOD_GROUPS.map((group) => (
//                     <option key={group} value={group}>
//                       {group}
//                     </option>
//                   ))}
//                 </SelectField>

//                 <div className="sm:col-span-2">
//                   <Field
//                     label="Address"
//                     name="address"
//                     placeholder="House, road, area, city"
//                     required
//                   />
//                 </div>
//               </div>
//             </section>

//             {/* PHOTO */}

//             <section className="border-t border-slate-200 pt-8">
//               <h2 className="text-sm font-semibold text-slate-900">
//                 Photo <span className="font-normal text-rose-500">*</span>
//               </h2>

//               <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
//                 <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
//                   {previewUrl ? (
//                     // Blob URL preview; next/image does not apply here.
//                     <img
//                       src={previewUrl}
//                       alt="Selected official photo"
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

//                 <div className="min-w-0">
//                   <label
//                     htmlFor="official-photo"
//                     className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
//                   >
//                     <ImageUp size={16} aria-hidden="true" />
//                     {selectedFile ? "Change photo" : "Upload photo"}
//                   </label>

//                   <p className="mt-2 text-xs text-slate-500">
//                     {selectedFile
//                       ? selectedFile.name
//                       : "JPG or PNG, up to 5 MB"}
//                   </p>

//                   <input
//                     id="official-photo"
//                     type="file"
//                     name="file"
//                     accept="image/png,image/jpeg"
//                     onChange={handleFileChange}
//                     className="sr-only"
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
//                   Add official
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddOfficialPage;

"use client";

import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ChevronDown, ImageUp, Loader2, Plus, UserRound } from "lucide-react";
import { useAddOfficialWithFormDataMutation } from "@/redux/api/officialApi";
import { useLocale } from "@/components/common/locale-provider";

// --------------------------------------------------
// Constants
// --------------------------------------------------

// `value` is what the API stores. `labelKey` is the dictionary key for the label.
const BLOOD_GROUPS = [
  { value: "A+", labelKey: "official.bloodGroups.aPositive" },
  { value: "A-", labelKey: "official.bloodGroups.aNegative" },
  { value: "B+", labelKey: "official.bloodGroups.bPositive" },
  { value: "B-", labelKey: "official.bloodGroups.bNegative" },
  { value: "AB+", labelKey: "official.bloodGroups.abPositive" },
  { value: "AB-", labelKey: "official.bloodGroups.abNegative" },
  { value: "O+", labelKey: "official.bloodGroups.oPositive" },
  { value: "O-", labelKey: "official.bloodGroups.oNegative" },
];

const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const OFFICIALS_HREF = "/instituteInfo/officialInfo";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// --------------------------------------------------
// Field components
// --------------------------------------------------

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
};

const Field = ({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: FieldProps) => (
  <div>
    <label
      htmlFor={name}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
      {required && (
        <span className="ml-0.5 text-rose-500" aria-hidden="true">
          *
        </span>
      )}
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

type SelectFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  children: ReactNode;
  required?: boolean;
};

const SelectField = ({
  label,
  name,
  value,
  onChange,
  children,
  required = false,
}: SelectFieldProps) => (
  <div>
    <label
      htmlFor={name}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
      {required && (
        <span className="ml-0.5 text-rose-500" aria-hidden="true">
          *
        </span>
      )}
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
        {children}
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

const AddOfficialPage = () => {
  const { t } = useLocale();
  const router = useRouter();

  const [addOfficialWithFormData, { isLoading }] =
    useAddOfficialWithFormDataMutation();

  const [bloodGroup, setBloodGroup] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Release the object URL when it changes or the page unmounts.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error(t("official.validation.invalidImage"));
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(t("official.validation.imageTooLarge"));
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

    const official = {
      name: readField("name"),
      officialId: readField("officialId"),
      designation: readField("designation"),
      email: readField("email"),
      contact: readField("contact"),
      address: readField("address"),
      bloodGroup,
    };

    // Native `required` handles empty fields; this catches whitespace-only input.
    if (Object.values(official).some((value) => !value)) {
      toast.error(t("official.validation.required"));
      return;
    }

    if (!selectedFile) {
      toast.error(t("official.validation.photoRequired"));
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("data", JSON.stringify(official));

    try {
      const res = await addOfficialWithFormData(formData).unwrap();

      if (res?.id) {
        toast.success(t("official.success"));
        router.push(OFFICIALS_HREF);
      }
    } catch (error) {
      console.error(error);
      toast.error(t("official.error"));
    }
  };

  return (
    // pb-24 keeps the footer clear of the bottom edge when <main> is scrolled to the end.
    <div className="w-full bg-slate-50 px-4 pt-6 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            {t("official.title")}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {t("official.description")}
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="space-y-8 p-6 sm:p-8">
            {/* DETAILS */}

            <section>
              <h2 className="text-sm font-semibold text-slate-900">
                {t("official.details")}
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  label={t("official.fullName")}
                  name="name"
                  placeholder={t("official.fullNamePlaceholder")}
                  required
                />

                <Field
                  label={t("official.officialId")}
                  name="officialId"
                  placeholder={t("official.officialIdPlaceholder")}
                  required
                />

                <Field
                  label={t("official.designation")}
                  name="designation"
                  placeholder={t("official.designationPlaceholder")}
                  required
                />

                <Field
                  label={t("official.email")}
                  name="email"
                  type="email"
                  placeholder={t("official.emailPlaceholder")}
                  required
                />

                <Field
                  label={t("official.contactNumber")}
                  name="contact"
                  type="tel"
                  placeholder={t("official.contactPlaceholder")}
                  required
                />

                <SelectField
                  label={t("official.bloodGroup")}
                  name="bloodGroup"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  required
                >
                  <option value="">{t("official.selectBloodGroup")}</option>
                  {BLOOD_GROUPS.map((group) => (
                    <option key={group.value} value={group.value}>
                      {t(group.labelKey)}
                    </option>
                  ))}
                </SelectField>

                <div className="sm:col-span-2">
                  <Field
                    label={t("official.address")}
                    name="address"
                    placeholder={t("official.addressPlaceholder")}
                    required
                  />
                </div>
              </div>
            </section>

            {/* PHOTO */}

            <section className="border-t border-slate-200 pt-8">
              <h2 className="text-sm font-semibold text-slate-900">
                {t("official.photo")}{" "}
                <span className="font-normal text-rose-500">*</span>
              </h2>

              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {previewUrl ? (
                    // Blob URL preview; next/image does not apply here.
                    <img
                      src={previewUrl}
                      alt={t("official.selectedPhoto")}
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

                <div className="min-w-0">
                  <label
                    htmlFor="official-photo"
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
                  >
                    <ImageUp size={16} aria-hidden="true" />
                    {selectedFile
                      ? t("official.changePhoto")
                      : t("official.uploadPhoto")}
                  </label>

                  <p className="mt-2 text-xs text-slate-500">
                    {selectedFile
                      ? selectedFile.name
                      : t("official.photoRequirements")}
                  </p>

                  <input
                    id="official-photo"
                    type="file"
                    name="file"
                    accept="image/png,image/jpeg"
                    onChange={handleFileChange}
                    className="sr-only"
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
              {t("official.cancel")}
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  {t("official.saving")}
                </>
              ) : (
                <>
                  <Plus size={16} aria-hidden="true" />
                  {t("official.add")}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOfficialPage;
