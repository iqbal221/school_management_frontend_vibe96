import { Layers3, ShieldCheck, Workflow } from "lucide-react";
import Reveal from "./Reveal";

const stats = [
  { value:"08", label:"Core management areas", note:"From student records to finance", icon:Layers3 },
  { value:"02", label:"Administrator roles", note:"SUPER_ADMIN and ADMIN", icon:ShieldCheck },
  { value:"01", label:"Connected workspace", note:"Centralized school operations", icon:Workflow },
];
export default function StatsSection() {
  return <section className="bg-[#080e1c] py-8 sm:py-12"><div className="section-container"><div className="grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#14213a] to-[#0e1729] sm:grid-cols-3">
    {stats.map((s,i)=>{const Icon=s.icon;return <Reveal key={s.label} delay={i*90}><div className="flex h-full items-center gap-4 border-b border-white/10 px-6 py-7 last:border-b-0 sm:border-b-0 sm:border-r sm:px-8 sm:py-9 sm:last:border-r-0"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200"><Icon size={22}/></span><div><p className="text-3xl font-black tracking-tight text-white">{s.value}</p><p className="mt-1 text-sm font-bold text-slate-100">{s.label}</p><p className="mt-1 text-xs text-slate-400">{s.note}</p></div></div></Reveal>;})}
  </div></div></section>;
}
