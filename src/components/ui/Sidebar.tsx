"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, UserIcon } from "lucide-react";
import { getUserInfo } from "@/service/auth.service";

import school_logo from "../../../public/school_logo.svg";
import { useLocale } from "../common/locale-provider";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const UserInfo: any = getUserInfo();
  const pathname = usePathname();
  const { t, language, languages, setLanguage } = useLocale();
  const languageDisabled = languages.length < 2;

  // Moves to the previous or next language, wrapping at both ends.
  const stepLanguage = (step: 1 | -1) => {
    if (languages.length === 0) return;
    const idx = languages.findIndex((l) => l.code === language);
    const next =
      idx === -1
        ? step === 1
          ? 0
          : languages.length - 1
        : (idx + step + languages.length) % languages.length;
    setLanguage(languages[next].code);
  };

  // Close sidebar after navigation.
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  const isActiveRoute = (routes: string[]) =>
    routes.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

  /* =========================
     Icons
  ========================= */

  const ArrowIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-90"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
  );

  const SubArrow = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="h-3 w-3 shrink-0"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
    </svg>
  );

  const DashboardIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 6.75A3 3 0 0 1 6.75 3.75h10.5a3 3 0 0 1 3 3v10.5a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3V6.75Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 8h2v2H8V8Zm6 0h2v2h-2V8ZM8 14h2v2H8v-2Zm6 0h2v2h-2v-2Z"
      />
    </svg>
  );

  const InstituteIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 10.5 12 4l9 6.5M5.25 10.5v8.25h13.5V10.5M9 18.75v-5.25h6v5.25"
      />
    </svg>
  );

  const StudentIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"
      />
    </svg>
  );

  const AttendanceIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 5.25h6M9 8.25h6M7.5 3.75h9A1.5 1.5 0 0 1 18 5.25v13.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 18.75V5.25a1.5 1.5 0 0 1 1.5-1.5Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 14 1.5 1.5L15 11" />
    </svg>
  );

  const FeesIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v12m-3-2.25.75.5c1.25.84 3.25.84 4.5 0s1.25-2.16 0-3c-.63-.42-1.37-.63-2.25-.63-.88 0-1.62-.21-2.25-.63-1.25-.84-1.25-2.16 0-3s3.25-.84 4.5 0l.75.5"
      />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );

  const ResultIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 4.5h10A2.5 2.5 0 0 1 19.5 7v13h-15V7A2.5 2.5 0 0 1 7 4.5Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6M9 12h6M9 15h4" />
    </svg>
  );

  const AccountsIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7.5h8M8 12h8M8 16.5h5" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );

  const ProfileIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.7}
      stroke="currentColor"
      className="h-5 w-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"
      />
    </svg>
  );

  /* =========================
     Common Styles
  ========================= */

  const menuItem =
    "group flex min-w-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-white/10 hover:text-white hover:translate-x-0.5";

  const summaryItem =
    "group flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-slate-200 transition-all duration-200 hover:bg-white/10 hover:text-white";

  const subItem =
    "group flex min-w-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 transition-all duration-200 hover:bg-white/5 hover:text-violet-300 hover:translate-x-1";

  const iconBox =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-slate-300 transition group-hover:bg-violet-500/15 group-hover:text-violet-300";

  return (
    <aside
      aria-label={t("nav.mainNavigation")}
      className={`
        fixed inset-y-0 left-0 z-50
        flex h-dvh w-[min(85vw,18rem)] shrink-0
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}

        md:relative md:inset-auto md:z-30
        md:h-dvh md:w-72 md:translate-x-0
        md:transform-none md:transition-none
      `}
    >
      <div className="flex h-full min-h-0 w-full flex-col overflow-hidden border-r border-white/10 bg-gradient-to-b from-[#111827] via-[#172033] to-[#0b1120] shadow-2xl">
        {/* Logo / Brand */}
        <div className="relative shrink-0 border-b border-white/10 px-4 py-5 sm:px-5">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-indigo-500/10 to-transparent" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 p-1.5 shadow-lg backdrop-blur sm:h-14 sm:w-14">
              <Image
                src={school_logo}
                width={200}
                height={200}
                className="h-auto w-full rounded-xl object-contain"
                alt="Bhatiary Adorsho Biddapith"
                priority
              />
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="text-xs font-bold uppercase tracking-wide text-white sm:text-sm">
                Bhatiary Shushu konon School
              </h1>

              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-[10px] font-medium text-slate-400">
                  {t("nav.schoolManagement")}
                </span>
              </div>
            </div>

            {/* Mobile close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t("nav.closeSidebar")}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white md:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
          <nav className="space-y-1.5">
            {/* Dashboard */}
            <Link
              href="/dashboard"
              onClick={onClose}
              aria-current={pathname === "/dashboard" ? "page" : undefined}
              className={`${menuItem} ${
                pathname === "/dashboard"
                  ? "bg-gradient-to-r from-violet-600/20 to-indigo-600/10 text-white ring-1 ring-violet-400/10"
                  : ""
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                <DashboardIcon />
              </span>
              <span>{t("nav.dashboard")}</span>
              {pathname === "/dashboard" && (
                <span className="ml-auto h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
              )}
            </Link>

            {/* Institute */}
            <details className="group" open={isActiveRoute(["/instituteInfo"])}>
              <summary className={summaryItem}>
                <div className="flex items-center gap-3">
                  <span className={iconBox}>
                    <InstituteIcon />
                  </span>
                  <span>{t("nav.institute")}</span>
                </div>
                <ArrowIcon />
              </summary>

              <ul className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-7">
                <li>
                  <Link href="/instituteInfo/studentInfo" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.instituteStudents")}
                  </Link>
                </li>
                <li>
                  <Link href="/instituteInfo/teacherInfo" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.instituteTeachers")}
                  </Link>
                </li>
                <li>
                  <Link href="/instituteInfo/officialInfo" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.instituteOfficials")}
                  </Link>
                </li>
              </ul>
            </details>

            {/* Student */}
            <details className="group" open={isActiveRoute(["/student"])}>
              <summary className={summaryItem}>
                <div className="flex items-center gap-3">
                  <span className={iconBox}>
                    <StudentIcon />
                  </span>
                  <span>{t("nav.student")}</span>
                </div>
                <ArrowIcon />
              </summary>

              <ul className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-7">
                <li>
                  <Link href="/student/addNewStudent" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.addStudent")}
                  </Link>
                </li>
                <li>
                  <Link href="/student/studentInformation" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.studentQuery")}
                  </Link>
                </li>
                <li>
                  <Link href="/student/studentList" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.studentList")}
                  </Link>
                </li>
                <li>
                  <Link href="/student/studentIdCard" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.studentIdCard")}
                  </Link>
                </li>
              </ul>
            </details>

            {/* Attendance */}
            <details className="group" open={isActiveRoute(["/attendance"])}>
              <summary className={summaryItem}>
                <div className="flex items-center gap-3">
                  <span className={iconBox}>
                    <AttendanceIcon />
                  </span>
                  <span>{t("nav.attendance")}</span>
                </div>
                <ArrowIcon />
              </summary>

              <ul className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-7">
                <li>
                  <Link href="/attendance/attendanceDashboard" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.attendanceDashboard")}
                  </Link>
                </li>
                <li>
                  <Link href="/attendance/studentAttendance" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.attendanceStudent")}
                  </Link>
                </li>
                <li>
                  <Link href="/attendance/teacherAttendance" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.attendanceTeacher")}
                  </Link>
                </li>
                <li>
                  <Link href="/attendance/officialAttendance" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.attendanceOfficial")}
                  </Link>
                </li>
                <li>
                  <Link href="/attendance/studentAttendanceReport" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.studentReport")}
                  </Link>
                </li>
                <li>
                  <Link href="/attendance/teacherAttendanceReport" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.teacherReport")}
                  </Link>
                </li>
                <li>
                  <Link href="/attendance/officialAttendanceReport" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.officialReport")}
                  </Link>
                </li>
              </ul>
            </details>

            {/* Fees */}
            <details className="group" open={isActiveRoute(["/feesManagement"])}>
              <summary className={summaryItem}>
                <div className="flex items-center gap-3">
                  <span className={iconBox}>
                    <FeesIcon />
                  </span>
                  <span>{t("nav.fees")}</span>
                </div>
                <ArrowIcon />
              </summary>

              <ul className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-7">
                <li>
                  <Link href="/feesManagement/entryFees" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.entryFees")}
                  </Link>
                </li>
                <li>
                  <Link href="/feesManagement/paymentHistory" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.paymentHistory")}
                  </Link>
                </li>
              </ul>
            </details>

            {/* Results */}
            <details className="group" open={isActiveRoute(["/resultManagement"])}>
              <summary className={summaryItem}>
                <div className="flex items-center gap-3">
                  <span className={iconBox}>
                    <ResultIcon />
                  </span>
                  <span>{t("nav.results")}</span>
                </div>
                <ArrowIcon />
              </summary>

              <ul className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-7">
                <li>
                  <Link href="/resultManagement/resultUpload" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.uploadResult")}
                  </Link>
                </li>
                <li>
                  <Link href="/resultManagement/studentMarksheet" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.marksheet")}
                  </Link>
                </li>
              </ul>
            </details>

            {/* Accounts */}
            <details className="group" open={isActiveRoute(["/accounts"])}>
              <summary className={summaryItem}>
                <div className="flex items-center gap-3">
                  <span className={iconBox}>
                    <AccountsIcon />
                  </span>
                  <span>{t("nav.accounts")}</span>
                </div>
                <ArrowIcon />
              </summary>

              <ul className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-7">
                <li>
                  <Link href="/accounts/entryAllExpense" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.entryExpense")}
                  </Link>
                </li>
                <li>
                  <Link href="/accounts/detailsAllExpense" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.detailsExpense")}
                  </Link>
                </li>
                <li>
                  <Link href="/accounts/entryAllRevenue" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.entryRevenue")}
                  </Link>
                </li>
                <li>
                  <Link href="/accounts/detailsAllRevenue" onClick={onClose} className={subItem}>
                    <SubArrow /> {t("nav.detailsRevenue")}
                  </Link>
                </li>

                {UserInfo?.userRole === "super_admin" && (
                  <li>
                    <Link href="/accounts/accountsSummary" onClick={onClose} className={subItem}>
                      <SubArrow /> {t("nav.accountsSummary")}
                    </Link>
                  </li>
                )}
              </ul>
            </details>

            {/* Admin */}
            {UserInfo?.userRole === "super_admin" && (
              <details className="group" open={isActiveRoute(["/admin"])}>
                <summary className={summaryItem}>
                  <div className="flex items-center gap-3">
                    <span className={iconBox}>
                      <UserIcon className="h-5 w-5" />
                    </span>
                    <span>{t("nav.admin")}</span>
                  </div>
                  <ArrowIcon />
                </summary>

                <ul className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-7">
                  <li>
                    <Link href="/admin/addNewAdmin" onClick={onClose} className={subItem}>
                      <SubArrow /> {t("nav.addAdmin")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/admin/adminInformation" onClick={onClose} className={subItem}>
                      <SubArrow /> {t("nav.adminDetails")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/admin/settings" onClick={onClose} className={subItem}>
                      <SubArrow /> {t("nav.adminSettings")}
                    </Link>
                  </li>
                </ul>
              </details>
            )}

            {/* Profile */}
            {(UserInfo?.userRole === "super_admin" ||
              UserInfo?.userRole === "admin") && (
              <div className="mt-3 border-t border-white/10 pt-3">
                <Link
                  href={
                    UserInfo?.userRole === "super_admin"
                      ? "/profile/superAdmin"
                      : "/profile/admin"
                  }
                  onClick={onClose}
                  className={menuItem}
                >
                  <span className={iconBox}>
                    <ProfileIcon />
                  </span>
                  <span>{t("nav.profile")}</span>
                </Link>
              </div>
            )}
          </nav>
        </div>

        {/* Language switcher */}
        {languages.length > 0 && (
          <div className="shrink-0 border-t border-white/10 px-3 pt-3">
            <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
              <span className="text-xs font-medium text-slate-400">
                {t("common.language")}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepLanguage(-1)}
                  disabled={languageDisabled}
                  aria-label={t("common.previousLanguage")}
                  className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-10 text-center text-xs font-semibold tabular-nums text-white">
                  {language.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => stepLanguage(1)}
                  disabled={languageDisabled}
                  aria-label={t("common.nextLanguage")}
                  className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom User Indicator */}
        <div className="shrink-0 border-t border-white/10 p-3">
          <div className="flex min-w-0 items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white shadow-lg">
              {(UserInfo?.userRole || "U").charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold capitalize text-white">
                {UserInfo?.userRole
                  ? String(UserInfo.userRole).replace(/_/g, " ")
                  : "User"}
              </p>

              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
                <span className="text-[10px] text-slate-400">
                  {t("nav.activeAccount")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom scrollbar */}
      <style jsx global>{`
        .sidebar-scroll::-webkit-scrollbar {
          width: 5px;
        }

        .sidebar-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .sidebar-scroll::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.3);
          border-radius: 999px;
        }

        .sidebar-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 92, 246, 0.55);
        }

        .sidebar-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(139, 92, 246, 0.3) transparent;
        }

        details > summary {
          list-style: none;
        }

        details > summary::-webkit-details-marker {
          display: none;
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;