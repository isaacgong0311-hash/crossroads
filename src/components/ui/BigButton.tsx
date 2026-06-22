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
    "inline-flex items-center justify-center gap-2.5 font-display font-semibold rounded-button transition-all duration-150 focus-visible:outline-none focus-visible:shadow-focus select-none disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97]";

  const sizes = {
    normal: "min-h-[3rem] px-6 py-3 text-base",
    large: "min-h-[3.5rem] px-8 py-4 text-lg",
  };

  const variants = {
    primary:
      "bg-brand-gradient text-white shadow-button hover:shadow-glow-brand hover:brightness-110",
    secondary:
      "bg-ink-600 border border-ink-400 text-text-primary hover:bg-ink-500 hover:border-brand-primary",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-ink-600",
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
