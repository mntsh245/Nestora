"use client";

import React from "react";
import Link from "next/link";
import {
  Trophy,
  Calendar,
  Clock,
  ExternalLink,
  Users,
  Bookmark,
  PlusCircle,
  Sparkles,
} from "lucide-react";
import { Hackathon } from "@/types/database.types";
import { formatDate } from "@/lib/utils";
import { useSound } from "@/hooks/use-sound";

interface HackathonCardProps {
  hackathon: Hackathon;
  onAddToDeadlines: (hack: Hackathon) => void;
  onBookmark: (id: string) => void;
  isBookmarked?: boolean;
  isAddedToDeadlines?: boolean;
}

export function HackathonCard({
  hackathon,
  onAddToDeadlines,
  onBookmark,
  isBookmarked = false,
  isAddedToDeadlines = false,
}: HackathonCardProps) {
  const { playPop } = useSound();

  const getModeColor = (mode: string) => {
    switch (mode) {
      case "Online":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "Offline":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "Hybrid":
        return "bg-violet-accent/15 text-violet-accent border-violet-accent/25";
      default:
        return "bg-surface-subtle text-foreground-secondary border-surface-border";
    }
  };

  return (
    <div className="glass-panel rounded-3xl overflow-hidden border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between group">
      {/* Banner Image */}
      {hackathon.banner_url && (
        <div className="relative h-44 w-full overflow-hidden bg-surface-subtle">
          <img
            src={hackathon.banner_url}
            alt={hackathon.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

          {/* Mode Pill & Featured Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border backdrop-blur-md ${getModeColor(hackathon.mode)}`}>
              {hackathon.mode}
            </span>
            {hackathon.is_featured && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full verified-gold-badge flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-gold-champagne" />
                Featured
              </span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={() => {
              playPop();
              onBookmark(hackathon.id);
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/50 backdrop-blur-md text-white hover:bg-slate-950/80 transition-colors"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-primary text-primary" : ""}`} />
          </button>

          {/* Prize Pool Badge bottom of banner */}
          <div className="absolute bottom-3 left-3 text-white">
            <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">Prize Pool</span>
            <div className="font-heading font-extrabold text-lg text-white">
              {hackathon.prize_pool}
            </div>
          </div>
        </div>
      )}

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <span className="text-[11px] font-semibold text-foreground-secondary">
            {hackathon.organizer_name}
          </span>
          <Link href={`/hackathons/${hackathon.id}`}>
            <h3 className="font-heading font-bold text-base text-foreground group-hover:text-primary transition-colors line-clamp-1 mt-0.5">
              {hackathon.title}
            </h3>
          </Link>
          <p className="text-xs text-foreground-secondary line-clamp-2 mt-1 leading-relaxed">
            {hackathon.description}
          </p>

          {/* Eligibility & Dates */}
          <div className="pt-3 space-y-1.5 text-xs text-foreground-secondary">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span>
                Registration Deadline:{" "}
                <strong className="text-foreground">{formatDate(hackathon.deadline)}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Event Date: {formatDate(hackathon.event_date)}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-surface-border space-y-2">
          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {hackathon.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-md bg-surface-subtle text-foreground-secondary border border-surface-border"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            {/* 1-Click Add to Deadlines */}
            <button
              type="button"
              onClick={() => {
                playPop();
                onAddToDeadlines(hackathon);
              }}
              disabled={isAddedToDeadlines}
              className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                isAddedToDeadlines
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                  : "bg-surface hover:bg-surface-subtle text-foreground border-surface-border"
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{isAddedToDeadlines ? "In My Deadlines" : "Add to Deadlines"}</span>
            </button>

            {/* Teammate & Registration Hub */}
            <Link
              href={`/hackathons/${hackathon.id}`}
              className="px-3 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-sm flex items-center justify-center gap-1 transition-all"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Find Team</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
