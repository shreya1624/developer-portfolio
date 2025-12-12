// src/app/(site)/services/page.tsx

"use client";

import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function ServicesPage() {
  const services = [
    {
      title: "Custom Web Applications",
      description:
        "End-to-end modern web apps with React, Next.js, APIs, databases, authentication, and best-in-class performance.",
      points: [
        "Fullstack web apps",
        "Authentication & dashboards",
        "Optimized database queries",
        "Scalable architecture",
      ],
    },
    {
      title: "UI Development & Component Libraries",
      description:
        "Pixel-perfect, scalable UI architecture with reusable components, design systems, and modern design principles.",
      points: [
        "Design system foundations",
        "Reusable component libraries",
        "Animation & interactivity",
        "Accessibility standards",
      ],
    },
    {
      title: "Landing Pages & Marketing Sites",
      description:
        "Beautiful, high-conversion landing pages built for startups and founders, optimized for sales & traction.",
      points: [
        "High-performance SEO",
        "Hero & above-the-fold magic",
        "Startup-grade UI",
        "Conversion-focused layouts",
      ],
    },
    {
      title: "Performance Optimization",
      description:
        "Improve Core Web Vitals, loading speed, and overall responsiveness to boost conversions & SEO ranking.",
      points: [
        "Lighthouse optimization",
        "Image & asset optimization",
        "Code splitting & caching",
        "Real performance metrics",
      ],
    },
    {
      title: "Frontend Architecture",
      description:
        "Clean, scalable architecture with modern state management, file structure, modularity & maintainability.",
      points: [
        "Clean folder structures",
        "State management patterns",
        "Reusable UI modules",
        "Long-term maintainability",
      ],
    },
    {
      title: "Consulting / Freelance Work",
      description:
        "Part-time consulting, code reviews, and UI/UX guidance for growing product teams.",
      points: [
        "Product guidance",
        "Frontend strategy",
        "Code reviews & audits",
        "UI/UX improvements",
      ],
    },
  ];

  return (
    <main className="bg-black text-white min-h-screen">

      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-5xl font-bold"
        >
          Services
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-5 text-neutral-400 max-w-2xl mx-auto text-lg"
        >
          I help startups and teams build fast, beautiful, and impactful digital
          products. From UI engineering to fullstack Next.js applications —
          here’s exactly what I can help you with.
        </motion.p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <SectionHeader
          title="What I Offer"
          subtitle="A range of development services crafted for modern businesses"
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-lg"
            >
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="text-neutral-400 text-sm mt-2 leading-relaxed">
                {service.description}
              </p>

              <ul className="mt-4 space-y-2">
                {service.points.map((p) => (
                  <li key={p} className="text-sm text-neutral-300 flex gap-2">
                    <span className="text-primary">•</span> {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl font-bold">Ready to collaborate?</h2>
        <p className="text-neutral-400 mt-4 max-w-xl mx-auto">
          Whether you're building something new or improving an existing
          product, I can help you move faster and build better.
        </p>

        <Button className="mt-10" size="lg" variant="primary">
          Get in Touch →
        </Button>
      </section>

    </main>
  );
}
