"use client";

import type { MouseEvent, ReactNode } from "react";

/** A card whose hover glow follows the cursor. Pure CSS paint, JS only feeds the position. */
export default function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div onMouseMove={onMove} className={`spotlight overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
