"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export function AnimatedCounter({
  value,
  duration = 900,
}: {
  value: number;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let rafId: number;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic matching Figma counter deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  return <span>{display}</span>;
}

type BadgeVariant =
  | "pink"
  | "blue"
  | "yellow"
  | "green"
  | "red"
  | "orange"
  | "purple"
  | "gray";

const BADGE_STYLES: Record<BadgeVariant, React.CSSProperties> = {
  pink: {
    backgroundColor: "var(--badge-pink-shade)",
    borderColor: "var(--badge-pink-border)",
    color: "var(--badge-pink)",
  },
  blue: {
    backgroundColor: "var(--badge-blue-shade)",
    borderColor: "var(--badge-blue-border)",
    color: "var(--badge-blue)",
  },
  yellow: {
    backgroundColor: "var(--badge-yellow-shade)",
    borderColor: "var(--badge-yellow-border)",
    color: "var(--badge-yellow)",
  },
  green: {
    backgroundColor: "var(--badge-success-shade)",
    borderColor: "var(--badge-success-border)",
    color: "var(--badge-success)",
  },
  red: {
    backgroundColor: "var(--badge-red-shade)",
    borderColor: "var(--badge-red-border)",
    color: "var(--badge-red)",
  },
  orange: {
    backgroundColor: "var(--badge-orange-shade)",
    borderColor: "var(--badge-orange-border)",
    color: "var(--badge-orange)",
  },
  purple: {
    backgroundColor: "var(--badge-purple-shade)",
    borderColor: "var(--badge-purple-border)",
    color: "var(--badge-purple)",
  },
  gray: {
    backgroundColor: "var(--badge-black-shade)",
    borderColor: "var(--badge-black-border)",
    color: "var(--text-tertiary)",
  },
};

export function SemanticBadge({
  variant = "gray",
  children,
  className = "",
  bordered = true,
}: {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  const style = BADGE_STYLES[variant];
  return (
    <span
      style={{
        backgroundColor: style.backgroundColor,
        borderColor: bordered ? style.borderColor : "transparent",
        color: style.color,
      }}
      className={`inline-flex items-center gap-1 rounded-[4px] border px-[6px] py-[2px] text-[12px] font-medium leading-[16px] tracking-[-0.02em] ${className}`}
    >
      {children}
    </span>
  );
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label || "Toggle"}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      className={`relative inline-flex h-[20px] w-[34px] shrink-0 cursor-pointer items-center rounded-full p-[2px] transition-colors duration-200 ${
        checked ? "bg-[#2475ed]" : "bg-[#d4d6dc] dark:bg-[#2c2e42]"
      }`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 520, damping: 32 }}
        className={`inline-block size-[16px] rounded-full bg-white shadow-sm ${
          checked ? "translate-x-[14px]" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function UserAvatar({
  src,
  name,
  initials,
  size = 32,
  bgColor = "#d8c7b6",
}: {
  src?: string;
  name: string;
  initials?: string;
  size?: number;
  bgColor?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="shrink-0 rounded-full object-cover ring-1 ring-black/5 dark:ring-white/10"
      />
    );
  }
  const letters =
    initials ||
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  return (
    <div
      style={{ width: size, height: size, backgroundColor: bgColor }}
      className="flex shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
    >
      {letters}
    </div>
  );
}
