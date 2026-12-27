// "use client";


// import { Check, Field, FormCard, Input, Section, grid } from "./Form-kit";
// import { UseSettingsForm } from "./Use-settings-form";

// export function EmailForm() {
//   const { form, isLoading, isError, saving, testing, onSave, onTest } =
//     UseSettingsForm("smtp");
//   const { register } = form;

//   return (
//     <FormCard
//       title="Email (SMTP)"
//       description="Used for invoices, password resets, and notices. Test the connection before you rely on it."
//       loading={isLoading}
//       error={isError}
//       onSubmit={onSave}
//       saving={saving}
//       onTest={onTest}
//       testing={testing}
//     >
//       <Check label="Enable email sending" {...register("enabled")} />

//       <Section title="Server">
//         <div className={grid}>
//           <Field label="SMTP host">
//             <Input placeholder="smtp.gmail.com" {...register("host")} />
//           </Field>
//           <Field label="Port">
//             <Input type="number" {...register("port")} />
//           </Field>
//           <Field label="Username">
//             <Input autoComplete="off" {...register("username")} />
//           </Field>
//           <Field label="Password">
//             <Input
//               type="password"
//               autoComplete="new-password"
//               {...register("password")}
//             />
//           </Field>
//         </div>
//         <Check label="Use SSL/TLS (port 465)" {...register("secure")} />
//       </Section>

//       <Section title="Sender">
//         <div className={grid}>
//           <Field label="From name">
//             <Input {...register("fromName")} />
//           </Field>
//           <Field label="From email">
//             <Input type="email" {...register("fromEmail")} />
//           </Field>
//         </div>
//       </Section>
//     </FormCard>
//   );
// }

"use client";

import { useLocale } from "@/components/common/locale-provider";
import { Check, Field, FormCard, Input, Section, grid } from "./Form-kit";
import { UseSettingsForm } from "./Use-settings-form";

export function EmailForm() {
  const { t } = useLocale();
  const { form, isLoading, isError, saving, testing, onSave, onTest } =
    UseSettingsForm("smtp");
  const { register } = form;

  return (
    <FormCard
      title={t("settings.email.title")}
      description={t("settings.email.description")}
      loading={isLoading}
      error={isError}
      onSubmit={onSave}
      saving={saving}
      onTest={onTest}
      testing={testing}
    >
      <Check label={t("settings.email.enable")} {...register("enabled")} />

      <Section title={t("settings.email.server")}>
        <div className={grid}>
          <Field label={t("settings.email.host")}>
            <Input placeholder="smtp.gmail.com" {...register("host")} />
          </Field>
          <Field label={t("settings.email.port")}>
            <Input type="number" {...register("port")} />
          </Field>
          <Field label={t("settings.field.username")}>
            <Input autoComplete="off" {...register("username")} />
          </Field>
          <Field label={t("settings.field.password")}>
            <Input type="password" autoComplete="new-password" {...register("password")} />
          </Field>
        </div>
        <Check label={t("settings.email.useTls")} {...register("secure")} />
      </Section>

      <Section title={t("settings.email.sender")}>
        <div className={grid}>
          <Field label={t("settings.email.fromName")}>
            <Input {...register("fromName")} />
          </Field>
          <Field label={t("settings.email.fromEmail")}>
            <Input type="email" {...register("fromEmail")} />
          </Field>
        </div>
      </Section>
    </FormCard>
  );
}