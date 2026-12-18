
type LoaderSize = "sm" | "md" | "lg";
type LoaderTone = "brand" | "white";

type LoaderProps = {
  size?: LoaderSize;
  tone?: LoaderTone;
  label?: string;
  fullScreen?: boolean;
  className?: string;
};

const SIZE: Record<LoaderSize, string> = {
  sm: "h-5 w-5",
  md: "h-10 w-10",
  lg: "h-14 w-14",
};

const TONE: Record<LoaderTone, { track: string; head: string; inner: string }> = {
  brand: {
    track: "border-indigo-100",
    head: "border-t-indigo-600",
    inner: "border-t-sky-400",
  },
  white: {
    track: "border-white/30",
    head: "border-t-white",
    inner: "border-t-white/70",
  },
};

export function Loader({
  size = "md",
  tone = "brand",
  label,
  fullScreen = false,
  className = "",
}: LoaderProps) {
  const t = TONE[tone];

  const spinner = (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
    >
      {/* Animated spinner */}
      <div className={`relative ${SIZE[size]}`}>
        <span
          className={`absolute inset-0 animate-spin rounded-full border-2 ${t.track} ${t.head} [animation-duration:1s]`}
        />
        <span
          className={`absolute inset-[26%] animate-spin rounded-full border-2 border-transparent ${t.inner} [animation-direction:reverse] [animation-duration:0.7s]`}
        />
      </div>

      {/* Brand name below spinner */}
      <h2
        className={`text-xl font-extrabold tracking-wider ${
          tone === "brand" ? "text-indigo-700" : "text-white"
        }`}
      >
        SchoolERP
      </h2>

      {label && (
        <p
          className={`animate-pulse text-sm font-medium ${
            tone === "brand" ? "text-slate-600" : "text-white"
          }`}
        >
          {label}
        </p>
      )}

      <span className="sr-only">{label ?? "Loading SchoolERP"}</span>
    </div>
  );

  if (!fullScreen) return spinner;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="rounded-2xl bg-white px-10 py-8 shadow-xl ring-1 ring-slate-900/5">
        {spinner}
      </div>
    </div>
  );
}
