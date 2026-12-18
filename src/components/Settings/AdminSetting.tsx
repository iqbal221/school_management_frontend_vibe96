"use client";

import { useState, type ComponentType } from "react";
import { EmailForm } from "./Email-form";
import { PaymentForm } from "./Payment-form";
import { LocaleForm } from "./Locale-form";
import { IntegrationsForm } from "./Integrations-form";
import { AuditLogTable } from "./Audit-log-table";
import { BrandingForm } from "./Branding-form";

type TabId = "branding" | "email" | "payments" | "locale" | "integrations" | "audit";

type Tab = {
  id: TabId;
  label: string;
  Component: ComponentType;
};

const TABS: Tab[] = [
  { id: "branding", label: "Branding", Component: BrandingForm },
  { id: "email", label: "Email (SMTP)", Component: EmailForm },
  { id: "payments", label: "Payments", Component: PaymentForm },
  { id: "locale", label: "Currency & language", Component: LocaleForm },
  { id: "integrations", label: "Integrations", Component: IntegrationsForm },
  { id: "audit", label: "Audit log", Component: AuditLogTable },
];

export default function AdminSettingsPage() {
  const [activeId, setActiveId] = useState<TabId>("branding");

  // Falls back to the first tab, so this can never be undefined
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const ActiveForm = active.Component;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">
          Configure your school system without touching code.
        </p>
      </header>

      <nav
        role="tablist"
        className="flex gap-1 overflow-x-auto border-b border-slate-200"
      >
        {TABS.map((t) => {
          const selected = t.id === activeId;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(t.id)}
              className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition ${
                selected
                  ? "border-brand-600 text-brand-700"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </nav>

      <ActiveForm />
    </div>
  );
}