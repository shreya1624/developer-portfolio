"use client";

import React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

const blogData: Record<
  string,
  {
    title: string;
    date: string;
    content: string[];
  }
> = {
  "web-performance-guide": {
    title: "Improving Web Performance – A Practical Guide",
    date: "2025-02-01",
    content: [
      "Improving performance is one of the highest ROI changes you can make to a web app.",
      "In this guide, I break down how I optimize LCP, reduce JavaScript bundle size, and improve perceived performance.",
      "From measuring the right metrics to implementing caching, here's my approach to fast web experiences.",
    ],
  },

  "modern-frontend-architecture": {
    title: "How I Build Modern Frontend Architecture",
    date: "2025-01-20",
    content: [
      "A clean frontend architecture improves productivity, scalability, and onboarding.",
      "I’ll walk through my folder structure, component grouping, and state management choices.",
      "This is the architecture I use in real world production apps.",
    ],
  },

  "motion-in-ui-design": {
    title: "The Power of Motion in UI Design",
    date: "2025-01-10",
    content: [
      "Motion is not decoration — it’s communication.",
      "With Framer Motion, you can bring clarity and delight to interfaces effortlessly.",
      "Let’s explore how I use subtle, meaningful animations to elevate UI interactions.",
    ],
  },
};

export default function BlogDetailPage() {
  const { slug } = useParams();
  const data = blogData[slug as string];

  if (!data) {
    return (
      <main className="text-white bg-black min-h-screen flex justify-center items-center">
        <p className="text-neutral-400">Blog post not found.</p>
      </main>
    );
  }

  return (
    <main className="bg-black text-white min-h-screen">

      <section className="max-w-4xl mx-auto px-6 py-28">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-4xl md:text-5xl font-bold"
        >
          {data.title}
        </motion.h1>

        <p className="text-neutral-400 mt-4 text-sm">
          {new Date(data.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        {/* Blog Content */}
        <div className="mt-10 space-y-6 text-neutral-300 leading-relaxed text-lg">
          {data.content.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </section>

    </main>
  );
}
