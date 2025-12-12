"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { RegisterSchema } from "@/lib/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "@/lib/supabase";
import Button from "@/components/ui/Button";
import Link from "next/link";

type RegisterForm = z.infer<typeof RegisterSchema>;

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterForm>({
    resolver: zodResolver(RegisterSchema),
  });

  async function onSubmit(data: RegisterForm) {
    await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { name: data.name },
      },
    });
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-center">Create Account</h1>
      <p className="text-neutral-400 text-center mt-2">
        Join the platform in a few clicks
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">

        {/* Name */}
        <div>
          <label className="text-sm text-neutral-300">Full Name</label>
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
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="text-sm text-neutral-300">Password</label>
          <input
            {...register("password")}
            type="password"
            className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg"
            placeholder="••••••••"
          />
          {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>}
        </div>

        <Button disabled={isSubmitting} variant="primary" size="lg" className="w-full">
          {isSubmitting ? "Creating Account..." : "Create Account →"}
        </Button>
      </form>

      <p className="text-center text-sm text-neutral-400 mt-6">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
