"use client";

import { useEffect, useState } from "react";
import { CommandPalette } from "@/components/ui/command-palette";
import { useTasks } from "@/components/task-context";
import { CalendarIcon, SearchIcon, SparklesIcon } from "lucide-react";

export const TopBar = () => {
  const { searchTerm, setSearchTerm, filteredTasks } = useTasks();
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit"
        }).format(now)
      );
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="glass-panel fixed left-0 right-0 top-0 z-50 flex h-20 items-center border-x-0 border-t-0 px-4 pl-72">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6">
        <div className="flex flex-1 items-center gap-4">
          <div className="hidden items-center gap-2 rounded-2xl border border-slate-800/60 bg-slate-900/60 px-4 py-2 text-xs text-slate-400 sm:flex">
            <CalendarIcon className="h-4 w-4" />
            <span>{new Date().toLocaleDateString("en-GB", { weekday: "long", month: "long", day: "numeric" })}</span>
            <span className="font-semibold text-primary-200">{time}</span>
          </div>
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <SearchIcon className="h-4 w-4" />
            </span>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search anything across tasks, docs, and people..."
              onFocus={() => setOpen(true)}
              className="w-full rounded-2xl border border-slate-800/60 bg-slate-900/70 py-3 pl-11 pr-16 text-sm text-slate-100 outline-none ring-primary-500/60 transition focus:border-primary-500/40 focus:ring"
            />
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg border border-slate-700 bg-slate-800/70 px-2 py-1 text-[10px] uppercase tracking-[0.3em] text-slate-400"
              onClick={() => setOpen(true)}
            >
              ⌘K
            </button>
          </div>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <button className="flex items-center gap-2 rounded-2xl border border-primary-500/30 bg-primary-500/10 px-4 py-2 text-xs font-semibold text-primary-100 shadow-glow transition hover:border-primary-400 hover:bg-primary-500/20">
            <SparklesIcon className="h-4 w-4" />
            AI Assist
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-800/70 text-sm font-semibold text-primary-200 shadow-inner">
            LV
          </div>
        </div>
      </div>
      <CommandPalette open={open} setOpen={setOpen} results={filteredTasks} />
    </header>
  );
};
