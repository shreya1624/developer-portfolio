"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ContactSchema } from "@/lib/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

type ContactFormData = z.infer<typeof ContactSchema>;

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(ContactSchema),
  });

  function submit(data: ContactFormData) {
    console.log("Message Submitted:", data);
  }

  return (
    <section className="py-24 max-w-3xl mx-auto px-6">
      <SectionHeader title="Let's Connect" subtitle="Have a project or idea? Let's talk." />

      <form onSubmit={handleSubmit(submit)} className="space-y-6 mt-10">

        {/* Name */}
        <div>
          <label className="text-sm text-neutral-300">Your Name</label>
          <input
            {...register("name")}
            className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg"
            placeholder="John Doe"
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="text-sm text-neutral-300">Email</label>
          <input
            {...register("email")}
            type="email"
            className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg"
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Message */}
        <div>
          <label className="text-sm text-neutral-300">Message</label>
          <textarea
            {...register("message")}
            className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg h-32 resize-none"
            placeholder="Tell me about your project..."
          />
          {errors.message && (
            <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        <Button variant="primary" size="lg">
          {isSubmitting ? "Sending..." : "Send Message →"}
        </Button>
      </form>
    </section>
  );
}
