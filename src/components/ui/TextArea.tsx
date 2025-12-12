// src/components/ui/textarea.tsx
"use client";
import React from "react";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string | null;
  helper?: string;
};

export default function Textarea({ label, error, helper, className = "", ...props }: TextareaProps) {
  return (
    <div className="flex flex-col">
      {label && <label className="text-sm mb-2 font-medium">{label}</label>}
      <textarea
        {...props}
        className={`rounded-lg border border-white/8 bg-white/3 px-4 py-2 text-white placeholder:text-neutral-400 focus:border-primary focus:ring-1 focus:ring-primary/30 resize-vertical ${className}`}
      />
      {helper && <div className="text-xs text-neutral-400 mt-1">{helper}</div>}
      {error && <div className="text-xs text-red-400 mt-1">{error}</div>}
    </div>
  );
}
