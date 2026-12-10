import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Reveal from "../landing/Reveal";


type Props = {
  eyebrow: string;
  icon?: LucideIcon;
  title: ReactNode;
  description?: ReactNode;
};

/** Shared heading block so every section uses the same eyebrow, title and lead text. */
export default function SectionHeader({ eyebrow, icon: Icon, title, description }: Props) {
  return (
    <Reveal className="mx-auto max-w-4xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300 backdrop-blur">
        {Icon ? <Icon size={14} /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
        {eyebrow}
      </span>

      <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
