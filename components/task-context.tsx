"use client";

import { createContext, useContext, useMemo, useReducer, useState } from "react";
import { mockTasks, type Task, type TaskStatus } from "@/data/mock-data";
import { nanoid } from "nanoid";

type TaskAction =
  | { type: "add"; payload: Omit<Task, "id"> }
  | { type: "update"; payload: Task }
  | { type: "move"; payload: { id: string; status: TaskStatus } }
  | { type: "toggleFavorite"; payload: { id: string } };

const TaskStateContext = createContext<{
  tasks: Task[];
  filteredTasks: Task[];
  statusFilter: TaskStatus | "All";
  searchTerm: string;
  setStatusFilter: (status: TaskStatus | "All") => void;
  setSearchTerm: (value: string) => void;
  dispatch: React.Dispatch<TaskAction>;
}>({
  tasks: [],
  filteredTasks: [],
  statusFilter: "All",
  searchTerm: "",
  setStatusFilter: () => undefined,
  setSearchTerm: () => undefined,
  dispatch: () => undefined
});

const reducer = (state: Task[], action: TaskAction): Task[] => {
  switch (action.type) {
    case "add":
      return [...state, { ...action.payload, id: nanoid() }];
    case "update":
      return state.map((task) => (task.id === action.payload.id ? action.payload : task));
    case "move":
      return state.map((task) =>
        task.id === action.payload.id ? { ...task, status: action.payload.status } : task
      );
    case "toggleFavorite":
      return state.map((task) =>
        task.id === action.payload.id ? { ...task, favorite: !task.favorite } : task
      );
    default:
      return state;
  }
};

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, dispatch] = useReducer(reducer, mockTasks);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = statusFilter === "All" || task.status === statusFilter;
      const matchesSearch =
        !searchTerm.length ||
        `${task.title} ${task.description} ${task.tags.join(" ")}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [searchTerm, statusFilter, tasks]);

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      statusFilter,
      searchTerm,
      setStatusFilter,
      setSearchTerm,
      dispatch
    }),
    [dispatch, filteredTasks, searchTerm, statusFilter, tasks]
  );

  return <TaskStateContext.Provider value={value}>{children}</TaskStateContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskStateContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
};
