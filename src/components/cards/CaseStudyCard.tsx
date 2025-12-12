"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

interface CaseStudyCardProps {
  title: string;
  outcome: string;
  image: string;
  metrics?: string[];
  slug: string;
}

export default function CaseStudyCard({ title, outcome, image, metrics, slug }: CaseStudyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-white/3 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl shadow-xl"
    >
      <div className="h-48 w-full bg-neutral-900 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold">{title}</h3>

        <p className="text-neutral-300 mt-2 text-sm leading-relaxed">{outcome}</p>

        {metrics && (
          <ul className="mt-4 space-y-1">
            {metrics.map((m) => (
              <li key={m} className="text-xs text-primary/80">
                • {m}
              </li>
            ))}
          </ul>
        )}

        <a href={`/case-studies/${slug}`}>
          <Button variant="primary" size="sm" className="mt-5">
            Read Case Study →
          </Button>
        </a>
      </div>
    </motion.div>
  );
}
