"use client";

import { useDroppable } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { TaskCard } from "@/components/task-card";
import { useTasks } from "@/components/task-context";
import { type Task } from "@/data/mock-data";

interface TaskColumnProps {
  column: { id: Task["status"]; name: string };
  tasks: Task[];
  total: number;
  accent: string;
}

const SortableTask = ({ task }: { task: Task }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1
      }}
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing"
    >
      <TaskCard task={task} />
    </div>
  );
};

export const TaskColumn = ({ column, tasks, total, accent }: TaskColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const { dispatch } = useTasks();
  const [draft, setDraft] = useState("");

  return (
    <section
      ref={setNodeRef}
      className={`glass-panel flex h-full flex-col rounded-3xl border ${accent} bg-slate-950/40 p-5 transition ${
        isOver ? "border-primary-500/60 shadow-glow" : ""
      }`}
    >
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">{column.name}</h2>
          <p className="text-xs uppercase tracking-widest text-slate-500">{total} items</p>
        </div>
        <button
          onClick={() => {
            if (!draft.trim()) return;
            dispatch({
              type: "add",
              payload: {
                title: draft,
                description: "Captured from quick add panel.",
                status: column.id,
                tags: ["Quick"],
                priority: "Medium",
                dueDate: new Date().toISOString().slice(0, 10),
                assignedTo: "Linh",
                points: 1,
                comments: []
              }
            });
            setDraft("");
          }}
          className="flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-primary-500/40 hover:text-primary-100"
        >
          <PlusIcon className="h-4 w-4" />
          Add card
        </button>
      </header>

      <div className="mt-4 rounded-2xl border border-slate-800/60 bg-slate-950/40 p-3">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Quick add"
          className="w-full rounded-xl border border-slate-800/70 bg-transparent px-3 py-2 text-xs text-slate-300 outline-none focus:border-primary-500/40"
        />
      </div>

      <div className="mt-4 space-y-4">
        {tasks.map((task) => (
          <SortableTask key={task.id} task={task} />
        ))}
      </div>
    </section>
  );
};
