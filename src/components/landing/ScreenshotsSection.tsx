 "use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Search,
  Users,
  Wallet,
} from "lucide-react";

type ScreenId = "dashboard" | "students" | "attendance" | "payments" | "results";

type Screen = {
  id: ScreenId;
  label: string;
  title: string;
  description: string;
};

const screens: Screen[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    title: "The whole school at a glance",
    description:
      "The real dashboard brings student, teacher and official totals together with attendance, results, fees and quick actions.",
  },
  {
    id: "students",
    label: "Student information",
    title: "Student records, clearly organized",
    description:
      "Review enrollment by class and gender, with total student summaries and a class-wise breakdown.",
  },
  {
    id: "attendance",
    label: "Student attendance",
    title: "Simple daily attendance",
    description:
      "Choose a date and class, review the student list, and record Present or Absent attendance manually.",
  },
  {
    id: "payments",
    label: "Payment history",
    title: "Keep fee records easy to find",
    description:
      "Filter payment history by student, class, roll and fee category, then review payment details and receipts.",
  },
  {
    id: "results",
    label: "Result management",
    title: "A clear path to student results",
    description:
      "The result management area provides dedicated entry points for uploading student results and viewing marksheets.",
  },
];

const previewRows = [
  { name: "Ayesha Rahman", className: "Six", roll: "01", status: "Present" },
  { name: "Nafis Ahmed", className: "Six", roll: "02", status: "Present" },
  { name: "Maliha Islam", className: "Six", roll: "03", status: "Absent" },
];

function MiniSidebar({ active }: { active: ScreenId }) {
  const items = [
    { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { id: "students" as const, label: "Student information", icon: Users },
    { id: "attendance" as const, label: "Attendance", icon: ClipboardCheck },
    { id: "payments" as const, label: "Fees & payments", icon: Wallet },
    { id: "results" as const, label: "Result management", icon: BarChart3 },
  ];

  return (
    <aside className="hidden w-[178px] shrink-0 border-r border-slate-200 bg-[#111c32] p-3 text-white sm:block">
      <div className="mb-7 flex items-center gap-2 px-1.5 pt-1">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-300 text-slate-950">
          <GraduationCap size={18} />
        </span>
        <span className="text-sm font-extrabold tracking-tight">
          School<span className="text-cyan-300">ERP</span>
        </span>
      </div>
      <p className="mb-2 px-2 text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">
        Workspace
      </p>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = item.id === active;
          return (
            <div
              key={item.id}
              className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[10px] font-medium ${
                selected
                  ? "bg-cyan-300 font-bold text-slate-950 shadow-lg shadow-cyan-950/20"
                  : "text-slate-300"
              }`}
            >
              <Icon size={13} />
              <span className="truncate">{item.label}</span>
            </div>
          );
        })}
      </nav>
      <div className="mt-8 rounded-xl border border-white/10 bg-white/[.04] p-2.5">
        <div className="mb-1 flex items-center gap-1.5 text-[9px] font-semibold text-cyan-200">
          <BookOpen size={11} /> School workspace
        </div>
        <p className="text-[9px] leading-4 text-slate-400">
          Manage everyday academic and administrative work.
        </p>
      </div>
    </aside>
  );
}

function PreviewTopbar() {
  return (
    <div className="flex h-11 items-center justify-between border-b border-slate-200 bg-white px-3 sm:px-4">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="text-[9px] font-semibold text-slate-600">School administration</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden text-[9px] text-slate-400 sm:inline">Academic workspace</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-[9px] font-bold text-indigo-700">
          A
        </span>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  note,
  tint = "blue",
}: {
  label: string;
  value: string;
  note: string;
  tint?: "blue" | "violet" | "green" | "amber";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
    green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    amber: "bg-amber-50 text-amber-600 ring-amber-100",
  };
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-[9px] font-semibold text-slate-500">{label}</p>
        <span className={`h-6 w-6 rounded-lg ring-1 ${colors[tint]}`} />
      </div>
      <p className="mt-2 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{value}</p>
      <p className="mt-0.5 truncate text-[8px] text-slate-400">{note}</p>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm font-extrabold text-slate-900 sm:text-base">Dashboard</p>
          <p className="mt-0.5 text-[9px] text-slate-500 sm:text-[10px]">
            People, attendance, results and fees at a glance.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[8px] text-slate-500">
          <CalendarDays size={10} /> Date range <ChevronDown size={10} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 xl:grid-cols-3">
        <Stat label="Students" value="1,248" note="Enrolled students" tint="blue" />
        <Stat label="Teachers" value="64" note="Teaching staff" tint="violet" />
        <Stat label="Officials" value="18" note="Administrative staff" tint="green" />
        <Stat label="Student attendance" value="94%" note="Present rate this month" tint="amber" />
        <Stat label="Average result" value="86%" note="Academic performance" tint="violet" />
        <Stat label="Fees collected" value="৳ 4.8L" note="Illustrative sample amount" tint="green" />
      </div>
      <div className="grid gap-2 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-800">Attendance overview</p>
              <p className="text-[8px] text-slate-400">Monthly summary</p>
            </div>
            <span className="text-[8px] font-semibold text-indigo-600">View details ↗</span>
          </div>
          {[
            ["Students", "94%", "94"],
            ["Teachers", "97%", "97"],
            ["Officials", "96%", "96"],
          ].map(([label, pct, width]) => (
            <div key={label} className="mb-2.5 last:mb-0">
              <div className="mb-1 flex justify-between text-[8px]">
                <span className="font-semibold text-slate-600">{label}</span>
                <span className="font-bold text-slate-800">{pct}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${width}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="mb-2 text-[10px] font-bold text-slate-800">Quick actions</p>
          {["Add student", "Add teacher", "Attendance", "Student results"].map((label) => (
            <div key={label} className="flex items-center justify-between border-b border-slate-100 py-1.5 last:border-0">
              <span className="text-[8px] font-medium text-slate-600">{label}</span>
              <ArrowUpRight size={10} className="text-slate-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentsPreview() {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-extrabold text-slate-900 sm:text-base">Student information</p>
          <p className="text-[9px] text-slate-500">Enrollment by class and gender, Class One to Ten.</p>
        </div>
        <span className="rounded-lg bg-indigo-600 px-3 py-2 text-[8px] font-bold text-white">Print report</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Total students" value="1,248" note="All enrolled students" />
        <Stat label="Male students" value="672" note="53.8% of students" tint="blue" />
        <Stat label="Female students" value="576" note="46.2% of students" tint="violet" />
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2.5">
          <p className="text-[10px] font-bold text-slate-800">Enrollment by class</p>
          <span className="text-[8px] text-slate-400">Class One–Ten</span>
        </div>
        <table className="w-full text-left text-[8px] sm:text-[9px]">
          <thead className="bg-slate-50 text-[7px] font-bold uppercase tracking-wider text-slate-500 sm:text-[8px]">
            <tr><th className="px-3 py-2">Class</th><th className="px-2 py-2 text-right">Male</th><th className="px-2 py-2 text-right">Female</th><th className="px-3 py-2 text-right">Total</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-600">
            {[
              ["One", "62", "54", "116"],
              ["Two", "68", "57", "125"],
              ["Three", "71", "60", "131"],
              ["Four", "74", "63", "137"],
              ["Five", "69", "61", "130"],
            ].map((row) => (
              <tr key={row[0]}><td className="px-3 py-2 font-semibold text-slate-700">Class {row[0]}</td><td className="px-2 py-2 text-right">{row[1]}</td><td className="px-2 py-2 text-right">{row[2]}</td><td className="px-3 py-2 text-right font-bold text-slate-800">{row[3]}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-slate-100 px-3 py-2 text-[8px] text-slate-400">Preview values are illustrative, not live school records.</p>
      </div>
    </div>
  );
}

function AttendancePreview() {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-extrabold text-slate-900 sm:text-base">Student attendance</p>
          <p className="text-[9px] text-slate-500">Record daily attendance by class.</p>
        </div>
        <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[8px] font-bold text-emerald-700">Manual attendance</span>
      </div>
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-3">
        <div><p className="mb-1 text-[8px] font-semibold text-slate-500">Attendance date</p><div className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-2 text-[9px] text-slate-700"><CalendarDays size={11} /> 09 Dec 2026</div></div>
        <div><p className="mb-1 text-[8px] font-semibold text-slate-500">Class</p><div className="flex items-center justify-between rounded-lg border border-slate-200 px-2 py-2 text-[9px] text-slate-700">Class Six <ChevronDown size={10} /></div></div>
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[8px]">
        <span className="font-semibold text-slate-700">Class Six · 32 students</span>
        <span className="text-emerald-700">24 present</span>
        <span className="text-rose-600">8 absent</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-[8px] sm:text-[9px]">
          <thead className="bg-slate-50 text-[7px] font-bold uppercase tracking-wider text-slate-500 sm:text-[8px]">
            <tr><th className="px-3 py-2">Student</th><th className="px-2 py-2">Roll</th><th className="px-3 py-2 text-right">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {previewRows.map((row) => (
              <tr key={row.roll}><td className="px-3 py-2 font-semibold text-slate-700">{row.name}</td><td className="px-2 py-2 text-slate-500">{row.roll}</td><td className="px-3 py-2 text-right"><span className={`rounded-full px-2 py-1 text-[7px] font-bold ${row.status === "Present" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>{row.status}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[8px] text-slate-400">The application records Present and Absent statuses manually.</p>
    </div>
  );
}

function PaymentsPreview() {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-extrabold text-slate-900 sm:text-base">Payment history</p>
        <p className="text-[9px] text-slate-500">Find and review recorded student payments.</p>
      </div>
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-4">
        {["All students", "All classes", "All rolls", "All fees"].map((value) => (
          <div key={value}><p className="mb-1 text-[7px] font-semibold text-slate-500">{value.replace("All ", "")}</p><div className="flex items-center justify-between rounded-md border border-slate-200 px-2 py-2 text-[8px] text-slate-600">{value}<ChevronDown size={9} /></div></div>
        ))}
        <div className="col-span-2 flex items-end sm:col-span-4"><span className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-3 py-2 text-[8px] font-bold text-white"><Search size={10} /> Find payments</span></div>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2.5"><p className="text-[10px] font-bold text-slate-800">Payment records</p><span className="text-[8px] text-slate-400">Recent entries</span></div>
        <table className="w-full text-left text-[8px] sm:text-[9px]">
          <thead className="bg-slate-50 text-[7px] font-bold uppercase tracking-wider text-slate-500 sm:text-[8px]"><tr><th className="px-3 py-2">Student</th><th className="px-2 py-2">Fee</th><th className="px-3 py-2 text-right">Amount</th></tr></thead>
          <tbody className="divide-y divide-slate-100 text-slate-600">
            <tr><td className="px-3 py-2 font-semibold text-slate-700">Ayesha Rahman</td><td className="px-2 py-2">Monthly</td><td className="px-3 py-2 text-right font-bold text-slate-800">৳ 1,500</td></tr>
            <tr><td className="px-3 py-2 font-semibold text-slate-700">Nafis Ahmed</td><td className="px-2 py-2">Exam</td><td className="px-3 py-2 text-right font-bold text-slate-800">৳ 800</td></tr>
            <tr><td className="px-3 py-2 font-semibold text-slate-700">Maliha Islam</td><td className="px-2 py-2">Monthly</td><td className="px-3 py-2 text-right font-bold text-slate-800">৳ 1,500</td></tr>
          </tbody>
        </table>
        <p className="border-t border-slate-100 px-3 py-2 text-[8px] text-slate-400">Illustrative preview values only.</p>
      </div>
    </div>
  );
}

function ResultsPreview() {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-extrabold text-slate-900 sm:text-base">Result management</p>
        <p className="text-[9px] text-slate-500">Choose a result workflow.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex min-h-40 flex-col justify-between rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white"><BookOpen size={17} /></span>
          <div><p className="text-xs font-extrabold text-slate-900">Upload Student Result</p><p className="mt-1 text-[9px] leading-4 text-slate-500">Enter and manage student result information.</p></div>
          <span className="mt-3 inline-flex items-center gap-1 text-[9px] font-bold text-indigo-700">Open workflow <ArrowUpRight size={11} /></span>
        </div>
        <div className="flex min-h-40 flex-col justify-between rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-600 text-white"><BarChart3 size={17} /></span>
          <div><p className="text-xs font-extrabold text-slate-900">Student Marksheet</p><p className="mt-1 text-[9px] leading-4 text-slate-500">Open the student marksheet view.</p></div>
          <span className="mt-3 inline-flex items-center gap-1 text-[9px] font-bold text-cyan-700">View marksheet <ArrowUpRight size={11} /></span>
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <div className="mb-2 flex items-center gap-2"><GraduationCap size={14} className="text-indigo-600" /><p className="text-[10px] font-bold text-slate-800">Academic result workflow</p></div>
        <p className="text-[9px] leading-4 text-slate-500">The supplied project contains separate routes for result upload and student marksheets. This preview illustrates those two entry points.</p>
      </div>
    </div>
  );
}

function ScreenPreview({ id }: { id: ScreenId }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc] p-3 sm:p-4">
      {id === "dashboard" && <DashboardPreview />}
      {id === "students" && <StudentsPreview />}
      {id === "attendance" && <AttendancePreview />}
      {id === "payments" && <PaymentsPreview />}
      {id === "results" && <ResultsPreview />}
    </div>
  );
}

export default function ScreenshotsSection() {
  const [activeId, setActiveId] = useState<ScreenId>("dashboard");
  const [autoPlay, setAutoPlay] = useState(true);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(media.matches);

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || !inView || reduceMotion) return;

    const timer = window.setTimeout(() => {
      setActiveId((current) => {
        const index = screens.findIndex((screen) => screen.id === current);
        return screens[(index + 1) % screens.length].id;
      });
    }, 6500);

    return () => window.clearTimeout(timer);
  }, [activeId, autoPlay, inView, reduceMotion]);

  const active = screens.find((screen) => screen.id === activeId) ?? screens[0];

  const selectScreen = (id: ScreenId) => {
    setActiveId(id);
    setAutoPlay(false);
  };

  return (
    <section
      ref={sectionRef}
      id="screenshots"
      className="relative isolate overflow-hidden bg-[#080e1c] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.08] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-cyan-200 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.9)]" />
            Inside the platform
          </span>
          <h2 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Explore the real workflows of{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              SchoolERP
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Take a closer look at the dashboard, student overview, daily attendance,
            fee records and result management screens included in the application.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-7 lg:mt-16 lg:grid-cols-[.72fr_1.55fr] lg:gap-10">
          <div className="space-y-3">
            {screens.map((screen, index) => {
              const selected = screen.id === activeId;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => selectScreen(screen.id)}
                  aria-pressed={selected}
                  className={`group relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                    selected
                      ? "border-cyan-300/50 bg-gradient-to-br from-[#172b47] to-[#101d32] shadow-xl shadow-cyan-950/30"
                      : "border-white/10 bg-white/[.035] hover:border-white/20 hover:bg-white/[.07]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-black ${selected ? "bg-cyan-300 text-slate-950" : "bg-white/10 text-slate-300"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-[10px] font-extrabold uppercase tracking-[.15em] sm:text-[11px] ${selected ? "text-cyan-200" : "text-slate-400"}`}>
                      {screen.label}
                    </span>
                    <ArrowUpRight size={16} className={`ml-auto shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${selected ? "text-cyan-200" : "text-slate-500"}`} />
                  </span>
                  <span className="mt-3 block text-base font-extrabold leading-snug text-white sm:text-lg">
                    {screen.title}
                  </span>
                  <span className="mt-2 block text-xs leading-6 text-slate-400 sm:text-sm">
                    {screen.description}
                  </span>
                  {selected && autoPlay && inView && !reduceMotion && (
                    <span className="absolute inset-x-0 bottom-0 h-1 origin-left animate-[screen-progress_6.5s_linear] bg-gradient-to-r from-cyan-300 to-blue-500" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setAutoPlay((value) => !value)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[10px] font-semibold text-slate-400 transition hover:border-cyan-300/30 hover:text-cyan-200"
            >
              {autoPlay ? "Pause preview rotation" : "Resume preview rotation"}
            </button>
          </div>

          <div className="min-w-0">
            <div className="rounded-[1.6rem] border border-cyan-200/15 bg-gradient-to-br from-[#1a2c46] via-[#101d32] to-[#0c1628] p-2 shadow-[0_35px_110px_rgba(0,0,0,.5)] sm:p-3">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl">
                <div className="flex h-8 items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="ml-2 hidden rounded-md bg-white px-3 py-1 text-[8px] text-slate-400 sm:block">
                    schoolerp.local / {active.id}
                  </span>
                  <span className="ml-auto text-[8px] font-semibold text-slate-400">Application preview</span>
                </div>
                <div className="flex min-h-[350px] sm:min-h-[420px]">
                  <MiniSidebar active={activeId} />
                  <div className="min-w-0 flex-1 bg-[#f8fafc]">
                    <PreviewTopbar />
                    <div className="p-3 sm:p-4 lg:p-5">
                      <ScreenPreview id={activeId} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-400">
                <span className="font-semibold text-slate-200">{active.title}</span>
                <span className="mx-2 text-slate-600">·</span>
                UI preview based on the supplied project screens
              </p>
              <div className="flex items-center gap-2 text-[10px] font-semibold text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Select a screen to preview
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center text-center">
          <p className="mb-4 text-sm text-slate-300">Ready to explore SchoolERP?</p>
          <a
            href="/login"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-blue-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-900/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300/30"
          >
            Explore live demo
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-3 text-[10px] text-slate-500">
            Preview figures are illustrative and are not connected to live school data.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes screen-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
