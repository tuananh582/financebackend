"use client";

import { useMemo } from "react";
import { useTasks } from "@/components/task-context";
import { CalendarIcon, ClockIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const getMonthMatrix = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1);
  const start = new Date(firstDay);
  start.setDate(firstDay.getDate() - firstDay.getDay());

  const weeks = [] as Array<{ date: Date; currentMonth: boolean }>;
  for (let i = 0; i < 42; i += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    weeks.push({
      date,
      currentMonth: date.getMonth() === month
    });
  }
  return weeks;
};

const CalendarPage = () => {
  const { tasks } = useTasks();
  const today = new Date();
  const matrix = useMemo(() => getMonthMatrix(today.getFullYear(), today.getMonth()), [today]);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Temporal view</p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-100">Mission cadence</h1>
          <p className="text-sm text-slate-400">
            Plot initiatives across time, align rituals, and share a single source of truth.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-primary-500/30 bg-primary-500/10 px-4 py-2 text-xs text-primary-200 shadow-glow">
          <CalendarIcon className="h-4 w-4" />
          {today.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="glass-panel rounded-3xl p-6">
          <div className="grid grid-cols-7 gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
            {"Sun Mon Tue Wed Thu Fri Sat".split(" ").map((day) => (
              <div key={day} className="text-center">
                {day}
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-7 gap-2">
            {matrix.map(({ date, currentMonth }) => {
              const dayTasks = tasks.filter((task) => task.dueDate === date.toISOString().slice(0, 10));
              const isToday = date.toDateString() === today.toDateString();
              return (
                <div
                  key={date.toISOString()}
                  className={cn(
                    "relative min-h-[100px] rounded-2xl border border-slate-800/60 bg-slate-950/40 p-3 text-xs text-slate-400 transition",
                    isToday && "border-primary-500/50 text-primary-100 shadow-glow",
                    !currentMonth && "opacity-50"
                  )}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span>{date.getDate()}</span>
                    {dayTasks.length > 0 && (
                      <span className="rounded-lg bg-primary-500/20 px-2 py-0.5 text-[10px] font-semibold text-primary-200">
                        {dayTasks.length}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 space-y-1">
                    {dayTasks.slice(0, 2).map((task) => (
                      <div
                        key={task.id}
                        className="rounded-xl border border-primary-500/20 bg-primary-500/10 px-2 py-1 text-[10px] font-semibold text-primary-100"
                      >
                        {task.title}
                      </div>
                    ))}
                    {dayTasks.length > 2 && (
                      <p className="text-[10px] text-slate-500">+{dayTasks.length - 2} more</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Upcoming rituals</h3>
            <div className="mt-4 space-y-4">
              {tasks.slice(0, 5).map((task) => (
                <div key={task.id} className="flex items-center gap-3 rounded-2xl border border-slate-800/60 bg-slate-950/50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-lg text-primary-200">
                    {task.tags[0]?.[0] ?? "T"}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-100">{task.title}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(task.dueDate).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "short",
                        day: "numeric"
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-slate-800/60 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-slate-500">
                    <ClockIcon className="h-4 w-4" />
                    {task.points} pts
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Journey map</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-300">
              {[
                "Discover", "Design", "Develop", "Deploy"
              ].map((phase, index) => (
                <div key={phase} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-primary-500/30 bg-primary-500/10 text-xs font-semibold text-primary-100">
                    {index + 1}
                  </div>
                  <div className="flex-1 rounded-2xl border border-slate-800/60 bg-slate-950/50 px-4 py-3">
                    <p className="font-medium text-slate-100">{phase}</p>
                    <p className="text-xs text-slate-500">
                      {index === 0 && "Align rituals and set intentions"}
                      {index === 1 && "Craft interface narratives"}
                      {index === 2 && "Synchronize automation"}
                      {index === 3 && "Celebrate launch moments"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CalendarPage;
