// src/components/cards/ProjectCard.tsx
import React from "react";

type Props = {
  id: string;
  title: string;
  summary: string;
  tech: string[];
  image?: string;
};

export default function ProjectCard({ title, summary, tech, image }: Props) {
  return (
    <article className="bg-surface rounded-2xl border border-border p-4 hover:shadow-xl transition-shadow">
      <div className="h-40 w-full rounded-lg overflow-hidden bg-neutral-800">
        {image ? <img src={image} alt={title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-neutral-500">No image</div>}
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-neutral-400 mt-2 text-sm">{summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tech.map((t) => (
            <span key={t} className="text-xs px-2 py-1 bg-white/5 rounded-full">{t}</span>
          ))}
        </div>

        <div className="mt-4 flex gap-3">
          <a className="text-sm underline" href="#">Live</a>
          <a className="text-sm underline" href="#">Code</a>
        </div>
      </div>
    </article>
  );
}
