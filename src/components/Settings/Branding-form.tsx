// "use client";

// import { toast } from "react-toastify";


// import { useUploadLogoMutation } from "@/redux/api/settingsApi";
// import { getErrorMessage, UseSettingsForm } from "./Use-settings-form";
// import { Field, FormCard, grid, Input, Section } from "./Form-kit";

// export function BrandingForm() {
//   const { form, isLoading, isError, saving, onSave } = UseSettingsForm("branding");
//   const { register, watch, setValue } = form;
//   const [uploadLogo, { isLoading: uploading }] = useUploadLogoMutation();
//   const logoUrl = watch("logoUrl");

//   const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const body = new FormData();
//     body.append("file", file);

//     try {
//       const { url } = await uploadLogo(body).unwrap();
//       setValue("logoUrl", url, { shouldDirty: true });
//       toast.success("Logo uploaded. Save to apply it.");
//     } catch (err) {
//       toast.error(getErrorMessage(err));
//     } finally {
//       e.target.value = "";
//     }
//   };

//   return (
//     <FormCard
//       title="Branding"
//       description="School name, logo, and colours used across the app, login page, and documents."
//       loading={isLoading}
//       error={isError}
//       onSubmit={onSave}
//       saving={saving}
//     >
//       <Section title="Identity">
//         <div className={grid}>
//           <Field label="Site name">
//             <Input {...register("siteName")} />
//           </Field>
//           <Field label="Favicon URL">
//             <Input placeholder="https://…" {...register("faviconUrl")} />
//           </Field>
//         </div>
//       </Section>

//       <Section title="Logo">
//         <div className="flex items-center gap-5">
//           <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-2">
//             {logoUrl ? (
//               // eslint-disable-next-line @next/next/no-img-element
//               <img src={logoUrl} alt="Logo preview" className="max-h-full max-w-full object-contain" />
//             ) : (
//               <span className="text-xs text-slate-400">No logo</span>
//             )}
//           </div>
//           <div className="space-y-2">
//             <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
//               {uploading ? "Uploading…" : "Upload logo"}
//               <input
//                 type="file"
//                 accept="image/png,image/jpeg,image/webp,image/svg+xml"
//                 className="sr-only"
//                 onChange={onFile}
//                 disabled={uploading}
//               />
//             </label>
//             <p className="text-xs text-slate-500">PNG, JPG, WEBP or SVG, up to 2 MB.</p>
//           </div>
//         </div>
//       </Section>

//       <Section title="Colours">
//         <div className={grid}>
//           <Field label="Primary colour" hint="Buttons, links, and active tabs.">
//             <Input type="color" className="h-11 cursor-pointer p-1" {...register("colors.primary")} />
//           </Field>
//           <Field label="Accent colour" hint="Highlights and charts.">
//             <Input type="color" className="h-11 cursor-pointer p-1" {...register("colors.accent")} />
//           </Field>
//         </div>
//       </Section>

//       <Section title="Footer">
//         <Field label="Footer text" hint="Shown at the bottom of reports and emails.">
//           <Input {...register("footerText")} />
//         </Field>
//       </Section>
//     </FormCard>
//   );
// }

"use client";

import type { ChangeEvent } from "react";
import { toast } from "react-toastify";
import { useLocale } from "@/components/common/locale-provider";
import { useUploadLogoMutation } from "@/redux/api/settingsApi";
import { Field, FormCard, grid, Input, Section } from "./Form-kit";
import { getErrorMessage, UseSettingsForm } from "./Use-settings-form";

export function BrandingForm() {
  const { t } = useLocale();
  const { form, isLoading, isError, saving, onSave } = UseSettingsForm("branding");
  const { register, watch, setValue } = form;
  const [uploadLogo, { isLoading: uploading }] = useUploadLogoMutation();
  const logoUrl = watch("logoUrl");

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const body = new FormData();
    body.append("file", file);

    try {
      const { url } = await uploadLogo(body).unwrap();
      setValue("logoUrl", url, { shouldDirty: true });
      toast.success(t("settings.branding.logoUploaded"));
    } catch (err) {
      toast.error(getErrorMessage(err, t("settings.form.genericError")));
    } finally {
      e.target.value = "";
    }
  };

  return (
    <FormCard
      title={t("settings.branding.title")}
      description={t("settings.branding.description")}
      loading={isLoading}
      error={isError}
      onSubmit={onSave}
      saving={saving}
    >
      <Section title={t("settings.branding.identity")}>
        <div className={grid}>
          <Field label={t("settings.branding.siteName")}>
            <Input {...register("siteName")} />
          </Field>
          <Field label={t("settings.branding.faviconUrl")}>
            <Input placeholder="https://…" {...register("faviconUrl")} />
          </Field>
        </div>
      </Section>

      <Section title={t("settings.branding.logo")}>
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-2">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt={t("settings.branding.logoPreviewAlt")}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <span className="text-xs text-slate-400">{t("settings.branding.noLogo")}</span>
            )}
          </div>
          <div className="space-y-2">
            <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              {uploading ? t("settings.branding.uploading") : t("settings.branding.uploadLogo")}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                className="sr-only"
                onChange={onFile}
                disabled={uploading}
              />
            </label>
            <p className="text-xs text-slate-500">{t("settings.branding.logoRequirements")}</p>
          </div>
        </div>
      </Section>

      <Section title={t("settings.branding.colours")}>
        <div className={grid}>
          <Field label={t("settings.branding.primaryColour")} hint={t("settings.branding.primaryHint")}>
            <Input type="color" className="h-11 cursor-pointer p-1" {...register("colors.primary")} />
          </Field>
          <Field label={t("settings.branding.accentColour")} hint={t("settings.branding.accentHint")}>
            <Input type="color" className="h-11 cursor-pointer p-1" {...register("colors.accent")} />
          </Field>
        </div>
      </Section>

      <Section title={t("settings.branding.footer")}>
        <Field label={t("settings.branding.footerText")} hint={t("settings.branding.footerHint")}>
          <Input {...register("footerText")} />
        </Field>
      </Section>
    </FormCard>
  );
}