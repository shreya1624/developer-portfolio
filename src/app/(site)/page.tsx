// src/app/(site)/page.tsx
import React from "react";
import Hero from "@/components/sections/Hero";
import SectionHeader from "@/components/ui/SectionHeader";
import ProjectCard from "@/components/cards/ProjectCard";

export default function HomePage() {
  const dummyProjects = [
    {
      id: "p1",
      title: "Budgeting App (Splitwise style)",
      summary: "Real-time group expenses with nice UX.",
      description: "Real-time group expenses with nice UX.",
      tech: ["Next.js", "Tailwind", "Supabase"],
      image: "/assets/projects/project-1.jpg",
    },
    {
      id: "p2",
      title: "Admin Dashboard",
      summary: "Charts, filters and auth-protected routes.",
      description: "Charts, filters and auth-protected routes.",
      tech: ["React", "Chart.js", "Framer Motion"],
      image: "/assets/projects/project-2.jpg",
    },
  ];

  return (
    <>
      <Hero />
      <section className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeader title="Featured projects" subtitle="Selected work — case studies coming soon" />
        <div className="mt-8 grid gap-6 grid-cols-1 md:grid-cols-2">
          {dummyProjects.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeader title="About me" subtitle="5+ years building polished frontends" />
        <p className="mt-4 text-neutral-300">
          I'm a frontend engineer focused on performance, accessibility and delightful UI. I build production-ready apps with Next.js, Tailwind and modern tooling.
        </p>
      </section>
    </>
  );
}
