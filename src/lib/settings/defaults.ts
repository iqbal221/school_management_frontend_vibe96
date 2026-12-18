/* Shared (client + server) settings model. No Node-only imports here. */

export type Language = "en" | "bn";

export type PaymentProvider =
  | "none"
  | "sslcommerz"
  | "bkash"
  | "stripe"
  | "manual";

export type AppRole = "user" | "user";

export interface CurrencyOption {
  code: string; // ISO code, e.g. BDT
  name: string;
  symbol: string;
  rate: number; // units of this currency per 1 unit of the base currency
  decimals: number;
}

export interface DemoAccount {
  id: string;
  label: string;
  role: AppRole;
  userId: string;
  password: string; // stored encrypted on the server, never sent to the browser
}

export interface AppSettings {
  branding: {
    siteName: string;
    shortName: string;
    tagline: string;
    logo: string; // data URL or https URL; empty string = bundled logo
    primaryColor: string; // hex
    footerText: string;
    address: string;
    contactEmail: string;
    contactPhone: string;
  };
  smtp: {
    enabled: boolean;
    host: string;
    port: number;
    secure: boolean; // true = SSL/TLS on connect (port 465)
    username: string;
    password: string;
    fromName: string;
    fromEmail: string;
  };
  payment: {
    provider: PaymentProvider;
    sandbox: boolean;
    storeId: string;
    storeSecret: string;
    publicKey: string;
    secretKey: string;
  };
  localization: {
    defaultLanguage: Language;
    enabledLanguages: Language[];
    baseCurrency: string;
    currencies: CurrencyOption[];
    defaultDisplayCurrency: string;
  };
  demo: {
    enabled: boolean;
    accounts: DemoAccount[];
  };
}

/** Public subset served to the browser (no secrets, no SMTP or payment data). */
export interface PublicSettings {
  branding: Pick<
    AppSettings["branding"],
    "siteName" | "shortName" | "tagline" | "logo" | "primaryColor" | "footerText" | "address" | "contactEmail" | "contactPhone"
  >;
  localization: AppSettings["localization"];
  demo: {
    enabled: boolean;
    accounts: Pick<DemoAccount, "id" | "label" | "role">[];
  };
  integrations: {
    apiBaseUrl: string;
  };
}

export const MASK = "••••••••";

export const defaultSettings: AppSettings = {
  branding: {
    siteName: "Bhatiary Shushu Konon School",
    shortName: "BSKS",
    tagline: "School Management System",
    logo: "",
    primaryColor: "#4f46e5",
    footerText: "",
    address: "",
    contactEmail: "",
    contactPhone: "",
  },
  smtp: {
    enabled: false,
    host: "",
    port: 587,
    secure: false,
    username: "",
    password: "",
    fromName: "",
    fromEmail: "",
  },
  payment: {
    provider: "none",
    sandbox: true,
    storeId: "",
    storeSecret: "",
    publicKey: "",
    secretKey: "",
  },
  localization: {
    defaultLanguage: "en",
    enabledLanguages: ["en", "bn"],
    baseCurrency: "BDT",
    currencies: [{ code: "BDT", name: "Bangladeshi Taka", symbol: "৳", rate: 1, decimals: 2 }],
    defaultDisplayCurrency: "BDT",
  },
  demo: {
    enabled: true,
    accounts: [
      { id: "super-user", label: "Super user", role: "user", userId: "S-0001", password: "123456" },
      { id: "user", label: "user", role: "user", userId: "A-0001", password: "123456" },
    ],
  },
};

export const SECRET_PATHS = [
  ["smtp", "password"],
  ["payment", "storeSecret"],
  ["payment", "secretKey"],
] as const;

export const DEFAULT_API_BASE_URL =
  "https://school-management-backend-codecanyon.vercel.app/api/v1";
