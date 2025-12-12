// src/app/(site)/about/page.tsx

"use client";

import React from "react";
import { motion } from "framer-motion";

// UI
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* Top Intro */}
      <section className="max-w-5xl mx-auto px-6 py-28">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-bold"
        >
          About Me
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-neutral-300 max-w-2xl text-lg leading-relaxed"
        >
          I’m a frontend developer with a strong focus on building beautiful,
          scalable, and highly performant digital experiences. I believe great
          UI is not just about visuals—it’s about clarity, interaction, and
          creating a moment that feels intuitive and effortless.
        </motion.p>
      </section>

      {/* Mission / philosophy */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <SectionHeader
          title="My Philosophy"
          subtitle="What drives my work and how I approach building great user experiences"
        />

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h3 className="text-xl font-semibold">✨ Design x Engineering</h3>
            <p className="mt-2 text-neutral-400 leading-relaxed">
              I bridge the gap between product design and engineering by writing
              expressive UI code that is fast, reliable, and thoughtfully
              crafted.
            </p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h3 className="text-xl font-semibold">⚡ Performance First</h3>
            <p className="mt-2 text-neutral-400 leading-relaxed">
              A smooth, fast interface impacts every metric—conversion,
              retention, engagement. Every component I build is optimized, clean
              and measurable.
            </p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h3 className="text-xl font-semibold">🎨 UI Consistency</h3>
            <p className="mt-2 text-neutral-400 leading-relaxed">
              A component should be elegant, reusable, predictable—and should
              always feel like part of the same design system.
            </p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h3 className="text-xl font-semibold">🚀 Delivering Results</h3>
            <p className="mt-2 text-neutral-400 leading-relaxed">
              I focus on shipping real value: better UX, improved user flows,
              faster performance, measurable outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline summary */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <SectionHeader title="Journey" subtitle="A brief look at my growth" />

        <div className="mt-10 border-l border-white/10 pl-8 space-y-10">
          <div className="relative">
            <span className="absolute -left-3 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
            <h3 className="text-xl font-semibold">Frontend Developer</h3>
            <p className="text-neutral-400 text-sm">TechCraft Solutions (2023 — Present)</p>
            <p className="mt-3 text-neutral-300 text-sm">
              Crafting scalable, polished interfaces with a focus on DX,
              performance, and UI architecture.
            </p>
          </div>

          <div className="relative">
            <span className="absolute -left-3 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
            <h3 className="text-xl font-semibold">UI Engineer</h3>
            <p className="text-neutral-400 text-sm">CreativeCode Labs (2021 — 2023)</p>
            <p className="mt-3 text-neutral-300 text-sm">
              Collaborated with designers, built reusable systems, improved
              visual consistency and accessibility.
            </p>
          </div>

          <div className="relative">
            <span className="absolute -left-3 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
            <h3 className="text-xl font-semibold">Junior Developer</h3>
            <p className="text-neutral-400 text-sm">SoftStack Digital (2019 — 2021)</p>
            <p className="mt-3 text-neutral-300 text-sm">
              Learned fundamentals, wrote clean code, and contributed to core
              UI features.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-28 text-center">
        <h2 className="text-4xl font-bold">Want to build something together?</h2>
        <p className="text-neutral-400 mt-4 max-w-xl mx-auto">
          I'm always open to new opportunities—freelance, remote roles, or
          collaborations.
        </p>

        <Button className="mt-8" size="lg" variant="primary">
          Get in Touch →
        </Button>
      </section>

    </main>
  );
}
