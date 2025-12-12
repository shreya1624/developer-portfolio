import React from "react";
import Sidebar from "./sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-[#0A0A0A] text-white">
      <Sidebar />

      <main className="flex-1 px-8 py-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
