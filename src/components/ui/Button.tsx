import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "onDark";
type Size = "md" | "lg";

const base =
  "btn-shine inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40",
  onDark:
    "border border-white/15 bg-white/5 text-white backdrop-blur hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

type ButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Standard button: internal links use next/link, external links open in a new tab. */
export default function Button({
  href,
  variant = "primary",
  size = "lg",
  icon,
  className = "",
  children,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
