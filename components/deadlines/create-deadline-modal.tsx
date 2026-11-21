"use client";

import React, { useState } from "react";
import { X, CalendarCheck, Sparkles, AlertCircle } from "lucide-react";
import { Deadline, DeadlinePriority } from "@/types/database.types";
import { useSound } from "@/hooks/use-sound";

interface CreateDeadlineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newDeadline: Deadline) => void;
}

export function CreateDeadlineModal({ isOpen, onClose, onSuccess }: CreateDeadlineModalProps) {
  const { playSuccess, playError } = useSound();

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0]
  );
  const [priority, setPriority] = useState<DeadlinePriority>("High");
  const [category, setCategory] = useState<"Assignment" | "Exam" | "Hackathon" | "Project" | "Other">("Assignment");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      playError();
      setErrorMsg("Please enter a title for this deadline.");
      return;
    }

    playSuccess();

    const newDeadline: Deadline = {
      id: `dead-${Date.now()}`,
      user_id: "usr-demo-aarav",
      title,
      due_date: new Date(dueDate).toISOString(),
      priority,
      category,
      is_completed: false,
      created_at: new Date().toISOString(),
    };

    onSuccess(newDeadline);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-3xl bg-surface border border-surface-border p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-foreground">Add Personal Deadline</h3>
              <p className="text-[11px] text-foreground-secondary">
                Track lab assignments, sessional tests, or hackathons
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Task / Deadline Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Operating Systems Lab 4 Submission"
              required
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-foreground">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                <option value="Assignment">Assignment</option>
                <option value="Exam">Exam</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Project">Project</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-foreground">Priority Level</label>
            <div className="grid grid-cols-4 gap-2">
              {(["Low", "Medium", "High", "Urgent"] as DeadlinePriority[]).map((p) => {
                const isSelected = priority === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`py-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                      isSelected
                        ? p === "Urgent"
                          ? "bg-red-500 text-white border-red-500"
                          : p === "High"
                          ? "bg-amber-500 text-white border-amber-500"
                          : p === "Medium"
                          ? "bg-primary text-white border-primary"
                          : "bg-slate-600 text-white border-slate-600"
                        : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-10 rounded-xl border border-surface-border text-foreground hover:bg-surface-subtle font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-10 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold shadow-md"
            >
              Save Deadline
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
