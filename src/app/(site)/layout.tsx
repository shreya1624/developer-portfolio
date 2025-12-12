// src/app/(site)/layout.tsx
import React from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export const metadata = {
  title: "Shreya — Frontend Developer",
  description: "Frontend developer portfolio",
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
        <Navbar/>
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </div>
  );
}
