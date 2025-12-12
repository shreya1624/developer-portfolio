// src/app/(site)/page.tsx

import React from "react";
// Sections
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import ContactForm from "@/components/sections/ContactForm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      <Navbar/>

      {/* Hero */}
      <Hero />

      {/* Features Section */}
      <Features />

      {/* Projects Section */}
      <Projects />

      {/* Skills Section */}
      <Skills />

      {/* Experience Section */}
      <Experience />

      {/* Contact Section */}
      <ContactForm />

      <Footer/>

    </main>
  );
}
