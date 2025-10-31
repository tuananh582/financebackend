"use client";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent
} from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { useMemo, useState } from "react";
import { TaskCard } from "@/components/task-card";
import { useTasks } from "@/components/task-context";
import { TaskColumn } from "@/components/task-column";
import { type TaskStatus } from "@/data/mock-data";

const columns: Array<{ id: TaskStatus; name: string; accent: string }> = [
  { id: "Backlog", name: "Backlog", accent: "border-slate-700/70" },
  { id: "In Progress", name: "In Progress", accent: "border-primary-500/40" },
  { id: "Review", name: "In Review", accent: "border-amber-500/40" },
  { id: "Completed", name: "Completed", accent: "border-emerald-500/40" }
];

export const KanbanBoard = () => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    })
  );
  const { tasks, filteredTasks, dispatch, statusFilter } = useTasks();
  const [activeId, setActiveId] = useState<string | null>(null);

  const tasksByColumn = useMemo(() => {
    const entries = columns.map((column) => [column.id, [] as typeof tasks]);
    const map = Object.fromEntries(entries) as Record<TaskStatus, typeof tasks>;
    const source = statusFilter === "All" ? tasks : filteredTasks;
    source.forEach((task) => {
      map[task.status]?.push(task);
    });
    return map;
  }, [filteredTasks, statusFilter, tasks]);

  const handleDragStart = (event: DragStartEvent) => {
    if (event.active) {
      setActiveId(String(event.active.id));
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { over } = event;
    setActiveId(null);
    if (!over) return;
    const overId = String(over.id);
    const columnFromTask = columns.find((column) =>
      tasksByColumn[column.id].some((task) => task.id === overId)
    );
    const newStatus = columns.find((column) => column.id === overId)?.id ?? columnFromTask?.id;
    if (!newStatus) return;
    dispatch({ type: "move", payload: { id: String(event.active.id), status: newStatus } });
  };

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((column) => (
          <SortableContext
            key={column.id}
            items={tasksByColumn[column.id].map((task) => task.id)}
            strategy={rectSortingStrategy}
          >
            <TaskColumn
              column={column}
              tasks={tasksByColumn[column.id]}
              total={tasksByColumn[column.id].length}
              accent={column.accent}
            />
          </SortableContext>
        ))}
      </div>
      <DragOverlay>{activeId ? <TaskCard task={tasks.find((task) => task.id === activeId)!} /> : null}</DragOverlay>
    </DndContext>
  );
};
