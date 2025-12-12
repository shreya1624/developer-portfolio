"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { LoginSchema } from "@/lib/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import Button from "@/components/ui/Button";
import Link from "next/link";

type LoginForm = z.infer<typeof LoginSchema>;

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
  });

  async function onSubmit(data: LoginForm) {
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: true,
      callbackUrl: "/",
    });
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-center">Welcome Back</h1>
      <p className="text-neutral-400 text-center mt-2">
        Log in to your account
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">

        {/* Email */}
        <div>
          <label className="text-sm text-neutral-300">Email</label>
          <input
            {...register("email")}
            type="email"
            className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
          )}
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
          {errors.password && (
            <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        <Button disabled={isSubmitting} variant="primary" size="lg" className="w-full">
          {isSubmitting ? "Logging in..." : "Login →"}
        </Button>
      </form>

      <p className="text-center text-sm text-neutral-400 mt-6">
        Don’t have an account?{" "}
        <Link href="/register" className="text-primary hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
