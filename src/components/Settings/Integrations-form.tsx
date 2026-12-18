"use client";



import { Check, Field, FormCard, grid, Input, Section, Select } from "./Form-kit";
import { UseSettingsForm } from "./Use-settings-form";


export function IntegrationsForm() {
  const { form, isLoading, isError, saving, onSave } = UseSettingsForm("integrations");
  const { register, watch } = form;
  const storageProvider = watch("storage.provider");

  return (
    <FormCard
      title="Integrations"
      description="Third-party services and API keys. Only enable what you use."
      loading={isLoading}
      error={isError}
      onSubmit={onSave}
      saving={saving}
    >
      <Section title="SMS">
        <Check label="Enable SMS notifications" {...register("sms.enabled")} />
        <div className={grid}>
          <Field label="Provider">
            <Input placeholder="e.g. SSL Wireless" {...register("sms.provider")} />
          </Field>
          <Field label="Sender ID">
            <Input {...register("sms.senderId")} />
          </Field>
          <Field label="API key">
            <Input type="password" autoComplete="off" {...register("sms.apiKey")} />
          </Field>
        </div>
      </Section>

      <Section title="Maps">
        <Check label="Enable maps" {...register("maps.enabled")} />
        <Field label="Google Maps API key">
          <Input type="password" autoComplete="off" {...register("maps.apiKey")} />
        </Field>
      </Section>

      <Section title="File storage">
        <Field label="Storage provider">
          <Select {...register("storage.provider")}>
            <option value="local">Local disk</option>
            <option value="s3">Amazon S3 / S3-compatible</option>
          </Select>
        </Field>
        {storageProvider === "s3" && (
          <div className={grid}>
            <Field label="Bucket">
              <Input {...register("storage.bucket")} />
            </Field>
            <Field label="Access key">
              <Input autoComplete="off" {...register("storage.accessKey")} />
            </Field>
            <Field label="Secret key">
              <Input type="password" autoComplete="off" {...register("storage.secretKey")} />
            </Field>
          </div>
        )}
      </Section>

      <Section title="Error tracking">
        <Check label="Enable error tracking" {...register("errorTracking.enabled")} />
        <Field label="DSN" hint="Sentry or similar project DSN.">
          <Input type="password" autoComplete="off" {...register("errorTracking.dsn")} />
        </Field>
      </Section>
    </FormCard>
  );
}