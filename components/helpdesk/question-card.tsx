"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, CheckCircle2, Flag, ArrowRight, User } from "lucide-react";
import { Question } from "@/types/database.types";
import { formatRelativeTime } from "@/lib/utils";

interface QuestionCardProps {
  question: Question;
  onReport: (q: Question) => void;
}

export function QuestionCard({ question, onReport }: QuestionCardProps) {
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "Academics":
        return "bg-primary/10 text-primary border-primary/20";
      case "Tech":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "Projects":
        return "bg-violet-accent/15 text-violet-accent border-violet-accent/25";
      case "Campus Info":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
      case "Placements":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      default:
        return "bg-surface-subtle text-foreground-secondary border-surface-border";
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getCategoryColor(question.category)}`}>
            {question.category}
          </span>

          <div className="flex items-center gap-2">
            {question.accepted_answer_id && (
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Solved</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => onReport(question)}
              aria-label="Report question"
              className="p-1 rounded-full text-foreground-secondary hover:text-rose-500 transition-colors"
            >
              <Flag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Title */}
        <Link href={`/helpdesk/${question.id}`}>
          <h3 className="font-heading font-bold text-base text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
            {question.title}
          </h3>
        </Link>

        {/* Body preview */}
        <p className="text-xs text-foreground-secondary line-clamp-2 leading-relaxed mb-4">
          {question.body}
        </p>
      </div>

      {/* Footer Info & Thread Link */}
      <div className="pt-3 border-t border-surface-border flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-foreground-secondary">
          <div className="w-6 h-6 rounded-full bg-surface-subtle flex items-center justify-center font-bold text-[10px] text-foreground">
            {question.author?.full_name?.charAt(0) || "S"}
          </div>
          <span className="truncate max-w-[120px] text-[11px]">
            {question.author?.full_name || "Campus Student"}
          </span>
          <span className="text-[10px]">• {formatRelativeTime(question.created_at)}</span>
        </div>

        <Link
          href={`/helpdesk/${question.id}`}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-subtle border border-surface-border text-foreground font-semibold text-xs group-hover:border-primary/40 group-hover:text-primary transition-all"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{question.answers_count} Answers</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
