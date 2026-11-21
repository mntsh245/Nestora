"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  BookOpen,
  HelpCircle,
  Trophy,
  ThumbsUp,
  Calendar,
  School,
  Mail,
  MapPin,
  ExternalLink,
  Edit3,
  Award,
} from "lucide-react";
import { DEMO_USERS } from "@/lib/constants/demo-users";
import { useSound } from "@/hooks/use-sound";

export default function ProfilePage() {
  const { playPop, playSuccess } = useSound();
  const [activeUserIndex, setActiveUserIndex] = useState(0);
  const user = DEMO_USERS[activeUserIndex];
  const profile = user.profile;

  const handleSwitchPersona = (index: number) => {
    playPop();
    setActiveUserIndex(index);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Switch Demo Persona Bar */}
      <div className="p-3 rounded-2xl bg-surface border border-surface-border flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Viewing Persona:</span>
          <span className="font-bold text-primary">{user.name} ({user.badge})</span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {DEMO_USERS.map((u, i) => (
            <button
              key={u.email}
              type="button"
              onClick={() => handleSwitchPersona(i)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                i === activeUserIndex
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-surface-subtle text-foreground-secondary hover:text-foreground border-surface-border"
              }`}
            >
              {u.name.split(" ")[0]} ({u.role})
            </button>
          ))}
        </div>
      </div>

      {/* Main Profile Header Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-surface-border shadow-card relative overflow-hidden">
        {/* Decorative corner glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
          {/* Avatar with Verified Ring */}
          <div className="relative">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-primary to-violet-accent text-white flex items-center justify-center font-heading font-extrabold text-2xl sm:text-3xl shadow-xl">
              {profile.full_name.charAt(0)}
            </div>
            <div
              className="absolute -bottom-1 -right-1 p-1.5 rounded-xl shadow-md border"
              style={{
                background: "linear-gradient(135deg, #27233B, #17152B)",
                borderColor: "#D6B56D",
              }}
              title="Institution Domain Verified"
            >
              <ShieldCheck className="w-4 h-4 text-gold-champagne" />
            </div>
          </div>

          {/* User Basic Info */}
          <div className="flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
                {profile.full_name}
              </h1>
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-bold verified-gold-badge">
                <Sparkles className="w-3 h-3 text-gold-champagne" />
                <span>{user.badge}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-foreground-secondary">
              <span className="flex items-center gap-1">
                <School className="w-3.5 h-3.5 text-primary" />
                Babu Banarasi Das Institute of Technology & Management
              </span>
              <span>•</span>
              <span>{profile.branch}</span>
              <span>•</span>
              <span>Year {profile.year_of_study}</span>
            </div>

            <p className="text-xs sm:text-sm text-foreground-secondary pt-1 leading-relaxed max-w-2xl">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Contribution Counters Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-surface-border">
          <div className="p-3 rounded-2xl bg-surface-subtle/80 border border-surface-border text-center">
            <div className="flex items-center justify-center gap-1.5 text-primary font-heading font-extrabold text-xl">
              <BookOpen className="w-4 h-4" />
              <span>12</span>
            </div>
            <div className="text-[11px] text-foreground-secondary mt-0.5 font-medium">Resources Shared</div>
          </div>

          <div className="p-3 rounded-2xl bg-surface-subtle/80 border border-surface-border text-center">
            <div className="flex items-center justify-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-heading font-extrabold text-xl">
              <ThumbsUp className="w-4 h-4" />
              <span>384</span>
            </div>
            <div className="text-[11px] text-foreground-secondary mt-0.5 font-medium">Helpful Upvotes</div>
          </div>

          <div className="p-3 rounded-2xl bg-surface-subtle/80 border border-surface-border text-center">
            <div className="flex items-center justify-center gap-1.5 text-violet-accent font-heading font-extrabold text-xl">
              <HelpCircle className="w-4 h-4" />
              <span>18</span>
            </div>
            <div className="text-[11px] text-foreground-secondary mt-0.5 font-medium">Questions Answered</div>
          </div>

          <div className="p-3 rounded-2xl bg-surface-subtle/80 border border-surface-border text-center">
            <div className="flex items-center justify-center gap-1.5 text-amber-500 font-heading font-extrabold text-xl">
              <Trophy className="w-4 h-4" />
              <span>4</span>
            </div>
            <div className="text-[11px] text-foreground-secondary mt-0.5 font-medium">Hackathons Tracked</div>
          </div>
        </div>
      </div>

      {/* Grid: Skills, Interests & Academic Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills Card */}
        <div className="glass-panel rounded-3xl p-6 border border-surface-border shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-surface-border">
            <h3 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              <span>Skills & Competencies</span>
            </h3>
            <span className="text-xs text-primary font-semibold">{profile.skills.length} Skills</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-surface-subtle text-foreground border border-surface-border"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Interests Card */}
        <div className="glass-panel rounded-3xl p-6 border border-surface-border shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-surface-border">
            <h3 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-accent" />
              <span>Academic Interests</span>
            </h3>
            <span className="text-xs text-violet-accent font-semibold">{profile.interests.length} Topics</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-violet-accent/10 text-violet-accent border border-violet-accent/20"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
