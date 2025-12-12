// src/components/ui/button.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
};

const sizeMap = {
  sm: "text-sm px-3 py-1.5",
  md: "text-base px-4 py-2",
  lg: "text-lg px-6 py-3",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variantClasses =
    variant === "primary"
      ? "bg-gradient-to-r from-primary to-secondary text-black shadow-lg hover:brightness-105 active:scale-95"
      : variant === "outline"
      ? "bg-transparent border border-white/10 text-white hover:border-white/20"
      : "bg-white/6 text-white";

  return (
    // @ts-expect-error Type mismatch between HTMLButton and framer-motion props
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${base} ${variantClasses} ${sizeMap[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
