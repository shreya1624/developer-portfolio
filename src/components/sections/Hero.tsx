// src/components/sections/Hero.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-black to-black/90">
      <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h1 initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="text-5xl lg:text-6xl font-extrabold leading-tight">
            Build beautiful, high-performance web apps
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }} className="mt-6 text-neutral-300 max-w-xl">
            I design and implement pixel-perfect interfaces with measurable improvements to performance and conversions. I focus on architecture, UX, and developer DX.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-8 flex gap-4">
            <Button variant="primary" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>View projects</Button>
            <a href="/assets/resume.pdf" className="inline-flex items-center px-4 py-2 rounded-lg border border-white/10">Download resume</a>
          </motion.div>
        </div>

        <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.18 }} className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 shadow-2xl">
          <div className="h-48 w-full rounded-lg bg-black/10" />
          <div className="mt-4 text-black font-semibold">Featured Demo</div>
          <div className="text-sm text-black/70 mt-2">Interactive demo placeholder — replace with an iframe or image/video.</div>
        </motion.div>
      </div>
    </section>
  );
}
