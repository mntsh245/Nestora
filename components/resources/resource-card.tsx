"use client";

import React from "react";
import {
  FileText,
  ThumbsUp,
  Download,
  Bookmark,
  Eye,
  Flag,
  Sparkles,
  School,
  CheckCircle2,
} from "lucide-react";
import { Resource } from "@/types/database.types";
import { formatFileSize, formatRelativeTime } from "@/lib/utils";
import { useSound } from "@/hooks/use-sound";

interface ResourceCardProps {
  resource: Resource;
  onPreview: (res: Resource) => void;
  onVote: (id: string) => void;
  onBookmark: (id: string) => void;
  onReport: (res: Resource) => void;
  onDownload: (res: Resource) => void;
  hasVoted?: boolean;
  hasBookmarked?: boolean;
}

export function ResourceCard({
  resource,
  onPreview,
  onVote,
  onBookmark,
  onReport,
  onDownload,
  hasVoted = false,
  hasBookmarked = false,
}: ResourceCardProps) {
  const { playPop } = useSound();

  const getTypeColor = (type: string) => {
    switch (type) {
      case "pyq":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "cheat_sheet":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "guide":
        return "bg-violet-accent/15 text-violet-accent border-violet-accent/25";
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* Top meta tags */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getTypeColor(resource.type)}`}>
              {resource.type.replace("_", " ")}
            </span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-surface-subtle text-foreground-secondary border border-surface-border">
              Sem {resource.semester}
            </span>
            <span className="text-[10px] font-mono text-foreground-secondary">
              {resource.academic_year}
            </span>
          </div>

          {/* Bookmark & Report buttons */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                playPop();
                onBookmark(resource.id);
              }}
              aria-label="Bookmark resource"
              className={`p-1.5 rounded-full transition-colors ${
                hasBookmarked
                  ? "text-primary bg-primary/10"
                  : "text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${hasBookmarked ? "fill-primary" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => onReport(resource)}
              aria-label="Report resource"
              className="p-1.5 rounded-full text-foreground-secondary hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              <Flag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Subject & Title */}
        <div className="mb-2">
          <span className="text-[11px] font-bold text-primary tracking-wide uppercase">
            {resource.subject}
          </span>
          <h3
            onClick={() => onPreview(resource)}
            className="font-heading font-bold text-base text-foreground group-hover:text-primary transition-colors cursor-pointer line-clamp-2 mt-0.5"
          >
            {resource.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-xs text-foreground-secondary line-clamp-2 mb-4 leading-relaxed">
          {resource.description}
        </p>
      </div>

      {/* Footer Info & Actions */}
      <div className="pt-3 border-t border-surface-border space-y-3">
        {/* Author & File Size */}
        <div className="flex items-center justify-between text-[11px] text-foreground-secondary">
          <span className="truncate max-w-[150px]">
            By {resource.author?.full_name || "Campus Student"}
          </span>
          <span className="font-mono text-[10px]">{formatFileSize(resource.file_size)}</span>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center justify-between gap-2">
          {/* Verified Helpful Upvote Button */}
          <button
            type="button"
            onClick={() => {
              playPop();
              onVote(resource.id);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150 ${
              hasVoted
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-surface text-foreground-secondary border-surface-border hover:bg-primary/10 hover:text-primary hover:border-primary/30"
            }`}
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? "fill-white" : ""}`} />
            <span>{resource.upvotes_count}</span>
            <span className="hidden sm:inline text-[10px]">Helpful</span>
          </button>

          <div className="flex items-center gap-1.5">
            {/* Quick Preview Button */}
            <button
              type="button"
              onClick={() => onPreview(resource)}
              className="px-2.5 py-1.5 rounded-xl border border-surface-border hover:bg-surface-subtle text-foreground text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </button>

            {/* Direct Download Button */}
            <button
              type="button"
              onClick={() => onDownload(resource)}
              className="p-1.5 rounded-xl bg-surface-subtle hover:bg-primary hover:text-white border border-surface-border transition-colors text-foreground-secondary"
              title="Download file"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
