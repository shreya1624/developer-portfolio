"use client";

import { motion } from "framer-motion";
import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale } from "chart.js";
import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

Chart.register(BarElement, CategoryScale, LinearScale);

// SUPABASE CLIENT
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    caseStudies: 0,
    messages: 0,
  });

  const [messages, setMessages] = useState<any[]>([]);

  // Fetch real data from Supabase + Contact API
  useEffect(() => {
    async function loadData() {
      const { data: projectData } = await supabase.from("projects").select("*");
      const { data: caseStudyData } = await supabase.from("case_studies").select("*");

      const res = await fetch("/api/contact");
      const apiMessages = await res.json();

      setStats({
        totalProjects: projectData?.length || 0,
        caseStudies: caseStudyData?.length || 0,
        messages: apiMessages?.length || 0,
      });

      setMessages(apiMessages || []);
    }

    loadData();
  }, []);

  // CHART DATA
  const chartData = {
    labels: ["Projects", "Case Studies", "Messages"],
    datasets: [
      {
        label: "Overview",
        data: [stats.totalProjects, stats.caseStudies, stats.messages],
        backgroundColor: ["#22D3EE", "#6366F1", "#10B981"],
      },
    ],
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">Overview</h1>
        <p className="text-neutral-400 mt-2">
          Your activity summary and insights
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Projects", value: stats.totalProjects },
          { label: "Case Studies", value: stats.caseStudies },
          { label: "Messages", value: stats.messages },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl"
          >
            <p className="text-neutral-300 text-sm">{s.label}</p>
            <p className="text-4xl font-semibold mt-2">{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-black/40 border border-white/10 rounded-xl p-8 backdrop-blur-xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Analytics</h2>
        <Bar data={chartData} />
      </div>

      {/* Messages */}
      <div className="bg-black/40 border border-white/10 rounded-xl p-8 backdrop-blur-xl shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Recent Messages</h2>

        <div className="space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 bg-white/5 border border-white/10 rounded-lg"
            >
              <p className="font-medium">{msg.name}</p>
              <p className="text-neutral-400 text-sm">{msg.email}</p>
              <p className="mt-2 text-neutral-300">{msg.message}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
