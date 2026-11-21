"use client";

import React, { useState, useMemo } from "react";
import { Trophy, Search, Filter, Plus, Calendar, Sparkles, CheckCircle2 } from "lucide-react";
import { INITIAL_HACKATHONS } from "@/lib/mock-data";
import { Hackathon, HackathonMode, Deadline } from "@/types/database.types";
import { HackathonCard } from "@/components/hackathons/hackathon-card";
import { PostHackathonModal } from "@/components/hackathons/post-hackathon-modal";
import { useSound } from "@/hooks/use-sound";

export default function HackathonsPage() {
  const { playSuccess, playPop } = useSound();

  const [hackathons, setHackathons] = useState<Hackathon[]>(INITIAL_HACKATHONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMode, setSelectedMode] = useState<HackathonMode | "all">("all");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [addedDeadlineIds, setAddedDeadlineIds] = useState<Set<string>>(new Set());
  const [toastMsg, setToastMsg] = useState("");

  const filtered = useMemo(() => {
    return hackathons.filter((h) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          h.title.toLowerCase().includes(q) ||
          h.organizer_name.toLowerCase().includes(q) ||
          h.tags.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      if (selectedMode !== "all" && h.mode !== selectedMode) {
        return false;
      }
      return true;
    });
  }, [hackathons, searchQuery, selectedMode]);

  const handleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAddToDeadlines = (hack: Hackathon) => {
    playSuccess();
    setAddedDeadlineIds((prev) => new Set(prev).add(hack.id));

    // Store in localStorage for seamless sync with Deadlines page
    if (typeof window !== "undefined") {
      const existing = JSON.parse(localStorage.getItem("nestora_custom_deadlines") || "[]");
      const newDeadline: Deadline = {
        id: `dead-hack-${hack.id}`,
        user_id: "usr-demo-aarav",
        title: `${hack.title} Submission Deadline`,
        due_date: hack.deadline,
        priority: "High",
        category: "Hackathon",
        is_completed: false,
        source_hackathon_id: hack.id,
        created_at: new Date().toISOString(),
      };
      localStorage.setItem("nestora_custom_deadlines", JSON.stringify([newDeadline, ...existing]));
    }

    setToastMsg(`"${hack.title}" synced to your personal Deadline Manager!`);
    setTimeout(() => setToastMsg(""), 4000);
  };

  const handleSuccessPost = (newHack: Hackathon) => {
    setHackathons([newHack, ...hackathons]);
  };

  return (
    <div className="space-y-6">
      {/* Toast alert */}
      {toastMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 mb-2">
            <Trophy className="w-3.5 h-3.5" />
            <span>Opportunities & Innovation Hub</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
            Hackathons & Competitions
          </h1>
          <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
            Browse premier student hackathons, win cash prize bounties, and find teammates.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playPop();
            setIsPostModalOpen(true);
          }}
          className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 shrink-0 transform hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" />
          <span>Post Hackathon</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 sm:p-5 rounded-3xl border border-surface-border shadow-sm space-y-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by hackathon name, tech track, or organizer (e.g. SIH, AI/ML, Unstop)..."
            className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-2xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>

        {/* Mode Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(["all", "Online", "Offline", "Hybrid"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                playPop();
                setSelectedMode(mode);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                selectedMode === mode
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
              }`}
            >
              {mode === "all" ? "All Modes" : `${mode} Hackathons`}
            </button>
          ))}
        </div>
      </div>

      {/* Hackathons Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 rounded-3xl bg-surface border border-surface-border text-center space-y-3">
          <Trophy className="w-12 h-12 text-foreground-secondary/40 mx-auto" />
          <h3 className="font-heading font-bold text-base text-foreground">No Competitions Found</h3>
          <p className="text-xs text-foreground-secondary max-w-sm mx-auto">
            Try searching for a different keyword or view all modes.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((hack) => (
            <HackathonCard
              key={hack.id}
              hackathon={hack}
              onAddToDeadlines={handleAddToDeadlines}
              onBookmark={handleBookmark}
              isBookmarked={bookmarkedIds.has(hack.id)}
              isAddedToDeadlines={addedDeadlineIds.has(hack.id)}
            />
          ))}
        </div>
      )}

      {/* Post Modal */}
      <PostHackathonModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onSuccess={handleSuccessPost}
      />
    </div>
  );
}
