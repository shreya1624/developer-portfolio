// src/components/sections/Hero.tsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-black/70 to-black">
      <div className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-5xl lg:text-6xl font-bold leading-tight">
              Hi — I'm Shreya. I build fast, accessible frontends.
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mt-6 text-neutral-300 max-w-xl">
              I design and ship production-ready React & Next.js apps with attention to performance, accessibility and delightful UI. Here are some projects and case studies.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-8 flex gap-4">
              <Button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>View projects</Button>
              <a href="/assets/resume.pdf" className="inline-flex items-center px-4 py-2 rounded-lg border border-white/10">Download resume</a>
            </motion.div>
          </div>

          <div className="relative">
            {/* Simple illustrative card */}
            <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-surface rounded-2xl p-6 shadow-xl">
              <div className="h-48 w-full rounded-lg bg-gradient-to-br from-primary to-secondary" />
              <div className="mt-4">
                <h3 className="font-semibold text-lg">Featured demo</h3>
                <p className="text-neutral-400 mt-1 text-sm">Small interactive demo placeholder — replace with your real project screenshot.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
