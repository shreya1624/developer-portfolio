"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import ProjectCard from "@/components/cards/ProjectCard";

const projects = [
  {
    title: "AI Expense Splitter",
    description: "A smart AI-driven platform that automatically splits bills using OCR and ML.",
    image: "/assets/projects/project1.jpg",
    tech: ["Next.js", "Supabase", "Tailwind", "AI/ML"],
    link: "https://github.com",
  },
  {
    title: "Portfolio Builder",
    description: "A SaaS tool that helps developers build stunning portfolios with zero effort.",
    image: "/assets/projects/project2.jpg",
    tech: ["React", "Firebase", "Stripe"],
    link: "https://github.com",
  },
  {
    title: "Analytics Dashboard",
    description: "A real-time analytics dashboard with charts, auth, and role-based access.",
    image: "/assets/projects/project3.jpg",
    tech: ["Next.js", "Chart.js", "Node.js"],
    link: "https://github.com",
  },
];

export default function Projects() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6" id="projects">
      <SectionHeader
        title="Projects"
        subtitle="A selection of my latest and most impactful work"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {projects.map((proj, index) => (
          <motion.div
            key={proj.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <ProjectCard {...proj} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
