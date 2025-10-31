"use client";

import { motion } from "framer-motion";
import { FlagIcon, MessageCircleIcon, StarIcon } from "lucide-react";
import { type Task } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import { useTasks } from "@/components/task-context";

const priorityColors: Record<Task["priority"], string> = {
  Low: "text-teal-300",
  Medium: "text-amber-300",
  High: "text-orange-400",
  Urgent: "text-red-400"
};

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  const { dispatch } = useTasks();

  return (
    <motion.article
      layout
      whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group gradient-border relative flex flex-col rounded-3xl border border-slate-800/50 bg-slate-900/70 p-5 shadow-card"
    >
      <button
        onClick={() => dispatch({ type: "toggleFavorite", payload: { id: task.id } })}
        className={cn(
          "absolute right-4 top-4 rounded-full border border-slate-700/60 bg-slate-900/70 p-2 transition",
          task.favorite ? "text-primary-300" : "text-slate-500 hover:text-primary-200"
        )}
      >
        <StarIcon className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-500/10 text-lg text-primary-200">
          {task.tags[0]?.[0] ?? "T"}
        </span>
        <div>
          <h3 className="text-base font-semibold text-slate-100">{task.title}</h3>
          <p className="text-xs uppercase tracking-widest text-slate-500">{task.status}</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-300 line-clamp-3">{task.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
        {task.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-slate-700/80 px-3 py-1">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <FlagIcon className={cn("h-4 w-4", priorityColors[task.priority])} />
          <span>{task.priority}</span>
          <span>•</span>
          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/70 bg-slate-800 text-[10px] font-semibold text-primary-200">
              {task.assignedTo.slice(0, 2)}
            </div>
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <MessageCircleIcon className="h-4 w-4" />
            {task.comments.length}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
