import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi";

/* ============================ types ============================ */

export type SmtpSettings = {
  enabled: boolean;
  host: string;
  port: number;
  secure: boolean;
  username: string;
  password: string;
  fromName: string;
  fromEmail: string;
};

export type PaymentProvider = "none" | "sslcommerz" | "bkash" | "nagad" | "stripe";

export type PaymentSettings = {
  activeProvider: PaymentProvider;
  sandbox: boolean;
  sslcommerz: { storeId: string; storePassword: string };
  bkash: { appKey: string; appSecret: string; username: string; password: string };
  nagad: { merchantId: string; privateKey: string };
  stripe: { publishableKey: string; secretKey: string; webhookSecret: string };
};

export type BrandingSettings = {
  siteName: string;
  logoUrl: string;
  faviconUrl: string;
  colors: { primary: string; accent: string };
  footerText: string;
};

/** Returned by GET/PUT /admin-setting/settings/branding. */
export type AdminBrandingSettings = BrandingSettings & {
  palette: Record<string, string>;
  warnings: string[];
};

export type DateFormat = "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";

export type LocaleSettings = {
  defaultCurrency: string;
  defaultLanguage: string;
  timezone: string;
  dateFormat: DateFormat;
};

export type IntegrationsSettings = {
  sms: { enabled: boolean; provider: string; senderId: string; apiKey: string };
  maps: { enabled: boolean; apiKey: string };
  storage: { provider: "local" | "s3"; bucket: string; accessKey: string; secretKey: string };
  errorTracking: { enabled: boolean; dsn: string };
};

export type SettingsMap = {
  smtp: SmtpSettings;
  payment: PaymentSettings;
  branding: AdminBrandingSettings;
  locale: LocaleSettings;
  integrations: IntegrationsSettings;
};

export type GroupName = keyof SettingsMap;

export type Currency = {
  code: string;
  name: string;
  symbol: string;
  decimals: number;
  isActive: boolean;
  isDefault: boolean;
};

export type Language = {
  code: string;
  name: string;
  nativeName: string;
  direction: "ltr" | "rtl";
  isActive: boolean;
  isDefault: boolean;
};

export type CurrencyInput = Omit<Currency, "isDefault"> & { isDefault?: boolean };
export type LanguageInput = Omit<Language, "isDefault"> & { isDefault?: boolean };

export type PublicConfig = {
  branding: BrandingSettings & { palette: Record<string, string> };
  locale: LocaleSettings;
  currencies: Pick<Currency, "code" | "name" | "symbol" | "decimals" | "isDefault">[];
  languages: Pick<Language, "code" | "name" | "nativeName" | "direction" | "isDefault">[];
};

export type TestResult = { ok: boolean; message: string };

export type AuditEntry = {
  id: string;
  actorId: string;
  action: string;
  target: string;
  createdAt: string;
};

export type AuditPage = { items: AuditEntry[]; total: number; page: number; limit: number };

export type UploadResult = { url: string };

/** Pairs each group with its own body type, so a mismatch is a compile error. */
type GroupArg<T = {}> = {
  [G in GroupName]: { group: G; body: SettingsMap[G] } & T;
}[GroupName];

export type UpdateSettingsArg = GroupArg;
export type TestSettingsArg = GroupArg;

/* ============================ endpoints ============================ */

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /* ---------- public ---------- */

    getPublicConfig: build.query<PublicConfig, void>({
      query: () => ({ url: "/public/config", method: "GET" }),
      providesTags: [{ type: tagTypes.Settings, id: "PUBLIC" }],
    }),

    /* ---------- settings groups (admin) ---------- */

    getSettings: build.query<SettingsMap[GroupName], GroupName>({
      query: (group) => ({ url: `/admin-setting/settings/${group}`, method: "GET" }),
      providesTags: (_r, _e, group) => [{ type: tagTypes.Settings, id: group }],
    }),

    updateSettings: build.mutation<SettingsMap[GroupName], UpdateSettingsArg>({
      query: ({ group, body }) => ({
        url: `/admin-setting/settings/${group}`,
        method: "PUT",
        data: body,
      }),
      invalidatesTags: (_r, _e, { group }) => [
        { type: tagTypes.Settings, id: group },
        { type: tagTypes.Settings, id: "PUBLIC" },
        { type: tagTypes.Settings, id: "AUDIT" },
      ],
    }),

    testSettings: build.mutation<TestResult, TestSettingsArg>({
      query: ({ group, body }) => ({
        url: `/admin-setting/settings/${group}/test`,
        method: "POST",
        data: body,
      }),
    }),

    /* ---------- uploads ---------- */

    uploadLogo: build.mutation<UploadResult, FormData>({
      query: (body) => ({ url: "/admin-setting/uploads/logo", method: "POST", data: body }),
    }),

    uploadFavicon: build.mutation<UploadResult, FormData>({
      query: (body) => ({ url: "/admin-setting/uploads/favicon", method: "POST", data: body }),
    }),

    /* ---------- audit log ---------- */

    getAuditLogs: build.query<AuditPage, { page: number; limit: number }>({
      query: (params) => ({ url: "/admin-setting/audit-logs", method: "GET", params }),
      providesTags: [{ type: tagTypes.Settings, id: "AUDIT" }],
    }),

    /* ---------- currencies ---------- */

    getCurrencies: build.query<Currency[], void>({
      query: () => ({ url: "/admin-setting/currencies", method: "GET" }),
      providesTags: [{ type: tagTypes.Currency, id: "LIST" }],
    }),

    createCurrency: build.mutation<Currency, CurrencyInput>({
      query: (data) => ({ url: "/admin-setting/currencies", method: "POST", data }),
      invalidatesTags: [
        { type: tagTypes.Currency, id: "LIST" },
        { type: tagTypes.Settings, id: "PUBLIC" },
      ],
    }),

    updateCurrency: build.mutation<Currency, { code: string } & Partial<CurrencyInput>>({
      query: ({ code, ...data }) => ({
        url: `/admin-setting/currencies/${encodeURIComponent(code)}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: [
        { type: tagTypes.Currency, id: "LIST" },
        { type: tagTypes.Settings, id: "PUBLIC" },
      ],
    }),

    deleteCurrency: build.mutation<{ ok: true }, string>({
      query: (code) => ({
        url: `/admin-setting/currencies/${encodeURIComponent(code)}`,
        method: "DELETE",
      }),
      invalidatesTags: [
        { type: tagTypes.Currency, id: "LIST" },
        { type: tagTypes.Settings, id: "PUBLIC" },
      ],
    }),

    /* ---------- languages ---------- */

    getLanguages: build.query<Language[], void>({
      query: () => ({ url: "/admin-setting/languages", method: "GET" }),
      providesTags: [{ type: tagTypes.Language, id: "LIST" }],
    }),

    createLanguage: build.mutation<Language, LanguageInput>({
      query: (data) => ({ url: "/admin-setting/languages", method: "POST", data }),
      invalidatesTags: [
        { type: tagTypes.Language, id: "LIST" },
        { type: tagTypes.Settings, id: "PUBLIC" },
      ],
    }),

    updateLanguage: build.mutation<Language, { code: string } & Partial<LanguageInput>>({
      query: ({ code, ...data }) => ({
        url: `/admin-setting/languages/${encodeURIComponent(code)}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: [
        { type: tagTypes.Language, id: "LIST" },
        { type: tagTypes.Settings, id: "PUBLIC" },
      ],
    }),

    deleteLanguage: build.mutation<{ ok: true }, string>({
      query: (code) => ({
        url: `/admin-setting/languages/${encodeURIComponent(code)}`,
        method: "DELETE",
      }),
      invalidatesTags: [
        { type: tagTypes.Language, id: "LIST" },
        { type: tagTypes.Settings, id: "PUBLIC" },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPublicConfigQuery,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useTestSettingsMutation,
  useUploadLogoMutation,
  useUploadFaviconMutation,
  useGetAuditLogsQuery,
  useGetCurrenciesQuery,
  useCreateCurrencyMutation,
  useUpdateCurrencyMutation,
  useDeleteCurrencyMutation,
  useGetLanguagesQuery,
  useCreateLanguageMutation,
  useUpdateLanguageMutation,
  useDeleteLanguageMutation,
} = settingsApi;