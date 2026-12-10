import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";

type Props = {
  size?: "md" | "lg";
  className?: string;
  label?: string;
};

/** The primary "Live Demo" call to action, used across the whole page. */
export default function LiveDemoButton({
  size = "lg",
  className = "",
  label = "Live Demo",
}: Props) {
  const sizeClass = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";

  return (
    <a
      href={SITE.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-shine group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-white shadow-lg shadow-blue-600/30 ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 ${sizeClass} ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </span>
      {label}
      <ArrowUpRight
        size={18}
        className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
