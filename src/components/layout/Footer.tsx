// src/components/footer/Footer.tsx
import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-white/6 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-black">S</div>
          <div className="text-sm text-neutral-300">Shreya — Frontend Developer</div>
        </div>

        <div className="text-sm text-neutral-400">© {new Date().getFullYear()} Shreya. All rights reserved.</div>

        <div className="flex gap-3">
          <a href="mailto:you@example.com" className="text-neutral-300 hover:text-white">you@example.com</a>
          <a href="#" className="text-neutral-300 hover:text-white">GitHub</a>
          <a href="#" className="text-neutral-300 hover:text-white">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
