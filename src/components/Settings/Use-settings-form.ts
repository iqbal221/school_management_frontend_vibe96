// "use client";

// import { useEffect } from "react";
// import { useForm, type DefaultValues } from "react-hook-form";
// import { toast } from "react-toastify";
// import {
//   useGetSettingsQuery,
//   useTestSettingsMutation,
//   useUpdateSettingsMutation,
//   type GroupName,
//   type SettingsMap,
//   type TestSettingsArg,
//   type UpdateSettingsArg,
// } from "@/redux/api/settingsApi";

// /** Turns a backend error into a readable message, listing Zod issues when present. */
// export function getErrorMessage(err: unknown): string {
//   const data = (err as { data?: { issues?: { path?: string; message: string }[]; message?: string } })?.data;

//   if (Array.isArray(data?.issues) && data.issues.length > 0) {
//     return data.issues
//       .map((i) => (i.path ? `${i.path}: ${i.message}` : i.message))
//       .join("\n");
//   }

//   return data?.message ?? "Something went wrong. Please try again.";
// }

// export function UseSettingsForm<G extends GroupName>(group: G) {
//   type Values = SettingsMap[G];

//   const { data, isLoading, isError } = useGetSettingsQuery(group);
//   const [saveSetting, { isLoading: saving }] = useUpdateSettingsMutation();
//   const [testSetting, { isLoading: testing }] = useTestSettingsMutation();

//   const form = useForm<Values>();
//   const { reset, getValues, handleSubmit } = form;

//   // Fill the form once the saved settings arrive
//   useEffect(() => {
//     if (data) reset(data as DefaultValues<Values>);
//   }, [data, reset]);

//   const onSave = handleSubmit(async (values) => {
//     try {
//       // The server returns masked secrets, so the form shows them masked too
//       const saved = (await saveSetting({
//         group,
//         body: values,
//       } as UpdateSettingsArg).unwrap()) as Values;

//       reset(saved as DefaultValues<Values>);
//       toast.success("Settings saved");
//     } catch (err) {
//       toast.error(getErrorMessage(err));
//     }
//   });

//   const onTest = async () => {
//     try {
//       const res = await testSetting({
//         group,
//         body: getValues(),
//       } as TestSettingsArg).unwrap();

//       if (res.ok) toast.success(res.message);
//       else toast.error(res.message);
//     } catch (err) {
//       toast.error(getErrorMessage(err));
//     }
//   };

//   return { form, isLoading, isError, saving, testing, onSave, onTest };
// }

"use client";

import { useEffect } from "react";
import { useForm, type DefaultValues } from "react-hook-form";
import { toast } from "react-toastify";
import {
  useGetSettingsQuery,
  useTestSettingsMutation,
  useUpdateSettingsMutation,
  type GroupName,
  type SettingsMap,
  type TestSettingsArg,
  type UpdateSettingsArg,
} from "@/redux/api/settingsApi";
import { useLocale } from "@/components/common/locale-provider";

/**
 * Turns a backend error into a readable message, listing Zod issues when present.
 * `fallback` is the translated text shown when the server sends no message.
 */
export function getErrorMessage(err: unknown, fallback: string): string {
  const data = (err as { data?: { issues?: { path?: string; message: string }[]; message?: string } })?.data;

  if (Array.isArray(data?.issues) && data.issues.length > 0) {
    return data.issues
      .map((i) => (i.path ? `${i.path}: ${i.message}` : i.message))
      .join("\n");
  }

  return data?.message ?? fallback;
}

export function UseSettingsForm<G extends GroupName>(group: G) {
  type Values = SettingsMap[G];

  const { t } = useLocale();
  const { data, isLoading, isError } = useGetSettingsQuery(group);
  const [saveSetting, { isLoading: saving }] = useUpdateSettingsMutation();
  const [testSetting, { isLoading: testing }] = useTestSettingsMutation();

  const form = useForm<Values>();
  const { reset, getValues, handleSubmit } = form;

  // Fill the form once the saved settings arrive
  useEffect(() => {
    if (data) reset(data as DefaultValues<Values>);
  }, [data, reset]);

  const onSave = handleSubmit(async (values) => {
    try {
      // The server returns masked secrets, so the form shows them masked too
      const saved = (await saveSetting({
        group,
        body: values,
      } as UpdateSettingsArg).unwrap()) as Values;

      reset(saved as DefaultValues<Values>);
      toast.success(t("settings.saved"));
    } catch (err) {
      toast.error(getErrorMessage(err, t("settings.form.genericError")));
    }
  });

  const onTest = async () => {
    try {
      const res = await testSetting({
        group,
        body: getValues(),
      } as TestSettingsArg).unwrap();

      if (res.ok) toast.success(res.message);
      else toast.error(res.message);
    } catch (err) {
      toast.error(getErrorMessage(err, t("settings.form.genericError")));
    }
  };

  return { form, isLoading, isError, saving, testing, onSave, onTest };
}