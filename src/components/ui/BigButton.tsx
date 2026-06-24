"use client";

import React from "react";

interface BigButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "normal" | "large";
  icon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function BigButton({
  variant = "primary",
  size = "normal",
  icon,
  fullWidth = false,
  children,
  className = "",
  disabled,
  ...props
}: BigButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2.5 font-display rounded-button transition-all duration-150 focus-visible:outline-none focus-visible:shadow-focus select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.99]";

  const sizes = {
    normal: "min-h-[3rem] px-6 py-3 text-base",
    large: "min-h-[3.5rem] px-8 py-4 text-lg",
  };

  // Letterpress feel: a confident bone fill with dark ink text for the primary
  // action; hairline-bordered for secondary. No glow.
  const variants = {
    primary:
      "bg-text-primary text-ink-900 font-semibold shadow-button hover:bg-white",
    secondary:
      "bg-transparent border border-ink-400 text-text-primary hover:border-path-amber hover:text-path-amber",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary",
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="flex-shrink-0 text-xl">{icon}</span>}
      {children}
    </button>
  );
}
