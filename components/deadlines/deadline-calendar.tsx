"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from "lucide-react";
import { Deadline } from "@/types/database.types";
import { formatDate } from "@/lib/utils";
import { useSound } from "@/hooks/use-sound";

interface DeadlineCalendarProps {
  deadlines: Deadline[];
  onToggleComplete: (id: string) => void;
}

export function DeadlineCalendar({ deadlines, onToggleComplete }: DeadlineCalendarProps) {
  const { playPop } = useSound();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const daysInMonth = 30; // standard academic month calendar view
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Group deadlines by day of current month
  const getDeadlinesForDay = (day: number) => {
    return deadlines.filter((d) => {
      const date = new Date(d.due_date);
      return date.getDate() === day;
    });
  };

  const getPriorityDot = (p: string) => {
    switch (p) {
      case "Urgent":
        return "bg-red-500";
      case "High":
        return "bg-amber-500";
      case "Medium":
        return "bg-primary";
      default:
        return "bg-slate-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Calendar Grid Card */}
      <div className="glass-panel rounded-3xl p-6 border border-surface-border shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary" />
            <h3 className="font-heading font-bold text-base text-foreground">Academic Schedule</h3>
          </div>
          <span className="text-xs font-semibold text-foreground-secondary">
            Semester Timeline View
          </span>
        </div>

        {/* Day Name Headers */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-[11px] font-bold text-foreground-secondary mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {days.map((day) => {
            const dayDeadlines = getDeadlinesForDay(day);
            const isSelected = selectedDay === day;

            return (
              <div
                key={day}
                onClick={() => {
                  playPop();
                  setSelectedDay(day);
                }}
                className={`min-h-[64px] sm:min-h-[80px] p-1.5 sm:p-2 rounded-2xl border text-left cursor-pointer transition-all ${
                  isSelected
                    ? "bg-primary/10 border-primary shadow-sm"
                    : dayDeadlines.length > 0
                    ? "bg-surface hover:bg-surface-subtle border-surface-border shadow-xs"
                    : "bg-surface/50 border-surface-border/50 hover:bg-surface-subtle text-foreground-secondary"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isSelected ? "text-primary" : "text-foreground"}`}>
                    {day}
                  </span>
                  {dayDeadlines.length > 0 && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </div>

                {/* Deadlines badges inside day */}
                <div className="space-y-1 mt-1">
                  {dayDeadlines.slice(0, 2).map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center gap-1 text-[9px] font-semibold truncate p-0.5 rounded bg-surface-subtle"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getPriorityDot(d.priority)}`} />
                      <span className={`truncate ${d.is_completed ? "line-through opacity-50" : ""}`}>
                        {d.title}
                      </span>
                    </div>
                  ))}
                  {dayDeadlines.length > 2 && (
                    <span className="text-[8px] text-foreground-secondary block">
                      +{dayDeadlines.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Day Deadlines Drawer / Panel */}
      {selectedDay && (
        <div className="glass-panel rounded-3xl p-5 border border-primary/20 shadow-sm space-y-3 animate-in fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-surface-border">
            <h4 className="font-heading font-bold text-sm text-foreground">
              Deadlines for Day {selectedDay}
            </h4>
            <span className="text-xs text-foreground-secondary">
              {getDeadlinesForDay(selectedDay).length} Scheduled Tasks
            </span>
          </div>

          {getDeadlinesForDay(selectedDay).length === 0 ? (
            <p className="text-xs text-foreground-secondary py-3 text-center">
              No assignments or hackathon milestones due on this day.
            </p>
          ) : (
            <div className="space-y-2">
              {getDeadlinesForDay(selectedDay).map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-surface border border-surface-border text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={d.is_completed}
                      onChange={() => onToggleComplete(d.id)}
                      className="rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                    />
                    <div>
                      <p className={`font-semibold text-foreground ${d.is_completed ? "line-through opacity-50" : ""}`}>
                        {d.title}
                      </p>
                      <span className="text-[10px] text-foreground-secondary">
                        {d.category} • {formatDate(d.due_date)}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      d.priority === "Urgent"
                        ? "bg-red-500/15 text-red-600"
                        : d.priority === "High"
                        ? "bg-amber-500/15 text-amber-600"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {d.priority}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
