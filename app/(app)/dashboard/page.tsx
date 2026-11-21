"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  BookOpen,
  HelpCircle,
  Trophy,
  Users,
  Sparkles,
  ArrowRight,
  Plus,
  Clock,
  ThumbsUp,
  CheckCircle2,
  Download,
  AlertCircle,
  Layers,
} from "lucide-react";
import {
  INITIAL_RESOURCES,
  INITIAL_QUESTIONS,
  INITIAL_HACKATHONS,
  INITIAL_DEADLINES,
  INITIAL_COMMUNITIES,
} from "@/lib/mock-data";
import { DEMO_USERS } from "@/lib/constants/demo-users";
import { formatDate } from "@/lib/utils";
import { useSound } from "@/hooks/use-sound";

export default function DashboardPage() {
  const { playSuccess, playPop } = useSound();
  const user = DEMO_USERS[0].profile; // Aarav Sharma (CSE, 3rd year)

  const [deadlines, setDeadlines] = useState(INITIAL_DEADLINES);
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const handleToggleDeadline = (id: string) => {
    setDeadlines((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          const next = !d.is_completed;
          if (next) playSuccess();
          else playPop();
          return { ...d, is_completed: next };
        }
        return d;
      })
    );
  };

  const pendingDeadlines = deadlines.filter((d) => !d.is_completed).slice(0, 3);
  const branchResources = INITIAL_RESOURCES.filter(
    (r) => r.branch === "Computer Science & Engineering"
  ).slice(0, 3);
  const trendingQuestions = INITIAL_QUESTIONS.slice(0, 2);
  const upcomingHackathons = INITIAL_HACKATHONS.slice(0, 2);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. Welcome Greeting Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-surface-border shadow-card relative overflow-hidden">
        {/* Decorative aurora glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold verified-gold-badge">
              <Sparkles className="w-3.5 h-3.5 text-gold-champagne" />
              <span>Institutional Domain Verified • BBDITM</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-foreground">
              {greeting}, {user.full_name}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-foreground-secondary">
              {user.branch} • Year {user.year_of_study} • Your campus ecosystem is live today.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/resources"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-hover shadow-sm flex items-center gap-1.5 transition-all"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Browse Notes</span>
            </Link>

            <Link
              href="/helpdesk"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-surface hover:bg-surface-subtle text-foreground border border-surface-border flex items-center gap-1.5 transition-all"
            >
              <HelpCircle className="w-3.5 h-3.5 text-violet-accent" />
              <span>Ask HelpDesk</span>
            </Link>

            <Link
              href="/deadlines"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-surface hover:bg-surface-subtle text-foreground border border-surface-border flex items-center gap-1.5 transition-all"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-red-500" />
              <span>Add Deadline</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Urgent Deadlines + Upcoming Hackathons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Deadlines Widget (7 cols) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 border border-surface-border shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-surface-border">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-red-500/10 text-red-500">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-base text-foreground">
                    Upcoming Personal Deadlines
                  </h2>
                  <p className="text-[11px] text-foreground-secondary">
                    {pendingDeadlines.length} tasks needing your attention
                  </p>
                </div>
              </div>

              <Link
                href="/deadlines"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-2.5 pt-3">
              {pendingDeadlines.map((d) => (
                <div
                  key={d.id}
                  className="p-3.5 rounded-2xl bg-surface border border-surface-border flex items-center justify-between gap-3 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={d.is_completed}
                      onChange={() => handleToggleDeadline(d.id)}
                      className="rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-xs sm:text-sm text-foreground truncate">
                        {d.title}
                      </p>
                      <span className="text-[10px] text-foreground-secondary">
                        {d.category} • Due: {formatDate(d.due_date)}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                      d.priority === "Urgent"
                        ? "bg-red-500/15 text-red-600 dark:text-red-400"
                        : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {d.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/deadlines"
              className="w-full py-2 rounded-xl border border-dashed border-surface-border hover:border-primary/50 text-xs font-semibold text-foreground-secondary hover:text-primary flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Another Sessional / Lab Task</span>
            </Link>
          </div>
        </div>

        {/* Featured Hackathons Widget (5 cols) */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 border border-surface-border shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-surface-border">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-base text-foreground">
                    Featured Hackathons
                  </h2>
                  <p className="text-[11px] text-foreground-secondary">
                    Registrations closing soon
                  </p>
                </div>
              </div>

              <Link
                href="/hackathons"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3 pt-3">
              {upcomingHackathons.map((h) => (
                <Link
                  key={h.id}
                  href={`/hackathons/${h.id}`}
                  className="block p-3.5 rounded-2xl bg-surface border border-surface-border hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center justify-between mb-1 text-[11px]">
                    <span className="font-bold text-amber-500">{h.prize_pool}</span>
                    <span className="text-[10px] text-foreground-secondary">{h.mode}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {h.title}
                  </h3>
                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-surface-border text-[10px] text-foreground-secondary">
                    <span>Deadline: {formatDate(h.deadline)}</span>
                    <span className="text-primary font-semibold">Find Teammates &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/hackathons"
            className="w-full py-2 rounded-xl bg-surface-subtle text-xs font-semibold text-primary hover:bg-primary/10 text-center transition-colors block"
          >
            Browse All {INITIAL_HACKATHONS.length} Campus Competitions
          </Link>
        </div>
      </div>

      {/* 3. Latest Branch Resources + HelpDesk Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Branch Study Resources (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <span>Recommended for Your Branch (CSE)</span>
            </h2>
            <Link
              href="/resources"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {branchResources.map((res) => (
              <div
                key={res.id}
                className="glass-panel p-4 rounded-3xl border border-surface-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {res.type.replace("_", " ")}
                    </span>
                    <span className="text-xs font-bold text-foreground truncate">
                      {res.subject} (Sem {res.semester})
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1">
                    {res.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <span className="flex items-center gap-1 text-xs text-primary font-semibold">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    {res.upvotes_count}
                  </span>
                  <Link
                    href="/resources"
                    className="px-3 py-1.5 rounded-xl bg-surface border border-surface-border text-foreground hover:bg-primary hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <span>View</span>
                    <Download className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending HelpDesk Questions (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-accent" />
              <span>Trending Campus Q&A</span>
            </h2>
            <Link
              href="/helpdesk"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>All Questions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {trendingQuestions.map((q) => (
              <Link
                key={q.id}
                href={`/helpdesk/${q.id}`}
                className="block glass-panel p-4 rounded-3xl border border-surface-border shadow-sm hover:border-primary/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-accent/15 text-violet-accent">
                    {q.category}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Solved
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {q.title}
                </h3>
                <div className="flex items-center justify-between pt-2 mt-2 border-t border-surface-border text-[10px] text-foreground-secondary">
                  <span>{q.answers_count} Answers</span>
                  <span className="text-primary font-semibold">Read Discussion &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 4. My Communities Strip */}
      <div className="glass-panel rounded-3xl p-6 border border-surface-border shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <span>Your Campus Discussion Circles</span>
          </h2>
          <Link
            href="/communities"
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
          >
            <span>Explore All Guilds</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {INITIAL_COMMUNITIES.slice(0, 4).map((comm) => (
            <Link
              key={comm.id}
              href={`/communities/${comm.slug}`}
              className="p-3.5 rounded-2xl bg-surface border border-surface-border hover:border-primary/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  {comm.type === "interest" ? "Tech Guild" : "Official Circle"}
                </span>
                <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors mt-0.5">
                  {comm.name}
                </h3>
              </div>
              <div className="pt-2 mt-2 border-t border-surface-border flex items-center justify-between text-[10px] text-foreground-secondary">
                <span>{comm.members_count} Students</span>
                <span className="text-primary font-semibold">Join &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
