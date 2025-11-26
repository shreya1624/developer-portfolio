// src/components/layout/Navbar.tsx
"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      className="w-full border-b border-border bg-black/60 backdrop-blur-sm"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          <span className="sr-only">Home</span>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold">
              S
            </div>
            <span>Shreya</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/projects" className="hover:underline">Projects</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
          <Link href="/case-studies" className="hover:underline">Case studies</Link>
        </nav>

        {/* Simple mobile menu button */}
        <div className="md:hidden">
          <MobileMenuButton />
        </div>
      </div>
    </motion.header>
  );
}

function MobileMenuButton() {
  // very small mobile nav placeholder
  return (
    <button
      aria-label="Open menu"
      className="p-2 rounded-md bg-white/5 hover:bg-white/10"
      onClick={() => alert("Mobile menu placeholder — add menu")}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
        <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    </button>
  );
}
