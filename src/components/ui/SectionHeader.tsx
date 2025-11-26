// src/components/ui/SectionHeader.tsx
import React from "react";

export default function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header>
      <h2 className="text-3xl font-bold">{title}</h2>
      {subtitle && <p className="mt-2 text-neutral-400">{subtitle}</p>}
    </header>
  );
}
