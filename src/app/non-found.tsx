// src/app/not-found.tsx

"use client";

import React from "react";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col">

      <section className="flex-1 flex items-center justify-center px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-lg"
        >
          {/* Animated 404 */}
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-7xl font-extrabold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent"
          >
            404
          </motion.h1>

          <p className="text-neutral-400 text-lg mt-4">
            Oops! The page you’re looking for doesn’t exist.
          </p>

          <p className="text-neutral-500 mt-2 text-sm">
            It may have been moved or deleted.
          </p>

          <Link href="/">
            <Button variant="primary" size="lg" className="mt-8">
              Go Home →
            </Button>
          </Link>
        </motion.div>
      </section>

    </main>
  );
}
