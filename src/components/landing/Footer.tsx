import Link from "next/link";
import { ArrowUpRight, GraduationCap, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";
import Image from "next/image";
import school_logo from "../../../public/school_logo.svg";
const columns = [
    { title: "Explore", links: [{ label: "Features", href: "#features" }, { label: "Product preview", href: "#screenshots" }, { label: "Benefits", href: "#benefits" }] },
    { title: "Management", links: [{ label: "Students & teachers", href: "#features" }, { label: "Attendance & exams", href: "#features" }, { label: "Fees & finance", href: "#features" }] },
    { title: "Account", links: [{ label: "Sign in", href: SITE.signInUrl }, { label: "Live Demo", href: SITE.signInUrl }] },
];
export default function Footer() {
    return <footer className="border-t border-white/10 bg-[#070b15] text-white px-8 sm:px-10">
        <div className="section-container py-14 sm:py-16">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                <div>
                    <Link href="#home" className="inline-flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-500 text-slate-950">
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
                        </span>
                        <span className="text-xl font-black">
                            School
                            <span className="text-cyan-300">ERP</span>
                        </span>
                    </Link>
                    <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">A centralized school management system for student information, staff records, attendance, examinations and financial activities.
                    </p>
                    <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-400"><ShieldCheck size={15} className="text-cyan-300" />
                        Smarter school administration
                    </p>
                </div>
                {columns.map((col) => <div key={col.title}><h3 className="text-xs font-extrabold uppercase tracking-[.16em] text-slate-200">{col.title}</h3><ul className="mt-5 space-y-3">{col.links.map((link) => <li key={link.label}>{"external" in link && link.external ? <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-slate-400 transition hover:text-cyan-200">{link.label}<ArrowUpRight size={13} /></a> : <Link href={link.href} className="text-sm text-slate-400 transition hover:text-cyan-200">{link.label}</Link>}</li>)}</ul></div>)}
            </div><div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© {SITE.year} SchoolERP. All rights reserved.</p><Link href="#home" className="font-bold text-cyan-200 hover:text-white">Back to top ↑</Link></div></div></footer>
}
