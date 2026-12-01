"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  IdCard,
  Loader2,
  LockKeyhole,
  Printer,
  ShieldCheck,
  Users,
} from "lucide-react";
import { toast } from "react-toastify";

import school_image from "../../../public/login_image.jpg";
import school_logo from "../../../public/school_logo.svg";
import { storeUserInfo } from "@/service/auth.service";
import { useUserLoginMutation } from "@/redux/api/authApi";
import { useUsersQuery } from "@/redux/api/userApi";

/* =========================================================
   TYPES & CONSTANTS
========================================================= */

type LoginRole = "super_admin" | "admin";

const DEMO_CREDENTIALS: Record<LoginRole, { userId: string; password: string }> = {
  super_admin: { userId: "S-0001", password: "123456" },
  admin: { userId: "A-0001", password: "123456" },
};

const ROLE_OPTIONS: { value: LoginRole; label: string }[] = [
  { value: "super_admin", label: "Super Admin" },
  { value: "admin", label: "Admin" },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Role-based access",
    text: "Each role sees only the tools it needs.",
  },
  {
    icon: Users,
    title: "Students and staff",
    text: "Records for students, teachers and officials in one place.",
  },
  {
    icon: Printer,
    title: "Printable reports",
    text: "Attendance, results and accounts ready to print.",
  },
];

const inputClass =
  "block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 disabled:bg-slate-100 disabled:text-slate-500";

/* =========================================================
   PAGE
========================================================= */

const LoginPage = () => {
  const router = useRouter();
  const [userLogin, { isLoading }] = useUserLoginMutation();
  const { isLoading: isUsersLoading } = useUsersQuery({ limit: 100, page: 1 });

  const [role, setRole] = useState<LoginRole>("super_admin");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const busy = isLoading || isUsersLoading;

  const signIn = async (credentials: {
    userId: string;
    password: string;
    role: LoginRole;
  }) => {
    try {
      const res = await userLogin(credentials).unwrap();

      if (!res?.accessToken) {
        toast.error("Login failed. Please try again.");
        return;
      }

      storeUserInfo({ accessToken: res.accessToken });
      toast.success("Signed in successfully.");
      router.replace("/dashboard");
    } catch (err: any) {
      toast.error(
        err?.data?.message || "Invalid credentials or unauthorized account.",
      );
    }
  };

  // Selecting a role fills the demo account and signs in.
  const handleRoleChange = async (selected: LoginRole) => {
    if (isLoading) return;

    const credentials = DEMO_CREDENTIALS[selected];

    setRole(selected);
    setUserId(credentials.userId);
    setPassword(credentials.password);
    setShowPassword(false);

    await signIn({ ...credentials, role: selected });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedId = userId.trim();
    if (!trimmedId || !password) {
      toast.error("Please enter your user ID and password.");
      return;
    }

    await signIn({ userId: trimmedId, password, role });
  };

  return (
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-2">
      {/* BRAND PANEL */}
      <aside className="relative hidden overflow-hidden bg-slate-900 lg:flex lg:flex-col">
        <Image
          src={school_image}
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-900/40" />

        <div className="relative z-10 flex h-full flex-col p-12 xl:p-16">
          {/* School identity */}
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-lg">
              <Image
                src={school_logo}
                alt=""
                width={40}
                height={40}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Bhatiary Shushu Konon School
              </p>
              <p className="text-xs text-slate-400">School Management System</p>
            </div>
          </div>

          {/* Headline */}
          <div className="my-auto max-w-lg">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white xl:text-5xl">
              School administration, organised.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Manage students, staff, attendance, fees and results from one
              secure system.
            </p>
          </div>

          {/* Features */}
          <ul className="grid gap-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-sm font-medium text-white">{title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-400">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* SIGN-IN FORM */}
      <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-sm">
          {/* Mobile brand (the side panel is hidden below lg) */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 ring-1 ring-slate-200">
              <Image
                src={school_logo}
                alt=""
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </div>
            <span className="text-sm font-semibold text-slate-900">
              Bhatiary Shushu Konon School
            </span>
          </div>

          <header>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Sign in
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Choose a role or enter your credentials.
            </p>
          </header>

          {/* ROLE */}
          <div className="mt-8">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              Role
            </span>
            <div
              role="radiogroup"
              aria-label="Role"
              className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
            >
              {ROLE_OPTIONS.map((item) => {
                const active = role === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleRoleChange(item.value)}
                    disabled={busy}
                    className={`rounded-md py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${
                      active
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {isLoading && active ? "Signing in…" : item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CREDENTIALS */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="userId"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                User ID
              </label>
              <div className="relative">
                <IdCard
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="userId"
                  name="userId"
                  type="text"
                  autoComplete="username"
                  placeholder={isUsersLoading ? "Loading…" : "Enter your user ID"}
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  disabled={busy}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative">
                <LockKeyhole
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={busy}
                  required
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={busy || !userId}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing in…
                </>
              ) : isUsersLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Loading…
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Bhatiary Shushu Konon School
          </p>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;