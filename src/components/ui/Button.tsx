// src/components/ui/Button.tsx
"use client";
import React from "react";

export default function Button({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-primary hover:bg-primary-dark text-black font-medium ${className}`}
    >
      {children}
    </button>
  );
}
