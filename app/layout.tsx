import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { TaskProvider } from "@/components/task-context";

export const metadata: Metadata = {
  title: "Aurora Tasks",
  description: "Notion-inspired workspace for managing tasks, documents, and timelines"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scrollbar-thin">
      <body className="min-h-screen bg-slate-950">
        <TaskProvider>
          <div className="relative flex min-h-screen">
            <div className="fixed inset-0 -z-10 opacity-60">
              <div className="absolute inset-0 matrix-lines" />
              <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-primary-500/30 blur-[160px]" />
              <div className="absolute left-1/3 bottom-10 h-64 w-64 rounded-full bg-teal-500/20 blur-[120px]" />
            </div>
            <Sidebar />
            <div className="ml-0 flex w-full flex-col lg:ml-72">
              <TopBar />
              <main className="flex-1 px-4 pb-8 pt-24 sm:px-8">
                <div className="mx-auto max-w-7xl">{children}</div>
              </main>
            </div>
          </div>
        </TaskProvider>
      </body>
    </html>
  );
}
