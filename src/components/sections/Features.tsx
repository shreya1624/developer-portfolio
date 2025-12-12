// src/components/sections/Features.tsx
import React from "react";
import Card from "@/components/ui/Card";

const features = [
  { title: "Performance", desc: "Optimized builds, fast LCP and TTI.", accent: "↗" },
  { title: "Accessibility", desc: "Semantic HTML and ARIA-first components.", accent: "✓" },
  { title: "Design Systems", desc: "Reusable components with consistent tokens.", accent: "★" },
  { title: "Animations", desc: "Subtle, meaningful motion using Framer Motion.", accent: "⤴" },
];

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center">
        <h2 className="text-3xl font-bold">What I build</h2>
        <p className="mt-2 text-neutral-400">High-quality frontends for product teams and startups.</p>
      </div>

      <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Card key={f.title} title={f.title}>
            <div className="text-sm text-neutral-300">{f.desc}</div>
            <div className="mt-3 text-xs text-neutral-400">{f.accent}</div>
          </Card>
        ))}
      </div>
    </section>
  );
}
