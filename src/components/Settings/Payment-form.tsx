// "use client";

// import type { Path } from "react-hook-form";
// import type { PaymentSettings } from "@/redux/api/settingsApi";

// import { Check, Field, FormCard, Input, Section, Select, grid } from "./Form-kit";
// import { UseSettingsForm } from "./Use-settings-form";


// const PROVIDERS = [
//   { value: "none", label: "None (offline payments only)" },
//   { value: "sslcommerz", label: "SSLCommerz" },
//   { value: "bkash", label: "bKash" },
//   { value: "nagad", label: "Nagad" },
//   { value: "stripe", label: "Stripe" },
// ] as const;

// type Provider = Exclude<PaymentSettings["activeProvider"], "none">;

// /** `name` is a real form path, so register() is checked against PaymentSettings. */
// type ProviderField = {
//   name: Path<PaymentSettings>;
//   label: string;
//   secret?: boolean;
// };

// const PROVIDER_FIELDS: Record<Provider, ProviderField[]> = {
//   sslcommerz: [
//     { name: "sslcommerz.storeId", label: "Store ID" },
//     { name: "sslcommerz.storePassword", label: "Store password", secret: true },
//   ],
//   bkash: [
//     { name: "bkash.appKey", label: "App key", secret: true },
//     { name: "bkash.appSecret", label: "App secret", secret: true },
//     { name: "bkash.username", label: "Username" },
//     { name: "bkash.password", label: "Password", secret: true },
//   ],
//   nagad: [
//     { name: "nagad.merchantId", label: "Merchant ID" },
//     { name: "nagad.privateKey", label: "Private key", secret: true },
//   ],
//   stripe: [
//     { name: "stripe.publishableKey", label: "Publishable key" },
//     { name: "stripe.secretKey", label: "Secret key", secret: true },
//     { name: "stripe.webhookSecret", label: "Webhook secret", secret: true },
//   ],
// };

// export function PaymentForm() {
//   const { form, isLoading, isError, saving, testing, onSave, onTest } =
//     UseSettingsForm("payment");
//   const { register, watch } = form;

//   const provider = watch("activeProvider");
//   const activeLabel = PROVIDERS.find((p) => p.value === provider)?.label;

//   return (
//     <FormCard
//       title="Payments"
//       description="Online payment gateway for student fees. Keep sandbox on until you have tested every flow."
//       loading={isLoading}
//       error={isError}
//       onSubmit={onSave}
//       saving={saving}
//       onTest={provider !== "none" ? onTest : undefined}
//       testing={testing}
//     >
//       <div className={grid}>
//         <Field label="Active gateway">
//           <Select {...register("activeProvider")}>
//             {PROVIDERS.map((p) => (
//               <option key={p.value} value={p.value}>
//                 {p.label}
//               </option>
//             ))}
//           </Select>
//         </Field>
//         <div className="flex items-end pb-2">
//           <Check label="Sandbox (test) mode" {...register("sandbox")} />
//         </div>
//       </div>

//       {provider !== "none" && (
//         <Section title={`${activeLabel} credentials`}>
//           <div className={grid}>
//             {PROVIDER_FIELDS[provider]?.map((f) => (
//               <Field key={f.name} label={f.label}>
//                 <Input
//                   type={f.secret ? "password" : "text"}
//                   autoComplete="off"
//                   {...register(f.name)}
//                 />
//               </Field>
//             ))}
//           </div>
//           <p className="text-xs text-slate-500">
//             Saved secrets are shown as dots. Leave them unchanged to keep the stored value.
//           </p>
//         </Section>
//       )}
//     </FormCard>
//   );
// }

"use client";

import type { Path } from "react-hook-form";
import type { PaymentSettings } from "@/redux/api/settingsApi";
import { useLocale } from "@/components/common/locale-provider";
import { Check, Field, FormCard, Input, Section, Select, fill, grid } from "./Form-kit";
import { UseSettingsForm } from "./Use-settings-form";

const PROVIDERS = [
  { value: "none", labelKey: "settings.payments.providerNone" },
  { value: "sslcommerz", labelKey: "settings.payments.providerSslcommerz" },
  { value: "bkash", labelKey: "settings.payments.providerBkash" },
  { value: "nagad", labelKey: "settings.payments.providerNagad" },
  { value: "stripe", labelKey: "settings.payments.providerStripe" },
] as const;

type Provider = Exclude<PaymentSettings["activeProvider"], "none">;

/** `name` is a real form path, so register() is checked against PaymentSettings. */
type ProviderField = {
  name: Path<PaymentSettings>;
  labelKey: string;
  secret?: boolean;
};

const PROVIDER_FIELDS: Record<Provider, ProviderField[]> = {
  sslcommerz: [
    { name: "sslcommerz.storeId", labelKey: "settings.payments.field.storeId" },
    { name: "sslcommerz.storePassword", labelKey: "settings.payments.field.storePassword", secret: true },
  ],
  bkash: [
    { name: "bkash.appKey", labelKey: "settings.payments.field.appKey", secret: true },
    { name: "bkash.appSecret", labelKey: "settings.payments.field.appSecret", secret: true },
    { name: "bkash.username", labelKey: "settings.field.username" },
    { name: "bkash.password", labelKey: "settings.field.password", secret: true },
  ],
  nagad: [
    { name: "nagad.merchantId", labelKey: "settings.payments.field.merchantId" },
    { name: "nagad.privateKey", labelKey: "settings.payments.field.privateKey", secret: true },
  ],
  stripe: [
    { name: "stripe.publishableKey", labelKey: "settings.payments.field.publishableKey" },
    { name: "stripe.secretKey", labelKey: "settings.field.secretKey", secret: true },
    { name: "stripe.webhookSecret", labelKey: "settings.payments.field.webhookSecret", secret: true },
  ],
};

export function PaymentForm() {
  const { t } = useLocale();
  const { form, isLoading, isError, saving, testing, onSave, onTest } =
    UseSettingsForm("payment");
  const { register, watch } = form;

  const provider = watch("activeProvider");
  const activeLabelKey = PROVIDERS.find((p) => p.value === provider)?.labelKey;

  return (
    <FormCard
      title={t("settings.payments.title")}
      description={t("settings.payments.description")}
      loading={isLoading}
      error={isError}
      onSubmit={onSave}
      saving={saving}
      onTest={provider !== "none" ? onTest : undefined}
      testing={testing}
    >
      <div className={grid}>
        <Field label={t("settings.payments.activeGateway")}>
          <Select {...register("activeProvider")}>
            {PROVIDERS.map((p) => (
              <option key={p.value} value={p.value}>
                {t(p.labelKey)}
              </option>
            ))}
          </Select>
        </Field>
        <div className="flex items-end pb-2">
          <Check label={t("settings.payments.sandbox")} {...register("sandbox")} />
        </div>
      </div>

      {provider !== "none" && activeLabelKey && (
        <Section
          title={fill(t("settings.payments.credentials"), {
            provider: t(activeLabelKey),
          })}
        >
          <div className={grid}>
            {PROVIDER_FIELDS[provider]?.map((f) => (
              <Field key={f.name} label={t(f.labelKey)}>
                <Input
                  type={f.secret ? "password" : "text"}
                  autoComplete="off"
                  {...register(f.name)}
                />
              </Field>
            ))}
          </div>
          <p className="text-xs text-slate-500">{t("settings.payments.credentialsHint")}</p>
        </Section>
      )}
    </FormCard>
  );
}