// src/app/(site)/contact/page.tsx

"use client";

import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* Page Header */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-bold"
        >
          Let's Work Together
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-5 text-neutral-400 max-w-xl mx-auto text-lg"
        >
          Have a project in mind or want to collaborate? I’d love to hear from you.  
          Fill out the form or send me an email — I respond within 24 hours.
        </motion.p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-16">
        
        {/* LEFT SIDE – Details */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <SectionHeader
            title="Contact Details"
            subtitle="Reach me through any of the following"
          />

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-neutral-400 text-sm">Email</p>
              <p className="text-lg font-medium">youremail@example.com</p>
            </div>

            <div>
              <p className="text-neutral-400 text-sm">Location</p>
              <p className="text-lg font-medium">Mumbai, India</p>
            </div>

            <div>
              <p className="text-neutral-400 text-sm">Social</p>
              <div className="flex gap-4 mt-2">
                <a
                  href="#"
                  className="text-neutral-300 hover:text-white transition"
                >
                  GitHub
                </a>
                <a
                  href="#"
                  className="text-neutral-300 hover:text-white transition"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="text-neutral-300 hover:text-white transition"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE – Form */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="space-y-6 bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-xl"
        >
          <div>
            <label className="text-sm text-neutral-300">Your Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>

          <div>
            <label className="text-sm text-neutral-300">Email</label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>

          <div>
            <label className="text-sm text-neutral-300">Message</label>
            <textarea
              placeholder="Tell me a bit about your project..."
              className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white h-32 placeholder:text-neutral-500 focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
            />
          </div>

          <Button variant="primary" size="lg" className="w-full">
            Send Message →
          </Button>
        </motion.form>
      </section>

    </main>
  );
}
