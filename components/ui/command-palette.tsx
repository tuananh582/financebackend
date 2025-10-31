"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useEffect } from "react";
import { type Task } from "@/data/mock-data";
import { useRouter } from "next/navigation";
import { useTasks } from "@/components/task-context";
import { CommandIcon, StarIcon } from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  results: Task[];
}

export const CommandPalette = ({ open, setOpen, results }: CommandPaletteProps) => {
  const router = useRouter();
  const { setSearchTerm } = useTasks();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-[999]" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 translate-y-8"
            enterTo="opacity-100 translate-y-0"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-4"
          >
            <Dialog.Panel className="mx-auto max-w-2xl transform overflow-hidden rounded-3xl border border-slate-700/60 bg-slate-900/90 shadow-2xl">
              <div className="flex items-center gap-3 border-b border-slate-800/70 px-5 py-4 text-sm text-slate-400">
                <CommandIcon className="h-4 w-4 text-primary-400" />
                Search and jump anywhere
                <span className="ml-auto rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-[10px] uppercase tracking-[0.35em] text-slate-400">
                  Esc
                </span>
              </div>

              <div className="max-h-[420px] divide-y divide-slate-800/60 overflow-y-auto">
                <div className="px-5 py-4">
                  <h4 className="text-xs uppercase tracking-[0.3em] text-slate-500">Suggested</h4>
                  <div className="mt-3 grid gap-3 text-sm">
                    <button
                      onClick={() => {
                        router.push("/board");
                        setOpen(false);
                      }}
                      className="flex items-center gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/70 px-4 py-3 text-left text-slate-200 transition hover:border-primary-500/30 hover:bg-slate-900"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-lg">🧭</span>
                      <div>
                        <p className="font-semibold text-slate-100">Navigate to Kanban board</p>
                        <p className="text-xs text-slate-500">View active cycles, swimlanes, and assignees</p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="px-5 py-4">
                  <h4 className="text-xs uppercase tracking-[0.3em] text-slate-500">Quick Capture</h4>
                  <form
                    className="mt-3 space-y-3"
                    onSubmit={(event) => {
                      event.preventDefault();
                      const formData = new FormData(event.currentTarget);
                      const title = formData.get("title")?.toString();
                      if (!title) return;
                      setSearchTerm(title);
                      setOpen(false);
                    }}
                  >
                    <input
                      name="title"
                      placeholder="Draft a thought..."
                      className="w-full rounded-2xl border border-slate-800/70 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none ring-primary-500/60 transition focus:border-primary-500/40 focus:ring"
                    />
                  </form>
                </div>

                <div className="px-5 py-4">
                  <h4 className="text-xs uppercase tracking-[0.3em] text-slate-500">Tasks</h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {results.length === 0 && (
                      <li className="rounded-2xl border border-slate-800/70 bg-slate-950/40 px-4 py-5 text-center text-xs text-slate-500">
                        No tasks found. Try a different phrase.
                      </li>
                    )}
                    {results.map((task) => (
                      <li
                        key={task.id}
                        className="flex items-start gap-3 rounded-2xl border border-slate-800/70 bg-slate-900/60 p-4 transition hover:border-primary-500/40 hover:bg-slate-900"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-500/10 text-sm">
                          {task.tags[0]?.slice(0, 2) ?? "TK"}
                        </span>
                        <div className="flex-1">
                          <p className="font-medium text-slate-100">{task.title}</p>
                          <p className="text-xs text-slate-400 line-clamp-2">{task.description}</p>
                          <div className="mt-2 flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-500">
                            <span>{task.status}</span>
                            <span>•</span>
                            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        {task.favorite && <StarIcon className="h-4 w-4 text-primary-400" />}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};
