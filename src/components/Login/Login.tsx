// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useState, type FormEvent } from "react";
// import {
//   ArrowRight,
//   ChevronDown,
//   Eye,
//   EyeOff,
//   IdCard,
//   Loader2,
//   LockKeyhole,
//   Printer,
//   ShieldCheck,
//   Sparkles,
//   UserCog,
//   Users,
// } from "lucide-react";
// import { toast } from "react-toastify";

// import school_image from "../../../public/login_image.jpg";
// import school_logo from "../../../public/school_logo.svg";
// import { storeUserInfo } from "@/service/auth.service";
// import { useUserLoginMutation } from "@/redux/api/authApi";
// import { useUsersQuery } from "@/redux/api/userApi";

// /* =========================================================
//    TYPES & CONSTANTS
// ========================================================= */

// type LoginRole = "super_admin" | "admin";

// type DemoAccount = {
//   role: LoginRole;
//   label: string;
//   description: string;
//   userId: string;
//   password: string;
//   icon: typeof ShieldCheck;
//   iconTone: string;
//   hoverBorder: string;
// };

// const DEMO_ACCOUNTS: DemoAccount[] = [
//   {
//     role: "super_admin",
//     label: "Admin",
//     description: "Full access to every module and setting",
//     userId: "A-0001",
//     password: "123456",
//     icon: ShieldCheck,
//     iconTone:
//       "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-indigo-500/30",
//     hoverBorder: "hover:border-indigo-300 hover:shadow-indigo-500/15",
//   },
//   {
//     role: "admin",
//     label: "User",
//     description: "Standard view with limited permissions",
//     userId: "U-0001",
//     password: "123456",
//     icon: UserCog,
//     iconTone:
//       "bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-sky-500/30",
//     hoverBorder: "hover:border-sky-300 hover:shadow-sky-500/15",
//   },
// ];

// const ROLE_OPTIONS: { value: LoginRole; label: string }[] = DEMO_ACCOUNTS.map(
//   ({ role, label }) => ({ value: role, label }),
// );

// const FEATURES = [
//   {
//     icon: ShieldCheck,
//     title: "Role-based access",
//     text: "Each role sees only the tools it needs.",
//   },
//   {
//     icon: Users,
//     title: "Students and staff",
//     text: "Records for students, teachers and officials in one place.",
//   },
//   {
//     icon: Printer,
//     title: "Printable reports",
//     text: "Attendance, results and accounts ready to print.",
//   },
// ];

// /* Shared design tokens keep every field identical in height, radius and focus style */
// const LABEL = "mb-1.5 block text-sm font-medium text-slate-700";
// const FIELD =
//   "h-11 w-full rounded-xl border border-slate-200 bg-white/90 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";
// const FIELD_ICON =
//   "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

// /* =========================================================
//    PAGE
// ========================================================= */

// const LoginPage = () => {
//   const router = useRouter();
//   const [userLogin, { isLoading }] = useUserLoginMutation();
//   const { isLoading: isUsersLoading } = useUsersQuery({ limit: 100, page: 1 });

//   const [role, setRole] = useState<LoginRole>("admin");
//   const [userId, setUserId] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [activeDemo, setActiveDemo] = useState<LoginRole | null>(null);

//   const busy = isLoading || isUsersLoading;

//   const signIn = async (credentials: {
//     userId: string;
//     password: string;
//     role: LoginRole;
//   }) => {
//     try {
//       const res = await userLogin(credentials).unwrap();

//       if (!res?.accessToken) {
//         toast.error("Login failed. Please try again.");
//         return;
//       }

//       storeUserInfo({ accessToken: res.accessToken });
//       toast.success("Signed in successfully.");
//       router.replace("/dashboard");
//     } catch (err: any) {
//       toast.error(
//         err?.data?.message || "Invalid credentials or unauthorized account.",
//       );
//     } finally {
//       setActiveDemo(null);
//     }
//   };

//   const handleDemoLogin = async (account: DemoAccount) => {
//     if (isLoading) return;

//     setActiveDemo(account.role);
//     setRole(account.role);
//     setUserId(account.userId);
//     setPassword(account.password);
//     setShowPassword(false);

//     await signIn({
//       userId: account.userId,
//       password: account.password,
//       role: account.role,
//     });
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const trimmedId = userId.trim();
//     if (!trimmedId || !password) {
//       toast.error("Please enter your user ID and password.");
//       return;
//     }

//     await signIn({ userId: trimmedId, password, role });
//   };

//   return (
//     <main className="grid bg-white font-sans lg:h-full lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:overflow-hidden">
//       {/* ================= BRAND PANEL ================= */}
//       <aside className="relative flex overflow-hidden bg-slate-950">
//         <Image
//           src={school_image}
//           alt=""
//           fill
//           priority
//           sizes="(min-width: 1024px) 55vw, 100vw"
//           className="object-cover opacity-25"
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/90 via-slate-950/90 to-slate-950" />
//         <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
//         <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />

//         <div className="relative z-10 flex h-full w-full flex-col sm:gap-20 gap-6 px-6 py-2 sm:px-10 sm:py-6 xl:px-14 xl:py-8">
//           {/* Identity */}
//           <div className="flex items-center gap-3">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-lg shadow-black/20">
//               <Image
//                 src={school_logo}
//                 alt=""
//                 width={36}
//                 height={36}
//                 className="h-full w-full object-contain"
//               />
//             </div>
//             <div>
//               <p className="text-sm font-semibold tracking-tight text-white">
//                 Bhatiary Shushu Konon School
//               </p>
//               <p className="text-xs text-slate-400">School Management System</p>
//             </div>
//           </div>

//           {/* Headline */}
//           <div className="max-w-lg">
//             <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
//               School useristration, organised.
//             </h2>
//           </div>

//           {/* Features (desktop only, keeps the mobile header short) */}
//           <ul className="hidden gap-3 lg:grid">
//             {FEATURES.map(({ icon: Icon, title, text }) => (
//               <li
//                 key={title}
//                 className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
//               >
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-300 ring-1 ring-inset ring-indigo-400/20">
//                   <Icon size={18} />
//                 </span>
//                 <div>
//                   <p className="text-sm font-medium text-white">{title}</p>
//                   <p className="mt-1 text-sm leading-relaxed text-slate-400">
//                     {text}
//                   </p>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </aside>

//       {/* ================= SIGN-IN FORM ================= */}
//       <section className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-indigo-50/60 to-sky-50 px-5 py-10 sm:px-10 lg:h-full lg:py-6">
//         {/* Decorative glow */}
//         <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-400/30 to-violet-400/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gradient-to-tr from-sky-400/20 to-cyan-300/10 blur-3xl" />

//         <div className="relative w-full max-w-md">
//           {/* Glass card */}
//           <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8">
//             <header>
            
//               <h1 className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
//                 Sign In
//               </h1>
//             </header>

//             {/* DEMO ACCOUNTS */}
//             <div className="mt-6">
//               <div className="mb-3 flex items-center justify-between">
//                 <span className="text-sm font-semibold text-slate-800">
//                   Try a demo account
//                 </span>
//                 <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
//                   <span className="relative flex h-1.5 w-1.5">
//                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
//                     <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
//                   </span>
//                   One-click access
//                 </span>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 {DEMO_ACCOUNTS.map((account) => {
//                   const Icon = account.icon;
//                   const isThisLoading = activeDemo === account.role;
//                   return (
//                     <button
//                       key={account.role}
//                       type="button"
//                       onClick={() => handleDemoLogin(account)}
//                       disabled={busy}
//                       className={`group flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${account.hoverBorder}`}
//                     >
//                       <div className="flex w-full items-center justify-between">
//                         <span
//                           className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-lg transition group-hover:scale-105 ${account.iconTone}`}
//                         >
//                           <Icon size={18} />
//                         </span>
//                         {isThisLoading ? (
//                           <Loader2
//                             size={16}
//                             className="animate-spin text-indigo-600"
//                           />
//                         ) : (
//                           <ArrowRight
//                             size={16}
//                             className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-600"
//                           />
//                         )}
//                       </div>
//                       <div>
//                         <p className="text-sm font-semibold text-slate-900">
//                           {account.label}
//                         </p>
//                         <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
//                           {account.description}
//                         </p>
//                       </div>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* DIVIDER */}
//             <div className="my-6 flex items-center gap-4">
//               <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
//               <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
//                 or sign in manually
//               </span>
//               <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
//             </div>

//             {/* CREDENTIALS */}
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label htmlFor="role" className={LABEL}>
//                   Role
//                 </label>
//                 <div className="relative">
//                   <select
//                     id="role"
//                     name="role"
//                     value={role}
//                     onChange={(e) => setRole(e.target.value as LoginRole)}
//                     disabled={busy}
//                     className={`${FIELD} appearance-none px-4 pr-10`}
//                   >
//                     {ROLE_OPTIONS.map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.label}
//                       </option>
//                     ))}
//                   </select>
//                   <ChevronDown
//                     size={16}
//                     className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="userId" className={LABEL}>
//                   User ID
//                 </label>
//                 <div className="relative">
//                   <IdCard size={16} className={FIELD_ICON} />
//                   <input
//                     id="userId"
//                     name="userId"
//                     type="text"
//                     autoComplete="username"
//                     placeholder={
//                       isUsersLoading ? "Loading…" : "Enter your user ID"
//                     }
//                     value={userId}
//                     onChange={(e) => setUserId(e.target.value)}
//                     disabled={busy}
//                     required
//                     className={`${FIELD} pl-11 pr-4`}
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="password" className={LABEL}>
//                   Password
//                 </label>
//                 <div className="relative">
//                   <LockKeyhole size={16} className={FIELD_ICON} />
//                   <input
//                     id="password"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     autoComplete="current-password"
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     disabled={busy}
//                     required
//                     className={`${FIELD} pl-11 pr-12`}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((prev) => !prev)}
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30"
//                   >
//                     {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//                   </button>
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={busy || !userId}
//                 className="group mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-[length:200%_100%] px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:bg-right hover:shadow-xl hover:shadow-indigo-600/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
//               >
//                 {isLoading && !activeDemo ? (
//                   <>
//                     <Loader2 size={16} className="animate-spin" />
//                     Signing in…
//                   </>
//                 ) : isUsersLoading ? (
//                   <>
//                     <Loader2 size={16} className="animate-spin" />
//                     Loading…
//                   </>
//                 ) : (
//                   <>
//                     Sign in
//                     <ArrowRight
//                       size={16}
//                       className="transition group-hover:translate-x-1"
//                     />
//                   </>
//                 )}
//               </button>
//             </form>
//           </div>

//           <p className="mt-5 text-center text-xs text-slate-400">
//             © {new Date().getFullYear()} Bhatiary Shushu Konon School. All rights
//             reserved.
//           </p>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default LoginPage;


"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ChevronDown,
  Eye,
  EyeOff,
  IdCard,
  Loader2,
  LockKeyhole,
  Printer,
  ShieldCheck,
  UserCog,
  Users,
} from "lucide-react";
import { toast } from "react-toastify";

import school_image from "../../../public/login_image.jpg";
import school_logo from "../../../public/school_logo.svg";
import { storeUserInfo } from "@/service/auth.service";
import { useUserLoginMutation } from "@/redux/api/authApi";
import { useUsersQuery } from "@/redux/api/userApi";
import { useLocale } from "../common/locale-provider";

/* =========================================================
   TYPES & CONSTANTS
========================================================= */

type LoginRole = "super_admin" | "admin";

type DemoAccount = {
  role: LoginRole;
  userId: string;
  password: string;
  icon: typeof ShieldCheck;
  iconTone: string;
  hoverBorder: string;
};

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: "super_admin",
    userId: "A-0001",
    password: "123456",
    icon: ShieldCheck,
    iconTone:
      "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-indigo-500/30",
    hoverBorder: "hover:border-indigo-300 hover:shadow-indigo-500/15",
  },
  {
    role: "admin",
    userId: "U-0001",
    password: "123456",
    icon: UserCog,
    iconTone:
      "bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-sky-500/30",
    hoverBorder: "hover:border-sky-300 hover:shadow-sky-500/15",
  },
];

const ROLE_OPTIONS: { value: LoginRole; labelKey: string }[] = [
  { value: "super_admin", labelKey: "loginPage.roleAdmin" },
  { value: "admin", labelKey: "loginPage.roleUser" },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    titleKey: "loginPage.featureRoleTitle",
    textKey: "loginPage.featureRoleText",
  },
  {
    icon: Users,
    titleKey: "loginPage.featureStaffTitle",
    textKey: "loginPage.featureStaffText",
  },
  {
    icon: Printer,
    titleKey: "loginPage.featurePrintTitle",
    textKey: "loginPage.featurePrintText",
  },
];

/* Shared design tokens */

const LABEL = "mb-1.5 block text-sm font-medium text-slate-700";

const FIELD =
  "h-11 w-full rounded-xl border border-slate-200 bg-white/90 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const FIELD_ICON =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

/* =========================================================
   PAGE
========================================================= */

const LoginPage = () => {
  const router = useRouter();
  const { t } = useLocale();

  const [userLogin, { isLoading }] = useUserLoginMutation();

  const { isLoading: isUsersLoading } = useUsersQuery({
    limit: 100,
    page: 1,
  });

  const [role, setRole] = useState<LoginRole>("admin");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [activeDemo, setActiveDemo] = useState<LoginRole | null>(null);

  const busy = isLoading || isUsersLoading;

  /* =========================================================
     LOGIN
  ========================================================= */

  const signIn = async (credentials: {
    userId: string;
    password: string;
    role: LoginRole;
  }) => {
    try {
      const res = await userLogin(credentials).unwrap();

      if (!res?.accessToken) {
        toast.error(t("loginPage.failed"));
        return;
      }

      storeUserInfo({ accessToken: res.accessToken });

      toast.success(t("loginPage.success"));

      router.replace("/dashboard");
    } catch (err: any) {
      toast.error(
        err?.data?.message || t("loginPage.invalid"),
      );
    } finally {
      setActiveDemo(null);
    }
  };

  /* =========================================================
     DEMO LOGIN
  ========================================================= */

  const handleDemoLogin = async (account: DemoAccount) => {
    if (busy) return;

    setActiveDemo(account.role);
    setRole(account.role);
    setUserId(account.userId);
    setPassword(account.password);
    setShowPassword(false);

    await signIn({
      userId: account.userId,
      password: account.password,
      role: account.role,
    });
  };

  /* =========================================================
     FORM SUBMISSION
  ========================================================= */

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedId = userId.trim();

    if (!trimmedId || !password) {
      toast.error(t("loginPage.missingCredentials"));
      return;
    }

    await signIn({
      userId: trimmedId,
      password,
      role,
    });
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <main className="grid bg-white font-sans lg:h-full lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:overflow-hidden">
      {/* ================= BRAND PANEL ================= */}

      <aside className="relative flex overflow-hidden bg-slate-950">
        <Image
          src={school_image}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/90 via-slate-950/90 to-slate-950" />

        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />

        <div className="relative z-10 flex h-full w-full flex-col gap-6 px-6 py-2 sm:gap-20 sm:px-10 sm:py-6 xl:px-14 xl:py-8">
          {/* Identity */}

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-lg shadow-black/20">
              <Image
                src={school_logo}
                alt=""
                width={36}
                height={36}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <p className="text-sm font-semibold tracking-tight text-white">
                Bhatiary Shushu Konon School
              </p>

              <p className="text-xs text-slate-400">
                School Management System
              </p>
            </div>
          </div>

          {/* Headline */}

          <div className="max-w-lg">
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl">
              {t("loginPage.headline")}
            </h2>
          </div>

          {/* Features */}

          <ul className="hidden gap-3 lg:grid">
            {FEATURES.map(({ icon: Icon, titleKey, textKey }) => (
              <li
                key={titleKey}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-300 ring-1 ring-inset ring-indigo-400/20">
                  <Icon size={18} />
                </span>

                <div>
                  <p className="text-sm font-medium text-white">
                    {t(titleKey)}
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {t(textKey)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ================= SIGN-IN FORM ================= */}

      <section className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-indigo-50/60 to-sky-50 px-5 py-10 sm:px-10 lg:h-full lg:py-6">
        {/* Decorative glow */}

        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-400/30 to-violet-400/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gradient-to-tr from-sky-400/20 to-cyan-300/10 blur-3xl" />

        <div className="relative w-full max-w-md">
          {/* Glass card */}

          <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8">
            <header>
              <h1 className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                {t("loginPage.signIn")}
              </h1>
            </header>

            {/* DEMO ACCOUNTS */}

            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">
                  {t("loginPage.demoTitle")}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>

                  {t("loginPage.oneClick")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {DEMO_ACCOUNTS.map((account) => {
                  const Icon = account.icon;
                  const isThisLoading = activeDemo === account.role;

                  const labelKey =
                    account.role === "super_admin"
                      ? "loginPage.roleAdmin"
                      : "loginPage.roleUser";

                  const descriptionKey =
                    account.role === "super_admin"
                      ? "loginPage.roleAdminDesc"
                      : "loginPage.roleUserDesc";

                  return (
                    <button
                      key={account.role}
                      type="button"
                      onClick={() => handleDemoLogin(account)}
                      disabled={busy}
                      className={`group flex flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${account.hoverBorder}`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-lg transition group-hover:scale-105 ${account.iconTone}`}
                        >
                          <Icon size={18} />
                        </span>

                        {isThisLoading ? (
                          <Loader2
                            size={16}
                            className="animate-spin text-indigo-600"
                          />
                        ) : (
                          <ArrowRight
                            size={16}
                            className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-600"
                          />
                        )}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {t(labelKey)}
                        </p>

                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                          {t(descriptionKey)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DIVIDER */}

            <div className="my-6 flex items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />

              <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                {t("loginPage.orManual")}
              </span>

              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
            </div>

            {/* CREDENTIALS */}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role */}

              <div>
                <label htmlFor="role" className={LABEL}>
                  {t("loginPage.roleLabel")}
                </label>

                <div className="relative">
                  <select
                    id="role"
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as LoginRole)}
                    disabled={busy}
                    className={`${FIELD} appearance-none px-4 pr-10`}
                  >
                    {ROLE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {t(option.labelKey)}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>

              {/* User ID */}

              <div>
                <label htmlFor="userId" className={LABEL}>
                  User ID
                </label>

                <div className="relative">
                  <IdCard size={16} className={FIELD_ICON} />

                  <input
                    id="userId"
                    name="userId"
                    type="text"
                    autoComplete="username"
                    placeholder={
                      isUsersLoading
                        ? "Loading…"
                        : t("loginPage.userIdPlaceholder")
                    }
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    disabled={busy}
                    required
                    className={`${FIELD} pl-11 pr-4`}
                  />
                </div>
              </div>

              {/* Password */}

              <div>
                <label htmlFor="password" className={LABEL}>
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole size={16} className={FIELD_ICON} />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder={t("loginPage.passwordPlaceholder")}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={busy}
                    required
                    className={`${FIELD} pl-11 pr-12`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? t("loginPage.hidePassword")
                        : t("loginPage.showPassword")
                    }
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={busy || !userId.trim() || !password}
                className="group mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-[length:200%_100%] px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:bg-right hover:shadow-xl hover:shadow-indigo-600/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
              >
                {isLoading && !activeDemo ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    {t("loginPage.signingIn")}
                  </>
                ) : isUsersLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    {t("loginPage.loading")}
                  </>
                ) : (
                  <>
                    {t("loginPage.signIn")}

                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Copyright */}

          <p className="mt-5 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Bhatiary Shushu Konon School.{" "}
            {t("loginPage.allRightsReserved")}
          </p>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
