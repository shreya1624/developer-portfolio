// src/app/(auth)/layout.tsx

import React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="bg-black text-white min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-xl shadow-xl">
        {children}
      </div>
    </main>
  );
}


