
"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { toast } from "react-toastify";
import { ChevronDown, Loader2 } from "lucide-react";
import { useOfficialQuery, useUpdateOfficialMutation } from "@/redux/api/officialApi";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const OFFICIALS_HREF = "/instituteInfo/officialInfo";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

// --------------------------------------------------
// Small UI pieces
// --------------------------------------------------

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
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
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

// --------------------------------------------------
// Page
// --------------------------------------------------

const EditOfficialPage = ({ params }: { params: { id: string } }) => {
  const { id } = params;
  const router = useRouter();

  const { data: official, isLoading, isFetching, isError } = useOfficialQuery(id);
  const [updateOfficial, { isLoading: isUpdating }] = useUpdateOfficialMutation();

  // null means the user has not changed the blood group, so the saved value is shown.
  const [bloodGroupChoice, setBloodGroupChoice] = useState<string | null>(null);

  const bloodGroup = bloodGroupChoice ?? official?.bloodGroup ?? "";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const readField = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? "";

    const payload = {
      name: readField("name"),
      designation: readField("designation"),
      email: readField("email"),
      contact: readField("contact"),
      address: readField("address"),
      bloodGroup,
    };

    // Native `required` covers empty fields; this catches whitespace-only input.
    if (Object.values(payload).some((value) => !value)) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      const res = await updateOfficial({ id, data: payload }).unwrap();

      if (res?.id) {
        toast.success("Official updated.");
        router.push(OFFICIALS_HREF);
      }
    } catch (error) {
      console.error("Official update failed:", error);
      toast.error("Could not update the official. Please try again.");
    }
  };

  // --------------------------------------------------
  // States
  // --------------------------------------------------

  if (isLoading || isFetching) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-slate-50">
        <Loader2 size={24} className="animate-spin text-blue-600" aria-hidden="true" />
        <p className="text-sm text-slate-500">Loading official…</p>
      </div>
    );
  }

  if (isError || !official) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Official not found</h2>
          <p className="mt-1 text-sm text-slate-500">This record may have been removed.</p>
          <button
            type="button"
            onClick={() => router.push(OFFICIALS_HREF)}
            className={`mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 ${FOCUS_RING}`}
          >
            Back to officials
          </button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Page
  // --------------------------------------------------

  return (
    <div className="h-auto w-full bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Edit official
          </h1>
        </header>

        <form
          key={official.id ?? id}
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <Field label="Full name" htmlFor="name" required>
              <input
                id="name"
                name="name"
                type="text"
                required
                defaultValue={official.name ?? ""}
                placeholder="e.g. Rahim Uddin"
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="Designation" htmlFor="designation" required>
              <input
                id="designation"
                name="designation"
                type="text"
                required
                defaultValue={official.designation ?? ""}
                placeholder="e.g. Headmaster"
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="Email" htmlFor="email" required>
              <input
                id="email"
                name="email"
                type="email"
                required
                defaultValue={official.email ?? ""}
                placeholder="name@example.com"
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="Contact number" htmlFor="contact" required>
              <input
                id="contact"
                name="contact"
                type="tel"
                required
                defaultValue={official.contact ?? ""}
                placeholder="01XXXXXXXXX"
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="Blood group" htmlFor="bloodGroup" required>
              <div className="relative">
                <select
                  id="bloodGroup"
                  name="bloodGroup"
                  required
                  value={bloodGroup}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    setBloodGroupChoice(e.target.value)
                  }
                  className={`${INPUT_CLASS} appearance-none pr-9`}
                >
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </Field>

            <Field label="Address" htmlFor="address" required className="sm:col-span-2">
              <input
                id="address"
                name="address"
                type="text"
                required
                defaultValue={official.address ?? ""}
                placeholder="House, road, area, city"
                className={INPUT_CLASS}
              />
            </Field>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
            <button
              type="button"
              onClick={() => router.push(OFFICIALS_HREF)}
              disabled={isUpdating}
              className={`inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_RING}`}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isUpdating}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS_RING}`}
            >
              {isUpdating ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Saving…
                </>
              ) : (
                "Save changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditOfficialPage;