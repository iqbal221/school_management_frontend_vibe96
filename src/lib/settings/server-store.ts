import "server-only";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import {
  AppSettings,
  defaultSettings,
  DEFAULT_API_BASE_URL,
  MASK,
  PublicSettings,
  SECRET_PATHS,
} from "./defaults";

/**
 * File-backed settings store (data/settings.json).
 * Secret values are encrypted with AES-256-GCM before they touch the disk.
 * Key: SETTINGS_ENCRYPTION_KEY env var (32 bytes, hex or base64). If unset, a key is
 * generated once into data/.encryption-key (mode 0600).
 */

const DATA_DIR = process.env.SETTINGS_DATA_DIR || path.join(process.cwd(), "data");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const KEY_FILE = path.join(DATA_DIR, ".encryption-key");
const ENC_PREFIX = "enc:v1:";

let cachedKey: Buffer | null = null;

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function getKey(): Buffer {
  if (cachedKey) return cachedKey;

  const fromEnv = process.env.SETTINGS_ENCRYPTION_KEY;
  if (fromEnv) {
    const raw = /^[0-9a-f]{64}$/i.test(fromEnv)
      ? Buffer.from(fromEnv, "hex")
      : Buffer.from(fromEnv, "base64");
    if (raw.length !== 32) {
      throw new Error("SETTINGS_ENCRYPTION_KEY must decode to 32 bytes.");
    }
    cachedKey = raw;
    return raw;
  }

  ensureDir();
  if (!fs.existsSync(KEY_FILE)) {
    fs.writeFileSync(KEY_FILE, crypto.randomBytes(32).toString("hex"), { mode: 0o600 });
  }
  cachedKey = Buffer.from(fs.readFileSync(KEY_FILE, "utf8").trim(), "hex");
  return cachedKey;
}

export function encryptSecret(plain: string): string {
  if (!plain) return "";
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getKey(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return ENC_PREFIX + [iv, tag, enc].map((b) => b.toString("base64")).join(":");
}

export function decryptSecret(stored: string): string {
  if (!stored) return "";
  if (!stored.startsWith(ENC_PREFIX)) return stored; // legacy/plain value
  const [ivB64, tagB64, dataB64] = stored.slice(ENC_PREFIX.length).split(":");
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getKey(),
    Buffer.from(ivB64, "base64"),
  );
  decipher.setAuthTag(Buffer.from(tagB64, "base64"));
  return Buffer.concat([
    decipher.update(Buffer.from(dataB64, "base64")),
    decipher.final(),
  ]).toString("utf8");
}

/* ---------- deep helpers ---------- */

function deepMerge<T>(base: T, patch: unknown): T {
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
    return (patch === undefined ? base : (patch as T));
  }
  const out: any = Array.isArray(base) ? [...(base as any)] : { ...(base as any) };
  for (const key of Object.keys(patch as object)) {
    const pv = (patch as any)[key];
    const bv = out[key];
    out[key] =
      pv && typeof pv === "object" && !Array.isArray(pv) && bv && typeof bv === "object"
        ? deepMerge(bv, pv)
        : pv;
  }
  return out;
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

/* ---------- read / write ---------- */

/** Full settings with secrets decrypted. Server use only. */
export function readSettings(): AppSettings {
  let stored: any = {};
  if (fs.existsSync(SETTINGS_FILE)) {
    try {
      stored = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8"));
    } catch {
      stored = {};
    }
  }
  const merged: any = deepMerge(clone(defaultSettings), stored);

  for (const [section, field] of SECRET_PATHS) {
    merged[section][field] = decryptSecret(merged[section][field]);
  }
  merged.demo.accounts = (merged.demo.accounts as any[]).map((a) => ({
    ...a,
    password: decryptSecret(a.password),
  }));
  return merged as AppSettings;
}

function writeAll(settings: AppSettings) {
  ensureDir();
  const toStore: any = clone(settings);
  for (const [section, field] of SECRET_PATHS) {
    toStore[section][field] = encryptSecret(toStore[section][field]);
  }
  toStore.demo.accounts = toStore.demo.accounts.map((a: any) => ({
    ...a,
    password: encryptSecret(a.password),
  }));
  const tmp = SETTINGS_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(toStore, null, 2));
  fs.renameSync(tmp, SETTINGS_FILE);
}

/**
 * Apply a partial update. Secret fields that arrive as MASK (or empty) keep their stored value.
 * Demo account passwords follow the same rule, matched by account id.
 */
export function updateSettings(patch: Partial<AppSettings>): AppSettings {
  const current = readSettings();
  const next: any = deepMerge(clone(current), patch);

  for (const [section, field] of SECRET_PATHS) {
    const incoming = (patch as any)?.[section]?.[field];
    if (incoming === undefined || incoming === MASK || incoming === "") {
      next[section][field] = (current as any)[section][field];
    }
  }

  if (patch.demo?.accounts) {
    next.demo.accounts = patch.demo.accounts.map((acc) => {
      const existing = current.demo.accounts.find((c) => c.id === acc.id);
      const keepOld = !acc.password || acc.password === MASK;
      return { ...acc, password: keepOld && existing ? existing.password : acc.password };
    });
  }

  writeAll(next as AppSettings);
  return next as AppSettings;
}

/** Settings for users: secrets replaced by MASK so they never leave the server. */
export function maskedSettings(): AppSettings {
  const s: any = clone(readSettings());
  for (const [section, field] of SECRET_PATHS) {
    s[section][field] = s[section][field] ? MASK : "";
  }
  s.demo.accounts = s.demo.accounts.map((a: any) => ({ ...a, password: a.password ? MASK : "" }));
  return s as AppSettings;
}

/** Browser-safe subset. */
export function publicSettings(): PublicSettings {
  const s = readSettings();
  return {
    branding: {
      siteName: s.branding.siteName,
      shortName: s.branding.shortName,
      tagline: s.branding.tagline,
      logo: s.branding.logo,
      primaryColor: s.branding.primaryColor,
      footerText: s.branding.footerText,
      address: s.branding.address,
      contactEmail: s.branding.contactEmail,
      contactPhone: s.branding.contactPhone,
    },
    localization: s.localization,
    demo: {
      enabled: s.demo.enabled,
      accounts: s.demo.accounts.map(({ id, label, role }) => ({ id, label, role })),
    },
    integrations: { apiBaseUrl: getApiBaseUrl() },
  };
}

export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL || process.env.BASE_URL || DEFAULT_API_BASE_URL;
}
