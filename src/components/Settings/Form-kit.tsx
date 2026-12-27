// "use client";

// import {
//   forwardRef,
//   type FormEventHandler,
//   type InputHTMLAttributes,
//   type ReactNode,
//   type SelectHTMLAttributes,
// } from "react";
// import { Loader2 } from "lucide-react";

// export const inputCls =
//   "h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 disabled:bg-slate-50 disabled:text-slate-400";

// export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
//   function Input({ className = "", ...props }, ref) {
//     return <input ref={ref} className={`${inputCls} ${className}`} {...props} />;
//   },
// );

// export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
//   function Select({ className = "", children, ...props }, ref) {
//     return (
//       <select ref={ref} className={`${inputCls} ${className}`} {...props}>
//         {children}
//       </select>
//     );
//   },
// );

// export const Check = forwardRef<
//   HTMLInputElement,
//   InputHTMLAttributes<HTMLInputElement> & { label: string }
// >(function Check({ label, ...props }, ref) {
//   return (
//     <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-700">
//       <input
//         ref={ref}
//         type="checkbox"
//         className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
//         {...props}
//       />
//       {label}
//     </label>
//   );
// });

// export function Field({
//   label,
//   hint,
//   children,
// }: {
//   label: string;
//   hint?: string;
//   children: ReactNode;
// }) {
//   return (
//     <div className="space-y-1.5">
//       <span className="block text-sm font-medium text-slate-700">{label}</span>
//       {children}
//       {hint && <p className="text-xs text-slate-500">{hint}</p>}
//     </div>
//   );
// }

// export function Section({ title, children }: { title: string; children: ReactNode }) {
//   return (
//     <div className="space-y-4">
//       <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
//       {children}
//     </div>
//   );
// }

// export const grid = "grid gap-4 sm:grid-cols-2";

// function FormSkeleton() {
//   return (
//     <div className="animate-pulse space-y-4">
//       <div className="h-11 rounded-lg bg-slate-100" />
//       <div className="grid gap-4 sm:grid-cols-2">
//         <div className="h-11 rounded-lg bg-slate-100" />
//         <div className="h-11 rounded-lg bg-slate-100" />
//       </div>
//       <div className="h-11 w-1/2 rounded-lg bg-slate-100" />
//     </div>
//   );
// }

// type FormCardProps = {
//   title: string;
//   description?: string;
//   loading: boolean;
//   error: boolean;
//   onSubmit: FormEventHandler<HTMLFormElement>;
//   saving: boolean;
//   onTest?: () => void;
//   testing?: boolean;
//   children: ReactNode;
// };

// export function FormCard({
//   title,
//   description,
//   loading,
//   error,
//   onSubmit,
//   saving,
//   onTest,
//   testing = false,
//   children,
// }: FormCardProps) {
//   return (
//     <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:p-8">
//       <header className="mb-6">
//         <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
//         {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
//       </header>

//       {loading ? (
//         <FormSkeleton />
//       ) : error ? (
//         <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
//           Could not load these settings. Refresh the page and try again.
//         </p>
//       ) : (
//         <form onSubmit={onSubmit} className="space-y-6">
//           {children}

//           <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">
//             {onTest && (
//               <button
//                 type="button"
//                 onClick={onTest}
//                 disabled={testing}
//                 className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
//               >
//                 {testing ? "Testing…" : "Test connection"}
//               </button>
//             )}
//             <button
//               type="submit"
//               disabled={saving}
//               className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
//             >
//               {saving && <Loader2 className="h-4 w-4 animate-spin" />}
//               {saving ? "Saving…" : "Save changes"}
//             </button>
//           </div>
//         </form>
//       )}
//     </section>
//   );
// }

"use client";

import {
  forwardRef,
  type FormEventHandler,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { Loader2 } from "lucide-react";
import { useLocale } from "@/components/common/locale-provider";

// Replaces {name} placeholders, e.g. fill("Page {page} of {total}", { page: 1, total: 3 })
export function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (text, [name, value]) => text.split(`{${name}}`).join(String(value)),
    template,
  );
}

export const inputCls =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 disabled:bg-slate-50 disabled:text-slate-400";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className = "", ...props }, ref) {
    return <input ref={ref} className={`${inputCls} ${className}`} {...props} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className = "", children, ...props }, ref) {
    return (
      <select ref={ref} className={`${inputCls} ${className}`} {...props}>
        {children}
      </select>
    );
  },
);

export const Check = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { label: string }
>(function Check({ label, ...props }, ref) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-700">
      <input
        ref={ref}
        type="checkbox"
        className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
        {...props}
      />
      {label}
    </label>
  );
});

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <span className="block text-sm font-medium text-slate-700">{label}</span>
      {children}
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {children}
    </div>
  );
}

export const grid = "grid gap-4 sm:grid-cols-2";

function FormSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-11 rounded-lg bg-slate-100" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-11 rounded-lg bg-slate-100" />
        <div className="h-11 rounded-lg bg-slate-100" />
      </div>
      <div className="h-11 w-1/2 rounded-lg bg-slate-100" />
    </div>
  );
}

type FormCardProps = {
  title: string;
  description?: string;
  loading: boolean;
  error: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  saving: boolean;
  onTest?: () => void;
  testing?: boolean;
  children: ReactNode;
};

export function FormCard({
  title,
  description,
  loading,
  error,
  onSubmit,
  saving,
  onTest,
  testing = false,
  children,
}: FormCardProps) {
  const { t } = useLocale();

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:p-8">
      <header className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </header>

      {loading ? (
        <FormSkeleton />
      ) : error ? (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {t("settings.form.loadError")}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-6">
          {children}

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">
            {onTest && (
              <button
                type="button"
                onClick={onTest}
                disabled={testing}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                {testing ? t("settings.form.testing") : t("settings.form.testConnection")}
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {saving ? t("settings.form.saving") : t("settings.form.saveChanges")}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}