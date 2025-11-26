// src/components/layout/Footer.tsx
import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm text-neutral-400">© {new Date().getFullYear()} Shreya. Built with Next.js & Tailwind.</div>
        <div className="mt-4 md:mt-0 text-sm text-neutral-300">
          <a className="hover:underline" href="mailto:you@example.com">you@example.com</a>
        </div>
      </div>
    </footer>
  );
}
