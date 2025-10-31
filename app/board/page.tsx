"use client";

import { KanbanBoard } from "@/components/kanban-board";
import { useTasks } from "@/components/task-context";
import { FilterIcon } from "lucide-react";
import { type TaskStatus } from "@/data/mock-data";

type StatusFilter = TaskStatus | "All";

const filters: Array<{ label: string; value: StatusFilter }> = [
  { label: "All", value: "All" },
  { label: "Backlog", value: "Backlog" },
  { label: "In Progress", value: "In Progress" },
  { label: "Review", value: "Review" },
  { label: "Completed", value: "Completed" }
];

const BoardPage = () => {
  const { statusFilter, setStatusFilter } = useTasks();

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Active mission</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-100">Aurora buildstream</h1>
          <p className="text-sm text-slate-400">
            Drag cards across phases, automate rituals, and keep your crew in sync.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-slate-800/70 bg-slate-950/60 px-4 py-2 text-xs text-slate-400">
          <FilterIcon className="h-4 w-4" />
          <span className="uppercase tracking-[0.3em]">Status</span>
          <div className="flex items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setStatusFilter(filter.value)}
                className={`rounded-xl px-3 py-1 transition ${
                  statusFilter === filter.value
                    ? "bg-primary-500/20 text-primary-100"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <KanbanBoard />
    </div>
  );
};

export default BoardPage;
