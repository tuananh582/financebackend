"use client";

import { motion } from "framer-motion";
import { ActivityIcon, FlameIcon, LayoutDashboardIcon, ListChecksIcon } from "lucide-react";
import { TaskCard } from "@/components/task-card";
import { useTasks } from "@/components/task-context";
import { mockDocuments } from "@/data/mock-data";
import Link from "next/link";
import type { Route } from "next";

const heroStats = [
  { label: "Flow Time", value: "3h 42m", trend: "+18%" },
  { label: "Focus Score", value: "92", trend: "+6" },
  { label: "Ship Velocity", value: "24 pts", trend: "+12%" }
];

const quickLinks: Array<{
  title: string;
  href: Route;
  icon: React.ReactNode;
  description: string;
}> = [
  {
    title: "Open Kanban",
    href: "/board",
    icon: <LayoutDashboardIcon className="h-4 w-4" />,
    description: "Swimlanes, automations, and progress heatmaps"
  },
  {
    title: "Review timeline",
    href: "/calendar",
    icon: <ActivityIcon className="h-4 w-4" />,
    description: "See cycles, milestones, and dependencies"
  },
  {
    title: "Meeting notes",
    href: "/documents",
    icon: <ListChecksIcon className="h-4 w-4" />,
    description: "Centralized documentation for rituals"
  }
];

const Dashboard = () => {
  const { tasks } = useTasks();
  const spotlight = tasks.filter((task) => task.favorite).slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[3rem] border border-white/5 bg-gradient-to-br from-slate-900/80 via-slate-950 to-slate-950 px-8 py-12 shadow-card">
        <motion.div
          className="absolute right-16 top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-[3rem] bg-primary-500/20 blur-3xl lg:block"
          animate={{
            y: [0, -12, 0],
            rotate: [0, 8, -6, 0]
          }}
          transition={{ repeat: Infinity, duration: 20 }}
        />
        <div className="grid gap-12 lg:grid-cols-[1.3fr,1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary-500/40 bg-primary-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary-200">
              <FlameIcon className="h-4 w-4" />
              Aurora Rituals
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-100 sm:text-5xl">
              Orchestrate work with a serene, spatial command center.
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-300">
              Design deep work rituals, coordinate cross-team missions, and bring a little cosmic wonder to every sprint.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-xs">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 rounded-2xl border border-slate-800/70 bg-slate-950/60 px-4 py-3 text-slate-300 transition hover:border-primary-400 hover:text-primary-100"
                >
                  {link.icon}
                  <div>
                    <p className="font-semibold">{link.title}</p>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500">{link.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="glass-panel relative rounded-3xl border border-primary-500/20 bg-slate-900/40 p-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Today&apos;s momentum</span>
              <span>Team Aurora</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-800/60 bg-slate-950/40 p-4">
                  <p className="text-xs uppercase tracking-widest text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-100">{stat.value}</p>
                  <p className="text-xs text-primary-300">{stat.trend}</p>
                </div>
              ))}
            </div>
            <motion.div
              className="absolute -bottom-16 right-10 hidden h-40 w-40 rounded-3xl bg-primary-500/10 shadow-glow lg:block"
              animate={{ rotateX: [0, 25, 0], rotateY: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 12 }}
            />
          </div>
        </div>
      </section>

      <section>
        <header className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-100">Spotlight tasks</h2>
          <Link
            href="/board"
            className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-300 hover:text-primary-100"
          >
            View all
          </Link>
        </header>
        <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {spotlight.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Rhythm Timeline</h3>
          <p className="mt-2 text-xs text-slate-400">
            A bird&apos;s-eye view of the rituals and reviews unfolding this week.
          </p>
          <div className="mt-6 space-y-4">
            {tasks.slice(0, 4).map((task) => (
              <div key={task.id} className="flex items-center gap-4 rounded-2xl border border-slate-800/60 bg-slate-950/50 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-lg">
                  {task.tags[0]?.[0] ?? "T"}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-100">{task.title}</p>
                  <p className="text-xs text-slate-500">Due {new Date(task.dueDate).toLocaleDateString()}</p>
                </div>
                <div className="rounded-xl border border-slate-800/60 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-slate-500">
                  {task.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Living Docs</h3>
          <div className="mt-5 space-y-4">
            {mockDocuments.map((doc) => (
              <Link
                key={doc.id}
                href="/documents"
                className="flex items-start gap-4 rounded-2xl border border-slate-800/60 bg-slate-950/50 p-4 transition hover:border-primary-500/40 hover:bg-slate-900"
              >
                <span className="text-2xl">{doc.emoji}</span>
                <div className="flex-1">
                  <p className="font-medium text-slate-100">{doc.title}</p>
                  <p className="text-xs text-slate-400">Updated {doc.lastEdited}</p>
                  <p className="mt-2 text-sm text-slate-300 line-clamp-2">{doc.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
