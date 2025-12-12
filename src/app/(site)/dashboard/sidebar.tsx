"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Sidebar() {
  const { data: session } = useSession();

  const user = session?.user;

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-64 border-r border-white/10 bg-black/40 backdrop-blur-xl p-6 flex flex-col"
    >
      {/* User section */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-black font-bold">
          {user?.name?.[0] ?? "?"}
        </div>
        <div>
          <p className="font-semibold text-white">{user?.name}</p>
          <p className="text-neutral-400 text-sm">{user?.email}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-4 text-sm">
        <SidebarLink href="/dashboard">🏠 Overview</SidebarLink>
        <SidebarLink href="/dashboard/messages">💬 Messages</SidebarLink>
        <SidebarLink href="/dashboard/projects">📁 Projects</SidebarLink>
        <SidebarLink href="/dashboard/stats">📊 Analytics</SidebarLink>
        <SidebarLink href="/dashboard/settings">⚙️ Settings</SidebarLink>
      </nav>

      <div className="mt-auto pt-4 border-t border-white/10 text-neutral-400 text-xs">
        © {new Date().getFullYear()} Shreya
      </div>
    </motion.aside>
  );
}

function SidebarLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block py-2 px-3 rounded-lg hover:bg-white/10 transition"
    >
      {children}
    </Link>
  );
}
