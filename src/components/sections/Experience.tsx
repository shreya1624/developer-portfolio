"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const experiences = [
  {
    role: "Frontend Developer",
    company: "TechCraft Solutions",
    period: "2023 — Present",
    description:
      "Building high-performance, user-friendly interfaces with a focus on DX and architecture.",
  },
  {
    role: "UI Engineer",
    company: "CreativeCode Labs",
    period: "2021 — 2023",
    description:
      "Developed scalable UI systems and collaborated closely with designers to build beautiful products.",
  },
  {
    role: "Junior Developer",
    company: "SoftStack Digital",
    period: "2019 — 2021",
    description:
      "Wrote clean, maintainable code and contributed to multiple frontend features.",
  },
];

export default function Experience() {
  return (
    <section className="py-24 max-w-5xl mx-auto px-6">
      <SectionHeader
        title="Experience"
        subtitle="A look at my professional journey so far"
      />

      <div className="mt-10 space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white/3 border border-white/10 rounded-2xl p-6 backdrop-blur-md"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">{exp.role}</h3>
              <span className="text-sm text-neutral-400">{exp.period}</span>
            </div>
            <p className="text-neutral-300 mt-1">{exp.company}</p>
            <p className="text-neutral-400 mt-3 text-sm leading-relaxed">
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
