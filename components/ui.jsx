"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import clsx from "clsx";

export function Container({ className, children }) {
  return (
    <div className={clsx("mx-auto w-full max-w-7xl px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function SectionTag({ children }) {
  return (
    <span className="font-mono-tag inline-flex items-center gap-2 rounded-full border border-line bg-mist px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
      {children}
    </span>
  );
}

export function Reveal({ children, delay = 0, y = 24, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

const buttonVariants = {
  primary:
    "bg-ink text-white hover:bg-signal-deep shadow-[0_1px_0_rgba(255,255,255,0.08)_inset] hover:shadow-lg hover:shadow-signal/20 hover:-translate-y-0.5",
  accent:
    "bg-signal text-white hover:bg-signal-deep hover:-translate-y-0.5 shadow-lg shadow-signal/25",
  outline:
    "border border-line bg-white text-ink hover:border-ink/30 hover:-translate-y-0.5",
  ghost: "text-ink-soft hover:text-ink hover:bg-mist",
};

const buttonSizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  type,
  onClick,
  ...props
}) {
  const cls = clsx(buttonBase, buttonVariants[variant], buttonSizes[size], className);
  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type || "button"} className={cls} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export function Eyebrow({ children }) {
  return (
    <p className="font-mono-tag text-[11px] font-medium uppercase tracking-[0.18em] text-signal mb-3">
      {children}
    </p>
  );
}
