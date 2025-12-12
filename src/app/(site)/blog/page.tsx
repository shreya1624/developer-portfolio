"use client";

import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { motion } from "framer-motion";
import Link from "next/link";

const blogs = [
  {
    title: "Improving Web Performance – A Practical Guide",
    excerpt:
      "A breakdown of real techniques I use to improve page speed, LCP, and user experience.",
    slug: "web-performance-guide",
    date: "2025-02-01",
  },
  {
    title: "How I Build Modern Frontend Architecture",
    excerpt:
      "From clean folder structures to scalable UI components — here’s my approach.",
    slug: "modern-frontend-architecture",
    date: "2025-01-20",
  },
  {
    title: "The Power of Motion in UI Design",
    excerpt:
      "Why animations matter, how to use them tastefully, and how they improve UX.",
    slug: "motion-in-ui-design",
    date: "2025-01-10",
  },
];

export default function BlogListing() {
  return (
    <main className="bg-black text-white min-h-screen">

      <section className="max-w-6xl mx-auto px-6 py-24">
        <SectionHeader
          title="Blog"
          subtitle="Thoughts, breakdowns, and things I've learned along the way"
        />

        <div className="mt-14 grid gap-10">
          {blogs.map((blog, i) => (
            <Link key={i} href={`/blog/${blog.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition backdrop-blur"
              >
                <p className="text-sm text-neutral-400">
                  {new Date(blog.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>

                <h3 className="text-2xl mt-2 font-semibold">{blog.title}</h3>
                <p className="text-neutral-400 mt-2 text-sm leading-relaxed">
                  {blog.excerpt}
                </p>

                <p className="mt-4 text-primary text-sm font-medium">
                  Read more →
                </p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}
