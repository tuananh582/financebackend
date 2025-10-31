"use client";

import { useState } from "react";
import { mockDocuments } from "@/data/mock-data";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";
import { FileTextIcon } from "lucide-react";

const DocumentsPage = () => {
  const [activeDoc, setActiveDoc] = useState(mockDocuments[0]);

  return (
    <div className="grid gap-6 lg:grid-cols-[320px,1fr]">
      <aside className="glass-panel h-full rounded-3xl p-6">
        <h2 className="text-xs uppercase tracking-[0.3em] text-slate-500">Workspace docs</h2>
        <div className="mt-4 space-y-3">
          {mockDocuments.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setActiveDoc(doc)}
              className={cn(
                "flex w-full items-start gap-3 rounded-2xl border border-slate-800/60 bg-slate-950/40 p-4 text-left transition",
                activeDoc.id === doc.id ? "border-primary-500/40 text-primary-100" : "text-slate-300 hover:text-slate-100"
              )}
            >
              <span className="text-2xl">{doc.emoji}</span>
              <div>
                <p className="font-medium">{doc.title}</p>
                <p className="text-xs text-slate-500">Edited {doc.lastEdited}</p>
                <p className="mt-2 text-sm text-slate-400 line-clamp-2">{doc.excerpt}</p>
              </div>
            </button>
          ))}
        </div>
      </aside>

      <section className="glass-panel rounded-3xl p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-xl">
            {activeDoc.emoji}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Living document</p>
            <h1 className="text-2xl font-semibold text-slate-100">{activeDoc.title}</h1>
            <p className="text-xs text-slate-500">Last edited {activeDoc.lastEdited}</p>
          </div>
        </div>

        <motion.div
          key={activeDoc.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="prose prose-invert mt-8 max-w-none prose-h1:text-3xl prose-h2:text-2xl prose-p:text-slate-300"
        >
          <ReactMarkdown>{activeDoc.content}</ReactMarkdown>
        </motion.div>

        <div className="mt-10 rounded-3xl border border-primary-500/30 bg-primary-500/10 p-6 text-sm text-primary-100 shadow-glow">
          <div className="flex items-start gap-3">
            <FileTextIcon className="mt-1 h-5 w-5" />
            <div>
              <p className="font-semibold uppercase tracking-[0.3em]">Snapshots</p>
              <p className="mt-2 text-slate-200">
                Capture highlights from your doc as bite-sized knowledge cards. Future AI copilots will surface these when teammates need context.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DocumentsPage;
