// 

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
import { useAddStudentWithFormDataMutation } from "@/redux/api/studentApi";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const CLASSES = [
  { value: "One", label: "One" },
  { value: "Two", label: "Two" },
  { value: "Three", label: "Three" },
  { value: "Four", label: "Four" },
  { value: "Five", label: "Five" },
  { value: "Six", label: "Six" },
  { value: "Seven", label: "Seven" },
  { value: "Eight", label: "Eight" },
  { value: "Nine", label: "Nine" },
  { value: "Ten", label: "Ten" },
];

const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

const RELIGIONS = [
  { value: "islam", label: "Islam" },
  { value: "hindu", label: "Hindu" },
  { value: "buddist", label: "Buddhist" },
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const STUDENTS_HREF = "/student/studentInformation";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

// Fields chosen from lists or pickers. Kept in state; text fields are read from the form.
type ControlledDetails = {
  admission: string;
  gender: string;
  religious: string;
  dateOfBirth: string;
  bloodGroup: string;
};

const EMPTY_DETAILS: ControlledDetails = {
  admission: "",
  gender: "",
  religious: "",
  dateOfBirth: "",
  bloodGroup: "",
};

// --------------------------------------------------
// Field components
// --------------------------------------------------

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

const Field = ({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  value,
  onChange,
}: FieldProps) => (
  <div className="min-w-0">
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
      {...(value !== undefined ? { value, onChange } : {})}
      className={INPUT_CLASS}
    />
  </div>
);

type SelectOption = { value: string; label: string };

type SelectFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[] | string[];
  placeholder: string;
  required?: boolean;
};

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  required = false,
}: SelectFieldProps) => {
  const normalised: SelectOption[] = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

  return (
    <div className="min-w-0">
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
          <option value="">{placeholder}</option>
          {normalised.map((option) => (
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
};

const FormSection = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) => (
  <section className={className}>
    <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
    <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
  </section>
);

// --------------------------------------------------
// Page
// --------------------------------------------------

const AddStudentPage = () => {
  const router = useRouter();

  const [addStudentWithFormData, { isLoading }] =
    useAddStudentWithFormDataMutation();

  const [details, setDetails] = useState<ControlledDetails>(EMPTY_DETAILS);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Release the object URL when it changes or the page unmounts.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleDetailChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast.error("Please choose a JPG or PNG image.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("The image must be 5 MB or smaller.");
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
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!selectedFile) {
      toast.error("Please add a student photo.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("data", JSON.stringify(student));

    try {
      const res = await addStudentWithFormData(formData).unwrap();

      if (res?.id) {
        toast.success("Student added.");
        router.push(STUDENTS_HREF);
      }
    } catch (error) {
      console.error(error);
      toast.error("Could not add the student. Please try again.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Add student
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create a new student record.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="space-y-8 p-6 sm:p-8">
            <FormSection title="Personal">
              <Field placeholder="e.g. Nusaiba Tasnim" label="Full name" name="name" required />

              <Field placeholder="S-1001" label="Student ID" name="studentIdNumber" required />

              <SelectField
                label="Class"
                name="admission"
                value={details.admission}
                onChange={handleDetailChange}
                options={CLASSES}
                placeholder="Select class"
                required
              />

              <Field placeholder="e.g. 23" label="Roll number" name="roll" required />

              <SelectField
                label="Gender"
                name="gender"
                value={details.gender}
                onChange={handleDetailChange}
                options={GENDERS}
                placeholder="Select gender"
                required
              />

              <Field
                label="Date of birth"
                name="dateOfBirth"
                type="date"
                value={details.dateOfBirth}
                onChange={handleDetailChange}
                required
              />

              <SelectField
                label="Blood group"
                name="bloodGroup"
                value={details.bloodGroup}
                onChange={handleDetailChange}
                options={BLOOD_GROUPS}
                placeholder="Select blood group"
                required
              />

              <SelectField
                label="Religion"
                name="religious"
                value={details.religious}
                onChange={handleDetailChange}
                options={RELIGIONS}
                placeholder="Select religion"
                required
              />
            </FormSection>

            <FormSection title="Family" className="border-t border-slate-200 pt-8">
              <Field placeholder="e.g. Zahed Iqbal" label="Father's name" name="fatherName" required />

              <Field placeholder="e.g. Jarin Tasnim" label="Mother's name" name="motherName" required />
            </FormSection>

            <FormSection title="Contact" className="border-t border-slate-200 pt-8">
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="name@example.com"
                required
              />

              <Field
                label="Contact number"
                name="contact"
                type="tel"
                placeholder="01XXXXXXXXX"
                required
              />

              <Field
                label="Emergency contact"
                name="emergencyContactNo"
                type="tel"
                placeholder="01XXXXXXXXX"
                required
              />

              <div className="sm:col-span-2">
                <Field
                  label="Address"
                  name="address"
                  placeholder="House, road, area, city"
                  required
                />
              </div>
            </FormSection>

            {/* PHOTO */}

            <section className="border-t border-slate-200 pt-8">
              <h2 className="text-sm font-semibold text-slate-900">
                Photo <span className="font-normal text-rose-500">*</span>
              </h2>

              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {previewUrl ? (
                    // Blob URL preview; next/image does not apply here.
                    <img
                      src={previewUrl}
                      alt="Selected student photo"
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
                    htmlFor="student-photo"
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
                  >
                    <ImageUp size={16} aria-hidden="true" />
                    {selectedFile ? "Change photo" : "Upload photo"}
                  </label>

                  <p className="mt-2 text-xs text-slate-500">
                    {selectedFile
                      ? selectedFile.name
                      : "JPG or PNG, up to 5 MB"}
                  </p>

                  <input
                    id="student-photo"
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
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Saving…
                </>
              ) : (
                <>
                  <Plus size={16} aria-hidden="true" />
                  Add student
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