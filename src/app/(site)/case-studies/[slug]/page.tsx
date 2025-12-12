// src/app/(site)/case-studies/[slug]/page.tsx

"use client";

import React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

// Example case study data
const caseStudies = {
  "ai-expense-splitter": {
    title: "AI Expense Splitter",
    heroImage: "/assets/case-studies/case1.jpg",
    overview:
      "An AI-powered bill-splitting platform that uses OCR + machine learning to extract and categorize expenses automatically. I rebuilt the UI, designed user flows, and optimized performance.",
    problem:
      "The old flow required users to manually enter every bill item. This caused high drop-offs, slow onboarding, and low retention.",
    solution:
      "Introduced an AI-first workflow: upload → auto-detect → verify. Designed the new interface, implemented OCR pipelines, and built smooth, responsive UI interactions.",
    outcome:
      "The new experience was significantly faster, more accurate, and dramatically improved the product’s activation rate.",
    metrics: [
      "+52% task completion",
      "-37% processing time",
      "+21% activation rate",
    ],
  },

  "portfolio-builder-saas": {
    title: "Portfolio Builder SaaS",
    heroImage: "/assets/case-studies/case2.jpg",
    overview:
      "A fully scalable portfolio-as-a-service product that lets developers generate beautiful portfolios instantly.",
    problem:
      "Developers struggled with custom setups, hosting, and design consistency.",
    solution:
      "Built a modular system using Next.js, Tailwind, and server components. Introduced templates, live preview, and instant publishing.",
    outcome:
      "User growth skyrocketed, onboarding friction dropped, and revenue increased consistently.",
    metrics: ["2.4x growth", "-28% onboarding drop-off", "+18% revenue"],
  },

  "analytics-dashboard": {
    title: "Analytics Dashboard",
    heroImage: "/assets/case-studies/case3.jpg",
    overview:
      "A modern, real-time analytics dashboard engineered for scale with role-based access and optimized rendering.",
    problem:
      "The team needed a robust dashboard that could render heavy datasets without lags.",
    solution:
      "Built a modular chart system, optimized queries, and introduced background prefetching.",
    outcome:
      "Load times dropped by 40% and user retention improved significantly.",
    metrics: ["-40% load time", "+32% retention", "10k+ MAU"],
  },
};

export default function CaseStudyDetailPage() {
  const { slug } = useParams() as { slug: keyof typeof caseStudies };

  const data = caseStudies[slug];

  if (!data) {
    return (
      <main className="bg-black text-white min-h-screen flex items-center justify-center">
        <p className="text-neutral-400 text-lg">Case study not found.</p>
      </main>
    );
  }

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold"
        >
          {data.title}
        </motion.h1>

        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          src={data.heroImage}
          alt={data.title}
          className="w-full h-80 object-cover rounded-2xl mt-10 border border-white/10"
        />

        <p className="mt-10 text-neutral-300 text-lg max-w-3xl leading-relaxed">
          {data.overview}
        </p>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-2xl font-semibold mb-4">The Problem</h2>
          <p className="text-neutral-400 leading-relaxed">{data.problem}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h2 className="text-2xl font-semibold mb-4">The Solution</h2>
          <p className="text-neutral-400 leading-relaxed">{data.solution}</p>
        </motion.div>
      </section>

      {/* OUTCOME */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold">Impact & Outcomes</h2>

        <p className="text-neutral-400 mt-4 leading-relaxed">{data.outcome}</p>

        {/* Metrics */}
        <div className="grid sm:grid-cols-3 gap-6 mt-10">
          {data.metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="px-5 py-5 bg-white/5 border border-white/10 rounded-xl text-center"
            >
              <p className="text-lg font-semibold text-white">{m}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-28 text-center">
        <h2 className="text-3xl font-bold">Interested in results like this?</h2>
        <p className="text-neutral-400 mt-4 max-w-xl mx-auto">
          I help businesses build fast, beautiful, high-conversion experiences.
        </p>

        <Button className="mt-8" size="lg" variant="primary">
          Start a Project →
        </Button>
      </section>

    </main>
  );
}
