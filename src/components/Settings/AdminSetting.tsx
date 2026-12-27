// "use client";

// import { useState, type ComponentType } from "react";
// import { EmailForm } from "./Email-form";
// import { PaymentForm } from "./Payment-form";
// import { LocaleForm } from "./Locale-form";
// import { IntegrationsForm } from "./Integrations-form";
// import { AuditLogTable } from "./Audit-log-table";
// import { BrandingForm } from "./Branding-form";

// type TabId = "branding" | "email" | "payments" | "locale" | "integrations" | "audit";

// type Tab = {
//   id: TabId;
//   label: string;
//   Component: ComponentType;
// };

// const TABS: Tab[] = [
//   { id: "branding", label: "Branding", Component: BrandingForm },
//   { id: "email", label: "Email (SMTP)", Component: EmailForm },
//   { id: "payments", label: "Payments", Component: PaymentForm },
//   { id: "locale", label: "Currency & language", Component: LocaleForm },
//   { id: "integrations", label: "Integrations", Component: IntegrationsForm },
//   { id: "audit", label: "Audit log", Component: AuditLogTable },
// ];

// export default function AdminSettingsPage() {
//   const [activeId, setActiveId] = useState<TabId>("branding");

//   // Falls back to the first tab, so this can never be undefined
//   const active = TABS.find((t) => t.id === activeId) ?? TABS[0];
//   const ActiveForm = active.Component;

//   return (
//     <div className="mx-auto max-w-5xl space-y-6 p-6">
//       <header>
//         <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
//         <p className="text-sm text-slate-500">
//           Configure your school system without touching code.
//         </p>
//       </header>

//       <nav
//         role="tablist"
//         className="flex gap-1 overflow-x-auto border-b border-slate-200"
//       >
//         {TABS.map((t) => {
//           const selected = t.id === activeId;
//           return (
//             <button
//               key={t.id}
//               type="button"
//               role="tab"
//               aria-selected={selected}
//               onClick={() => setActiveId(t.id)}
//               className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition ${
//                 selected
//                   ? "border-brand-600 text-brand-700"
//                   : "border-transparent text-slate-500 hover:text-slate-800"
//               }`}
//             >
//               {t.label}
//             </button>
//           );
//         })}
//       </nav>

//       <ActiveForm />
//     </div>
//   );
// }

"use client";

import { useState, type ComponentType } from "react";
import { useLocale } from "@/components/common/locale-provider";
import { EmailForm } from "./Email-form";
import { PaymentForm } from "./Payment-form";
import { LocaleForm } from "./Locale-form";
import { IntegrationsForm } from "./Integrations-form";
import { AuditLogTable } from "./Audit-log-table";
import { BrandingForm } from "./Branding-form";

type TabId = "branding" | "email" | "payments" | "locale" | "integrations" | "audit";

type TabDefinition = {
  id: TabId;
  labelKey: string;
  Component: ComponentType;
};

// Labels are dictionary keys, resolved with t() inside the component.
const TABS: TabDefinition[] = [
  { id: "branding", labelKey: "settings.tabs.branding", Component: BrandingForm },
  { id: "email", labelKey: "settings.tabs.email", Component: EmailForm },
  { id: "payments", labelKey: "settings.tabs.payments", Component: PaymentForm },
  { id: "locale", labelKey: "settings.tabs.locale", Component: LocaleForm },
  { id: "integrations", labelKey: "settings.tabs.integrations", Component: IntegrationsForm },
  { id: "audit", labelKey: "settings.tabs.audit", Component: AuditLogTable },
];

export default function AdminSettingsPage() {
  const { t } = useLocale();
  const [activeId, setActiveId] = useState<TabId>("branding");

  // Falls back to the first tab, so this can never be undefined.
  const active = TABS.find((tab) => tab.id === activeId) ?? TABS[0];
  const ActiveForm = active.Component;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">
          {t("settings.title")}
        </h1>
        <p className="text-sm text-slate-500">{t("settings.subtitle")}</p>
      </header>

      <nav
        role="tablist"
        aria-label={t("settings.tabList")}
        className="flex gap-1 overflow-x-auto border-b border-slate-200"
      >
        {TABS.map((tab) => {
          const selected = tab.id === activeId;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(tab.id)}
              className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition ${
                selected
                  ? "border-brand-600 text-brand-700"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t(tab.labelKey)}
            </button>
          );
        })}
      </nav>

      <ActiveForm />
    </div>
  );
}