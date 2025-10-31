"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mockWorkspaces } from "@/data/mock-data";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Route } from "next";

const navigation: Array<{ name: string; href: Route; icon: string }> = [
  { name: "Dashboard", href: "/", icon: "💎" },
  { name: "Kanban", href: "/board", icon: "🗂️" },
  { name: "Calendar", href: "/calendar", icon: "📅" },
  { name: "Documents", href: "/documents", icon: "📚" }
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="glass-panel fixed left-6 top-6 hidden h-[calc(100vh-3rem)] w-64 flex-col rounded-3xl p-6 lg:flex">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-2xl shadow-glow">
          ✨
        </div>
        <div>
          <p className="text-sm uppercase tracking-widest text-slate-400">Workspace</p>
          <p className="text-lg font-semibold text-slate-100">Aurora Tasks</p>
        </div>
      </div>

      <div className="mt-10 space-y-2">
        {navigation.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                active ? "text-primary-100" : "text-slate-400 hover:text-slate-200"
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 -z-10 rounded-2xl bg-primary-500/20 shadow-glow"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span>{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="mt-8 flex-1 overflow-hidden">
        <p className="mb-3 text-xs uppercase tracking-widest text-slate-500">Spaces</p>
        <div className="space-y-3 overflow-y-auto pr-2">
          {mockWorkspaces.map((workspace) => (
            <div key={workspace.id} className="gradient-border rounded-2xl bg-slate-900/60 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xl">{workspace.emoji}</span>
                <span className="text-xs uppercase tracking-wider text-slate-500">
                  {workspace.members.length} members
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-100">{workspace.name}</p>
              <p className="text-xs text-slate-400">{workspace.description}</p>
              <div className="mt-4 flex -space-x-2">
                {workspace.members.map((member) => (
                  <div
                    key={member}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/80 bg-slate-800 text-xs text-slate-200"
                  >
                    {member.slice(0, 2).toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-to-br from-primary-500/20 via-emerald-500/10 to-slate-900 p-5 text-sm text-slate-300">
        <p className="font-semibold text-primary-200">Focus Mode</p>
        <p className="mt-2 text-xs text-slate-400">
          Activate spatial soundscapes and mindful timers to flow through deep work.
        </p>
        <button className="mt-4 w-full rounded-xl bg-primary-500/90 py-2 text-xs font-semibold text-slate-900 shadow-glow transition hover:bg-primary-400">
          Enter Studio
        </button>
      </div>
    </aside>
  );
};
