// src/components/navbar/Navbar.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <header className="w-full sticky top-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/6">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Logo />
          <div className="leading-tight">
            <div className="text-lg font-bold">Shreya</div>
            <div className="text-xs text-neutral-400 -mt-0.5">Frontend developer</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink href="/projects">Projects</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/case-studies">Case Studies</NavLink>
          <NavLink href="/contact">Contact</NavLink>

          <a href="/assets/resume.pdf" className="text-sm text-neutral-200 hover:text-white">
            Resume
          </a>

          {/* Auth Logic */}
          {session ? (
            <button
              onClick={() => signOut()}
              className="text-neutral-200 hover:text-white text-sm"
            >
              Logout
            </button>
          ) : (
            <Link href="/login" className="text-neutral-200 hover:text-white text-sm">
              Login
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            aria-label="Toggle navigation"
            onClick={() => setOpen((s) => !s)}
            className="p-2 rounded-md bg-white/6 hover:bg-white/10"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/6"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              <MobileLink href="/projects" onClick={() => setOpen(false)}>
                Projects
              </MobileLink>

              <MobileLink href="/about" onClick={() => setOpen(false)}>
                About
              </MobileLink>

              <MobileLink href="/case-studies" onClick={() => setOpen(false)}>
                Case Studies
              </MobileLink>

              <MobileLink href="/contact" onClick={() => setOpen(false)}>
                Contact
              </MobileLink>

              {/* Auth actions (mobile) */}
              {session ? (
                <button
                  onClick={() => {
                    signOut();
                    setOpen(false);
                  }}
                  className="py-2 px-3 rounded-md bg-white/3 hover:bg-white/6 text-left text-neutral-200"
                >
                  Logout
                </button>
              ) : (
                <MobileLink href="/login" onClick={() => setOpen(false)}>
                  Login
                </MobileLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-neutral-200 hover:text-white">
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="py-2 px-3 rounded-md bg-white/3 hover:bg-white/6 text-neutral-200"
    >
      {children}
    </Link>
  );
}

function Logo() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-black font-bold">
      S
    </div>
  );
}
