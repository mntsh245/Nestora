"use client";

import React, { useState } from "react";
import { FileText, Trophy, Clock, CheckCircle2, ThumbsUp, Calendar, Sparkles } from "lucide-react";

export function FloatingHeroCards() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-5xl mx-auto mt-12 mb-8 min-h-[460px] perspective-[1000px] hidden md:block"
      style={{
        transform: `rotateY(${tilt.x}deg) rotateX(${-tilt.y}deg)`,
        transition: "transform 0.25s ease-out",
      }}
    >
      {/* Center glowing backdrop */}
      <div className="absolute inset-0 max-w-lg mx-auto bg-gradient-to-r from-primary/10 via-violet-accent/15 to-lavender-accent/10 rounded-3xl blur-2xl -z-10" />

      {/* Card 1: Resource Card (Top Left) */}
      <div className="absolute top-4 left-4 lg:left-10 w-72 glass-panel p-4 rounded-2xl shadow-xl border border-surface-border animate-mesh-float hover:scale-105 transition-all duration-300">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-foreground">Resource Library</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
            Verified Helpful
          </span>
        </div>
        <p className="text-xs font-semibold text-foreground line-clamp-1 mb-1">
          Complete DSA Handwritten Notes
        </p>
        <p className="text-[11px] text-foreground-secondary mb-3">
          Trees, Graphs, DP with LeetCode patterns
        </p>
        <div className="flex items-center justify-between text-[11px] text-foreground-secondary">
          <span className="font-mono text-[10px]">PDF • 8.4 MB</span>
          <div className="flex items-center gap-1 text-primary font-semibold">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>142</span>
          </div>
        </div>
      </div>

      {/* Card 2: Hackathon Card (Top Right) */}
      <div
        className="absolute top-10 right-4 lg:right-8 w-80 glass-panel p-4 rounded-2xl shadow-xl border border-surface-border animate-mesh-float hover:scale-105 transition-all duration-300"
        style={{ animationDelay: "-3s" }}
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500">
              <Trophy className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-foreground">Hackathon Hub</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
            Hybrid Mode
          </span>
        </div>
        <p className="text-xs font-bold text-foreground mb-1">
          Smart India Hackathon (SIH) 2026
        </p>
        <div className="flex items-center gap-2 text-[11px] text-foreground-secondary mb-3">
          <span className="text-amber-500 font-bold">₹1,00,00,000+ Prize</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-red-500" />
            <span className="text-red-500 font-medium">18d left</span>
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-surface-border">
          <span className="text-[10px] text-foreground-secondary font-medium">6 Members Team</span>
          <span className="text-[11px] text-primary font-semibold hover:underline cursor-pointer">
            + Add to Deadlines
          </span>
        </div>
      </div>

      {/* Card 3: Deadline Card (Bottom Left) */}
      <div
        className="absolute bottom-6 left-12 lg:left-24 w-76 glass-panel p-4 rounded-2xl shadow-xl border border-surface-border animate-mesh-float hover:scale-105 transition-all duration-300"
        style={{ animationDelay: "-7s" }}
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-500/10 text-red-500">
              <Calendar className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-foreground">Deadline Tracker</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 font-bold uppercase tracking-wider">
            Urgent
          </span>
        </div>
        <div className="flex items-start gap-2.5 mb-2">
          <input
            type="checkbox"
            defaultChecked={false}
            className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4 border-surface-border cursor-pointer"
          />
          <div>
            <p className="text-xs font-semibold text-foreground leading-snug">
              OS Lab: CPU Scheduling (Round Robin)
            </p>
            <p className="text-[10px] text-foreground-secondary">Due in 2 days • Lab Session B</p>
          </div>
        </div>
        <div className="w-full bg-surface-subtle h-1.5 rounded-full overflow-hidden">
          <div className="bg-red-500 h-full rounded-full w-[80%]" />
        </div>
      </div>

      {/* Card 4: HelpDesk Question Card (Bottom Right) */}
      <div
        className="absolute bottom-4 right-10 lg:right-20 w-80 glass-panel p-4 rounded-2xl shadow-xl border border-surface-border animate-mesh-float hover:scale-105 transition-all duration-300"
        style={{ animationDelay: "-11s" }}
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-violet-500/10 text-violet-500">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-foreground">Campus HelpDesk</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-accent/15 text-violet-accent font-semibold">
            Placements
          </span>
        </div>
        <p className="text-xs font-semibold text-foreground line-clamp-1 mb-2">
          Tips for off-campus SWE internships from Tier-3?
        </p>
        <div className="p-2.5 rounded-xl bg-surface-subtle/80 border border-surface-border text-[11px]">
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Accepted Answer</span>
          </div>
          <p className="text-foreground-secondary text-[11px] line-clamp-2">
            &ldquo;Focus on 1 production app with real users, clean CS fundamentals, and active hackathons.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

