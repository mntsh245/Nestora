"use client";

import React, { useState, useEffect } from "react";
import {
  CalendarCheck,
  Plus,
  List,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Trash2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { INITIAL_DEADLINES } from "@/lib/mock-data";
import { Deadline, DeadlinePriority } from "@/types/database.types";
import { formatDate } from "@/lib/utils";
import { CreateDeadlineModal } from "@/components/deadlines/create-deadline-modal";
import { DeadlineCalendar } from "@/components/deadlines/deadline-calendar";
import { useSound } from "@/hooks/use-sound";

export default function DeadlinesPage() {
  const { playSuccess, playPop } = useSound();

  const [deadlines, setDeadlines] = useState<Deadline[]>(INITIAL_DEADLINES);
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [selectedPriority, setSelectedPriority] = useState<DeadlinePriority | "all">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load custom deadlines from localStorage if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("nestora_custom_deadlines");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setDeadlines((prev) => {
              const ids = new Set(prev.map((d) => d.id));
              const uniqueNew = parsed.filter((d: Deadline) => !ids.has(d.id));
              return [...uniqueNew, ...prev];
            });
          }
        } catch {}
      }
    }
  }, []);

  const handleToggleComplete = (id: string) => {
    setDeadlines((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          const nextState = !d.is_completed;
          if (nextState) {
            playSuccess();
          } else {
            playPop();
          }
          return { ...d, is_completed: nextState };
        }
        return d;
      })
    );
  };

  const handleDelete = (id: string) => {
    playPop();
    setDeadlines((prev) => prev.filter((d) => d.id !== id));
  };

  const handleCreateSuccess = (newDeadline: Deadline) => {
    setDeadlines([newDeadline, ...deadlines]);
  };

  const filteredDeadlines = deadlines.filter((d) => {
    if (selectedPriority !== "all" && d.priority !== selectedPriority) return false;
    return true;
  });

  const completedCount = deadlines.filter((d) => d.is_completed).length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary mb-2">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Personal Academic Tracker</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
            Deadlines & Milestones
          </h1>
          <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
            Stay on top of assignment cutoffs, sessional exams, and hackathon sprints.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playPop();
            setIsModalOpen(true);
          }}
          className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 shrink-0 transform hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add Deadline</span>
        </button>
      </div>

      {/* View Switcher & Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 glass-panel p-4 rounded-3xl border border-surface-border shadow-sm">
        {/* Toggle List / Calendar */}
        <div className="flex items-center gap-1 p-1 rounded-2xl bg-surface border border-surface-border">
          <button
            type="button"
            onClick={() => {
              playPop();
              setViewMode("list");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === "list"
                ? "bg-primary text-white shadow-sm"
                : "text-foreground-secondary hover:text-foreground"
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>List View</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playPop();
              setViewMode("calendar");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === "calendar"
                ? "bg-primary text-white shadow-sm"
                : "text-foreground-secondary hover:text-foreground"
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Calendar Grid</span>
          </button>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {(["all", "Urgent", "High", "Medium", "Low"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                playPop();
                setSelectedPriority(p);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                selectedPriority === p
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
              }`}
            >
              {p === "all" ? "All Priorities" : p}
            </button>
          ))}
        </div>
      </div>

      {/* Content View */}
      {viewMode === "list" ? (
        <div className="space-y-3">
          {filteredDeadlines.length === 0 ? (
            <div className="p-12 rounded-3xl bg-surface border border-surface-border text-center space-y-3">
              <CalendarCheck className="w-12 h-12 text-foreground-secondary/40 mx-auto" />
              <h3 className="font-heading font-bold text-base text-foreground">No Deadlines Found</h3>
              <p className="text-xs text-foreground-secondary max-w-sm mx-auto">
                You have no scheduled tasks under this filter. Enjoy the free time or add a new goal!
              </p>
            </div>
          ) : (
            filteredDeadlines.map((d) => (
              <div
                key={d.id}
                className={`glass-panel p-4 sm:p-5 rounded-3xl border transition-all flex items-center justify-between gap-4 ${
                  d.is_completed ? "opacity-60 bg-surface/40" : "hover:border-primary/40 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={d.is_completed}
                    onChange={() => handleToggleComplete(d.id)}
                    className="rounded text-primary focus:ring-primary h-5 w-5 border-surface-border cursor-pointer shrink-0"
                  />
                  <div className="min-w-0">
                    <h3
                      className={`font-heading font-bold text-sm sm:text-base text-foreground truncate ${
                        d.is_completed ? "line-through text-foreground-secondary" : ""
                      }`}
                    >
                      {d.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground-secondary mt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-red-500" />
                        Due: {formatDate(d.due_date)}
                      </span>
                      <span>•</span>
                      <span>Category: {d.category}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      d.priority === "Urgent"
                        ? "bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/25"
                        : d.priority === "High"
                        ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25"
                        : d.priority === "Medium"
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "bg-surface-subtle text-foreground-secondary border border-surface-border"
                    }`}
                  >
                    {d.priority}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleDelete(d.id)}
                    className="p-2 rounded-xl text-foreground-secondary hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    title="Remove deadline"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Calendar Grid View */
        <DeadlineCalendar deadlines={deadlines} onToggleComplete={handleToggleComplete} />
      )}

      {/* Add Modal */}
      <CreateDeadlineModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}
