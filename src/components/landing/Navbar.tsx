"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Menu, X } from "lucide-react";
import LiveDemoButton from "@/components/ui/LiveDemoButton";
import { SITE } from "@/lib/site";
import Image from "next/image";
import school_logo from "../../../public/school_logo.svg";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "Screenshots", href: "#screenshots" },
  { name: "Benefits", href: "#benefits" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-white/10 bg-[#080e1c]/90 shadow-lg shadow-black/20 backdrop-blur-2xl" : "border-white/[.06] bg-[#080e1c]/70 backdrop-blur-xl"}`}>
      <nav className="mx-auto flex h-[76px]  items-center justify-between px-6 sm:px-8 lg:px-10">
        <Link href="#home" onClick={() => setIsOpen(false)} className="group flex items-center gap-3">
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
          <span className="text-xl font-black tracking-tight text-white">School<span className="text-cyan-300">ERP</span><span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[.22em] text-slate-400">School management system</span></span>
        </Link>

        <div className="hidden items-center gap-9 lg:flex text-white">
          {navLinks.map((link) => <Link key={link.name} href={link.href} className="nav-link">{link.name}</Link>)}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href={SITE.signInUrl} className="rounded-xl px-4 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/5 hover:text-white">Sign in</Link>
          <LiveDemoButton size="md" />
        </div>

        <button type="button" onClick={() => setIsOpen((v) => !v)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden">
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {isOpen && <div className="border-t border-white/10 bg-[#0b1324] px-5 py-5 lg:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-2">
          {navLinks.map((link) => <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/5">{link.name}</Link>)}
          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            <Link href={SITE.signInUrl} onClick={() => setIsOpen(false)} className="flex items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-sm font-bold text-white">Sign in</Link>
            <Link href={SITE.signInUrl} onClick={() => setIsOpen(false)} className="flex items-center justify-center rounded-xl border border-white/15 px-4 py-3 text-sm font-bold text-white">Live Demo</Link>
            
          </div>
        </div>
      </div>}
    </header>
  );
}
