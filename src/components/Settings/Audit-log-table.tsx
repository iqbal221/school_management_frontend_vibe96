// "use client";

// import { useGetAuditLogsQuery } from "@/redux/api/settingsApi";
// import { useState } from "react";


// const LIMIT = 20;

// export function AuditLogTable() {
//   const [page, setPage] = useState(1);
//   const { data, isLoading, isError, isFetching } = useGetAuditLogsQuery({ page, limit: LIMIT });

//   const totalPages = data ? Math.max(1, Math.ceil(data.total / LIMIT)) : 1;

//   return (
//     <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
//       <header className="border-b border-slate-100 px-6 py-5">
//         <h2 className="text-lg font-semibold text-slate-900">Audit log</h2>
//         <p className="mt-1 text-sm text-slate-500">Who changed which settings, and when.</p>
//       </header>

//       {isLoading ? (
//         <div className="animate-pulse space-y-3 p-6">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <div key={i} className="h-10 rounded bg-slate-100" />
//           ))}
//         </div>
//       ) : isError ? (
//         <p className="p-6 text-sm text-red-700">Could not load the audit log.</p>
//       ) : data?.items.length === 0 ? (
//         <p className="p-6 text-sm text-slate-500">No changes recorded yet.</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm">
//             <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
//               <tr>
//                 <th className="px-6 py-3 font-medium">When</th>
//                 <th className="px-6 py-3 font-medium">Action</th>
//                 <th className="px-6 py-3 font-medium">Section</th>
//                 <th className="px-6 py-3 font-medium">Changed by</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {data?.items.map((row) => (
//                 <tr key={row.id} className="hover:bg-slate-50/60">
//                   <td className="whitespace-nowrap px-6 py-3 text-slate-600">
//                     {new Date(row.createdAt).toLocaleString()}
//                   </td>
//                   <td className="px-6 py-3 text-slate-900">{row.action}</td>
//                   <td className="px-6 py-3 capitalize text-slate-700">{row.target}</td>
//                   <td className="px-6 py-3 font-mono text-xs text-slate-500">{row.actorId}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <footer className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm">
//         <span className="text-slate-500">
//           Page {page} of {totalPages}
//         </span>
//         <div className="flex gap-2">
//           <button
//             type="button"
//             onClick={() => setPage((p) => Math.max(1, p - 1))}
//             disabled={page <= 1 || isFetching}
//             className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
//           >
//             Previous
//           </button>
//           <button
//             type="button"
//             onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//             disabled={page >= totalPages || isFetching}
//             className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </footer>
//     </section>
//   );
// }

"use client";

import { useState } from "react";
import { useLocale } from "@/components/common/locale-provider";
import { useGetAuditLogsQuery } from "@/redux/api/settingsApi";
import { fill } from "./Form-kit";

const LIMIT = 20;

export function AuditLogTable() {
  const { t, language } = useLocale();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, isFetching } = useGetAuditLogsQuery({ page, limit: LIMIT });

  const totalPages = data ? Math.max(1, Math.ceil(data.total / LIMIT)) : 1;

  const formatNumber = (value: number) => {
    try {
      return new Intl.NumberFormat(language).format(value);
    } catch {
      return new Intl.NumberFormat("en-US").format(value);
    }
  };

  const formatDateTime = (value: string) => {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    try {
      return parsed.toLocaleString(language);
    } catch {
      return parsed.toLocaleString("en-US");
    }
  };

  return (
    <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
      <header className="border-b border-slate-100 px-6 py-5">
        <h2 className="text-lg font-semibold text-slate-900">{t("settings.audit.title")}</h2>
        <p className="mt-1 text-sm text-slate-500">{t("settings.audit.description")}</p>
      </header>

      {isLoading ? (
        <div className="animate-pulse space-y-3 p-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 rounded bg-slate-100" />
          ))}
        </div>
      ) : isError ? (
        <p className="p-6 text-sm text-red-700">{t("settings.audit.loadError")}</p>
      ) : data?.items.length === 0 ? (
        <p className="p-6 text-sm text-slate-500">{t("settings.audit.empty")}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">{t("settings.audit.when")}</th>
                <th className="px-6 py-3 font-medium">{t("settings.audit.action")}</th>
                <th className="px-6 py-3 font-medium">{t("settings.audit.section")}</th>
                <th className="px-6 py-3 font-medium">{t("settings.audit.changedBy")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data?.items.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/60">
                  <td className="whitespace-nowrap px-6 py-3 text-slate-600">
                    {formatDateTime(row.createdAt)}
                  </td>
                  <td className="px-6 py-3 text-slate-900">{row.action}</td>
                  <td className="px-6 py-3 capitalize text-slate-700">{row.target}</td>
                  <td className="px-6 py-3 font-mono text-xs text-slate-500">{row.actorId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <footer className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm">
        <span className="text-slate-500">
          {fill(t("settings.audit.pageOf"), {
            page: formatNumber(page),
            total: formatNumber(totalPages),
          })}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1 || isFetching}
            className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            {t("settings.audit.previous")}
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || isFetching}
            className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            {t("settings.audit.next")}
          </button>
        </div>
      </footer>
    </section>
  );
}