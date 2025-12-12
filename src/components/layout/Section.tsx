// src/components/layout/Section.tsx
import React from "react";

export default function Section({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`max-w-7xl mx-auto px-6 py-16 ${className}`}>
      {children}
    </section>
  );
}
