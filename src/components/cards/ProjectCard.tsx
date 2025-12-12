"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tech: string[];
  link?: string;
}

export default function ProjectCard({ title, description, image, tech, link }: ProjectCardProps) {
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
        <p className="text-neutral-400 mt-2 text-sm leading-relaxed">{description}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {tech.map((t) => (
            <span key={t} className="px-3 py-1 text-xs rounded-full bg-white/10 text-neutral-200">
              {t}
            </span>
          ))}
        </div>

        {link && (
          <a href={link} target="_blank">
            <Button variant="primary" size="sm" className="mt-5">
              View Project →
            </Button>
          </a>
        )}
      </div>
    </motion.div>
  );
}
