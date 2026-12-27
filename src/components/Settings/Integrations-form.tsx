// "use client";



// import { Check, Field, FormCard, grid, Input, Section, Select } from "./Form-kit";
// import { UseSettingsForm } from "./Use-settings-form";


// export function IntegrationsForm() {
//   const { form, isLoading, isError, saving, onSave } = UseSettingsForm("integrations");
//   const { register, watch } = form;
//   const storageProvider = watch("storage.provider");

//   return (
//     <FormCard
//       title="Integrations"
//       description="Third-party services and API keys. Only enable what you use."
//       loading={isLoading}
//       error={isError}
//       onSubmit={onSave}
//       saving={saving}
//     >
//       <Section title="SMS">
//         <Check label="Enable SMS notifications" {...register("sms.enabled")} />
//         <div className={grid}>
//           <Field label="Provider">
//             <Input placeholder="e.g. SSL Wireless" {...register("sms.provider")} />
//           </Field>
//           <Field label="Sender ID">
//             <Input {...register("sms.senderId")} />
//           </Field>
//           <Field label="API key">
//             <Input type="password" autoComplete="off" {...register("sms.apiKey")} />
//           </Field>
//         </div>
//       </Section>

//       <Section title="Maps">
//         <Check label="Enable maps" {...register("maps.enabled")} />
//         <Field label="Google Maps API key">
//           <Input type="password" autoComplete="off" {...register("maps.apiKey")} />
//         </Field>
//       </Section>

//       <Section title="File storage">
//         <Field label="Storage provider">
//           <Select {...register("storage.provider")}>
//             <option value="local">Local disk</option>
//             <option value="s3">Amazon S3 / S3-compatible</option>
//           </Select>
//         </Field>
//         {storageProvider === "s3" && (
//           <div className={grid}>
//             <Field label="Bucket">
//               <Input {...register("storage.bucket")} />
//             </Field>
//             <Field label="Access key">
//               <Input autoComplete="off" {...register("storage.accessKey")} />
//             </Field>
//             <Field label="Secret key">
//               <Input type="password" autoComplete="off" {...register("storage.secretKey")} />
//             </Field>
//           </div>
//         )}
//       </Section>

//       <Section title="Error tracking">
//         <Check label="Enable error tracking" {...register("errorTracking.enabled")} />
//         <Field label="DSN" hint="Sentry or similar project DSN.">
//           <Input type="password" autoComplete="off" {...register("errorTracking.dsn")} />
//         </Field>
//       </Section>
//     </FormCard>
//   );
// }

"use client";

import { useLocale } from "@/components/common/locale-provider";
import { Check, Field, FormCard, grid, Input, Section, Select } from "./Form-kit";
import { UseSettingsForm } from "./Use-settings-form";

export function IntegrationsForm() {
  const { t } = useLocale();
  const { form, isLoading, isError, saving, onSave } = UseSettingsForm("integrations");
  const { register, watch } = form;
  const storageProvider = watch("storage.provider");

  return (
    <FormCard
      title={t("settings.integrations.title")}
      description={t("settings.integrations.description")}
      loading={isLoading}
      error={isError}
      onSubmit={onSave}
      saving={saving}
    >
      <Section title={t("settings.integrations.sms")}>
        <Check label={t("settings.integrations.enableSms")} {...register("sms.enabled")} />
        <div className={grid}>
          <Field label={t("settings.integrations.smsProvider")}>
            <Input
              placeholder={t("settings.integrations.smsProviderPlaceholder")}
              {...register("sms.provider")}
            />
          </Field>
          <Field label={t("settings.integrations.senderId")}>
            <Input {...register("sms.senderId")} />
          </Field>
          <Field label={t("settings.field.apiKey")}>
            <Input type="password" autoComplete="off" {...register("sms.apiKey")} />
          </Field>
        </div>
      </Section>

      <Section title={t("settings.integrations.maps")}>
        <Check label={t("settings.integrations.enableMaps")} {...register("maps.enabled")} />
        <Field label={t("settings.integrations.googleMapsKey")}>
          <Input type="password" autoComplete="off" {...register("maps.apiKey")} />
        </Field>
      </Section>

      <Section title={t("settings.integrations.fileStorage")}>
        <Field label={t("settings.integrations.storageProvider")}>
          <Select {...register("storage.provider")}>
            <option value="local">{t("settings.integrations.localDisk")}</option>
            <option value="s3">{t("settings.integrations.s3")}</option>
          </Select>
        </Field>
        {storageProvider === "s3" && (
          <div className={grid}>
            <Field label={t("settings.integrations.bucket")}>
              <Input {...register("storage.bucket")} />
            </Field>
            <Field label={t("settings.field.accessKey")}>
              <Input autoComplete="off" {...register("storage.accessKey")} />
            </Field>
            <Field label={t("settings.field.secretKey")}>
              <Input type="password" autoComplete="off" {...register("storage.secretKey")} />
            </Field>
          </div>
        )}
      </Section>

      <Section title={t("settings.integrations.errorTracking")}>
        <Check
          label={t("settings.integrations.enableErrorTracking")}
          {...register("errorTracking.enabled")}
        />
        <Field label={t("settings.integrations.dsn")} hint={t("settings.integrations.dsnHint")}>
          <Input type="password" autoComplete="off" {...register("errorTracking.dsn")} />
        </Field>
      </Section>
    </FormCard>
  );
}