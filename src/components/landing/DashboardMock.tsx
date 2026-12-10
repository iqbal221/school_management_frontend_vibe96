import {
  CalendarCheck,
  LayoutDashboard,
  Receipt,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export type MockVariant = "dashboard" | "students" | "attendance" | "finance";

/**
 * A browser-style product mockup built entirely from markup, styled for the dark theme.
 * All figures are illustrative sample data.
 */

const navIcons: Record<MockVariant, LucideIcon> = {
  dashboard: LayoutDashboard,
  students: Users,
  attendance: CalendarCheck,
  finance: Wallet,
};

const titles: Record<MockVariant, { sub: string; heading: string }> = {
  dashboard: { sub: "Overview", heading: "School Dashboard" },
  students: { sub: "Students", heading: "Student Directory" },
  attendance: { sub: "Class 7-A", heading: "Daily Attendance" },
  finance: { sub: "Finance", heading: "Fees & Finance" },
};

const stats = [
  { title: "Total Students", value: "1,250", icon: Users, color: "bg-blue-500/15 text-blue-300" },
  { title: "Total Teachers", value: "85", icon: GraduationCap, color: "bg-purple-500/15 text-purple-300" },
  { title: "Present Today", value: "1,180", icon: UserCheck, color: "bg-emerald-500/15 text-emerald-300" },
  { title: "Monthly Revenue", value: "৳4,50,000", icon: Wallet, color: "bg-orange-500/15 text-orange-300" },
];

const barHeights = [45, 65, 52, 80, 60, 90, 72, 100, 78, 88, 65, 95];

const students = [
  { name: "Ayesha Rahman", cls: "Class 7-A", roll: "01" },
  { name: "Tanvir Hasan", cls: "Class 7-A", roll: "02" },
  { name: "Nusrat Jahan", cls: "Class 8-B", roll: "07" },
  { name: "Imran Chowdhury", cls: "Class 9-C", roll: "12" },
];

const payments = [
  { name: "Ayesha Rahman", item: "Tuition fee", amount: "৳12,000", status: "Paid" },
  { name: "Imran Chowdhury", item: "Entry fee", amount: "৳8,500", status: "Due" },
  { name: "Nusrat Jahan", item: "Exam fee", amount: "৳1,500", status: "Paid" },
];

// 30 sample pupils, 3 marked absent. Counts are derived, so labels always match the grid.
const absentIndexes = [5, 14, 27];
const attendance = Array.from({ length: 30 }, (_, i) => !absentIndexes.includes(i));
const presentCount = attendance.filter(Boolean).length;
const absentCount = attendance.length - presentCount;

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  index,
}: {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
  index: number;
}) {
  return (
    <div
      className="animate-pop-in rounded-xl border border-white/10 bg-[#17263d] p-4 transition duration-300 hover:border-white/20 hover:bg-white/[0.07]"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs text-slate-300">{title}</p>
          <p className="mt-1.5 text-lg font-bold text-white">{value}</p>
        </div>
        <span className={`shrink-0 rounded-lg p-2.5 ${color}`}>
          <Icon size={18} />
        </span>
      </div>
    </div>
  );
}

function Content({ variant }: { variant: MockVariant }) {
  if (variant === "dashboard") {
    return (
      <>
        <div className="grid grid-cols-2 gap-3">
          {stats.map((s, i) => (
            <StatCard key={s.title} {...s} index={i} />
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-blue-500/15 bg-blue-500/[0.06] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-200">School Performance</p>
            <TrendingUp size={18} className="text-blue-400" />
          </div>
          <div className="mt-4 flex h-24 items-end gap-2">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className="animate-grow-y flex-1 rounded-t bg-gradient-to-t from-blue-600 to-indigo-400 shadow-[0_0_12px_rgba(59,130,246,0.35)]"
                style={{ height: `${h}%`, animationDelay: `${200 + i * 70}ms` }}
              />
            ))}
          </div>
          <p className="mt-2 text-[11px] text-slate-300">Monthly overview</p>
        </div>
      </>
    );
  }

  if (variant === "students") {
    return (
      <div className="overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#17263d] text-slate-300">
            <tr>
              <th className="px-4 py-3 font-semibold">Student</th>
              <th className="px-4 py-3 font-semibold">Class</th>
              <th className="px-4 py-3 font-semibold">Roll</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {students.map((s, i) => (
              <tr
                key={s.name}
                className="animate-fade-up transition hover:bg-[#15243b]"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <td className="px-4 py-3 font-medium text-slate-100">{s.name}</td>
                <td className="px-4 py-3 text-slate-300">{s.cls}</td>
                <td className="px-4 py-3 text-slate-300">{s.roll}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (variant === "attendance") {
    return (
      <>
        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-emerald-500" />
            Present ({presentCount})
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-rose-500" />
            Absent ({absentCount})
          </span>
        </div>
        <div className="mt-4 grid grid-cols-10 gap-2">
          {attendance.map((isPresent, i) => (
            <div
              key={i}
              className={`animate-pop-in aspect-square rounded-md ${
                isPresent
                  ? "bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.25)]"
                  : "bg-rose-500/80 shadow-[0_0_8px_rgba(244,63,94,0.3)]"
              }`}
              style={{ animationDelay: `${i * 22}ms` }}
            />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Fees collected", value: "৳3,20,000", tone: "text-emerald-300 bg-emerald-500/10" },
          { label: "Outstanding", value: "৳42,500", tone: "text-rose-300 bg-rose-500/10" },
          { label: "Expenses", value: "৳1,15,000", tone: "text-orange-300 bg-orange-500/10" },
        ].map((item, i) => (
          <div
            key={item.label}
            className={`animate-pop-in rounded-xl border border-white/10 p-3 ${item.tone}`}
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <p className="truncate text-[11px] font-medium opacity-80">{item.label}</p>
            <p className="mt-1 truncate text-sm font-bold sm:text-base">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
        {payments.map((p, i) => (
          <div
            key={p.name + p.item}
            className="animate-fade-up flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-xs last:border-b-0 sm:text-sm"
            style={{ animationDelay: `${300 + i * 110}ms` }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <Receipt size={16} className="shrink-0 text-slate-400" />
              <div className="min-w-0">
                <p className="truncate font-medium text-slate-100">{p.name}</p>
                <p className="text-slate-300">{p.item}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="font-semibold text-slate-100">{p.amount}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  p.status === "Paid"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {p.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function DashboardMock({
  variant = "dashboard",
  className = "",
}: {
  variant?: MockVariant;
  className?: string;
}) {
  const navKeys = Object.keys(navIcons) as MockVariant[];

  return (
    <div
      role="img"
      aria-label={`Preview of the SchoolERP ${titles[variant].heading} screen`}
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#101b2e] text-left shadow-2xl shadow-black/50 ring-1 ring-white/10 backdrop-blur ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#142239] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <div className="ml-3 hidden flex-1 truncate rounded-md bg-[#0a1323] px-3 py-1 text-[11px] text-slate-400 ring-1 ring-white/10 sm:block">
          {`app.schoolerp.com/${variant}`}
        </div>
      </div>

      <div className="flex">
        <aside className="flex w-14 shrink-0 flex-col items-center gap-3 border-r border-white/10 bg-[#0b1527] py-5">
          {navKeys.map((key) => {
            const Icon = navIcons[key];
            const isActive = key === variant;
            return (
              <span
                key={key}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/50"
                    : "text-slate-400"
                }`}
              >
                <Icon size={18} />
              </span>
            );
          })}
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
            {titles[variant].sub}
          </p>
          <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
            {titles[variant].heading}
          </h3>
          <div className="mt-5">
            <Content variant={variant} />
          </div>
        </div>
      </div>
    </div>
  );
}
