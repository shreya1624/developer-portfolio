"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "Supabase",
  "Git & GitHub",
  "REST APIs",
  "Performance Optimization",
];

export default function Skills() {
  return (
    <section className="py-24 max-w-6xl mx-auto px-6">
      <SectionHeader
        title="Skills"
        subtitle="Technologies and tools I work with"
      />

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="px-5 py-4 rounded-xl bg-white/3 border border-white/10 text-center text-sm font-medium text-white hover:bg-white/5 cursor-default"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
