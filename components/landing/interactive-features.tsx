"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  HelpCircle,
  Trophy,
  CalendarCheck,
  Users,
  ArrowRight,
  CheckCircle2,
  ThumbsUp,
  Download,
  Share2,
  Clock,
  ExternalLink,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { INITIAL_RESOURCES, INITIAL_QUESTIONS, INITIAL_HACKATHONS, INITIAL_COMMUNITIES } from "@/lib/mock-data";

type FeatureKey = "resources" | "helpdesk" | "hackathons" | "deadlines" | "communities";

interface FeatureConfig {
  key: FeatureKey;
  title: string;
  badge: string;
  heading: string;
  description: string;
  highlights: string[];
  ctaLink: string;
  ctaText: string;
}

const FEATURES: FeatureConfig[] = [
  {
    key: "resources",
    title: "Resource Library",
    badge: "Core Academic Hub",
    heading: "Notes, Solved PYQs & Guides. Ranked by Verified Helpfulness.",
    description:
      "Tired of WhatsApp groups losing critical lecture notes before end-sems? Discover syllabus-accurate notes, 5-year solved papers, and lab manuals verified by students from your branch.",
    highlights: [
      "Filter by branch, semester (1-8), academic year and resource type",
      "In-browser PDF preview with fast page navigation and zero wait",
      "Post Resource Requests that classmates can fulfill in one click",
    ],
    ctaLink: "/resources",
    ctaText: "Explore Notes & PYQs",
  },
  {
    key: "helpdesk",
    title: "Campus HelpDesk",
    badge: "Peer Knowledge Base",
    heading: "Real Answers to College, Tech & Placement Questions.",
    description:
      "Ask questions categorized under Academics, Tech, Projects, Campus Info, or Placements. Get answers from seniors who have actually navigated the exact same roadblocks.",
    highlights: [
      "Accepted Answer verified badge awarded by question author",
      "Markdown code blocks and image attachments supported",
      "Search past questions before asking to avoid duplicates",
    ],
    ctaLink: "/helpdesk",
    ctaText: "Browse HelpDesk Q&A",
  },
  {
    key: "hackathons",
    title: "Hackathons Hub",
    badge: "Opportunities & Teammates",
    heading: "Curated Competitions, Cash Prizes & Team Finder.",
    description:
      "Never miss a premier hackathon registration deadline. Browse Smart India Hackathon, Google Solution Challenge, and regional hackathons. Find missing team members with matching skills.",
    highlights: [
      "1-Click 'Add to my deadlines' automatically syncs your calendar",
      "'Looking for Teammates' board with WhatsApp & Email connect",
      "Filter by Online, Offline, and Hybrid competition modes",
    ],
    ctaLink: "/hackathons",
    ctaText: "Discover Hackathons",
  },
  {
    key: "deadlines",
    title: "Deadline Manager",
    badge: "Never Miss a Submission",
    heading: "Personal Assignments, Labs & Exams in One Clean View.",
    description:
      "Keep your sessional dates, lab evaluations, and competition milestones sorted by priority. Switch seamlessly between responsive list view and calendar schedule.",
    highlights: [
      "Priority chips: Urgent, High, Medium, Low with color alerts",
      "Check off completed tasks with satisfying audio feedback",
      "Pre-loaded with synced hackathon deadlines",
    ],
    ctaLink: "/deadlines",
    ctaText: "Manage Your Deadlines",
  },
  {
    key: "communities",
    title: "Communities-Lite",
    badge: "College & Department Circles",
    heading: "Auto-Enrolled Campus Channels + Interest Guilds.",
    description:
      "Join your verified college commons, department group, and class year automatically on signup. Explore specialized interest guilds for Web Dev, DSA, and AI/ML.",
    highlights: [
      "Official campus announcements pinned by organizers & faculty",
      "Student discussion posts with images and nested comments",
      "No spam: only college-domain verified students can post",
    ],
    ctaLink: "/communities",
    ctaText: "View Campus Communities",
  },
];

export function InteractiveFeatures() {
  const [activeKey, setActiveKey] = useState<FeatureKey>("resources");
  const activeFeature = FEATURES.find((f) => f.key === activeKey)!;

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span>Core Student Ecosystem</span>
        </div>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
          Everything You Need to Ace College.{" "}
          <span className="bg-gradient-to-r from-primary via-violet-600 to-lavender-accent bg-clip-text text-transparent">
            Built by Students.
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-foreground-secondary leading-relaxed">
          Say goodbye to chaotic WhatsApp groups and scattered drives. NESTORA unifies academic materials, peer mentorship, hackathons, and deadlines in one verified platform.
        </p>
      </div>

      {/* Feature Selector Tabs */}
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2 mb-10 no-scrollbar">
        {FEATURES.map((feat) => {
          const isActive = feat.key === activeKey;
          return (
            <button
              key={feat.key}
              type="button"
              onClick={() => setActiveKey(feat.key)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 border ${
                isActive
                  ? "bg-primary text-white border-primary shadow-md shadow-primary/20 scale-105"
                  : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle hover:text-foreground"
              }`}
            >
              {feat.title}
            </button>
          );
        })}
      </div>

      {/* Interactive Feature Display Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel rounded-3xl p-6 sm:p-10 border border-surface-border shadow-xl">
        {/* Left Column: Feature Narrative */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-violet-accent/15 text-violet-accent w-max">
            {activeFeature.badge}
          </div>
          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight text-foreground leading-tight">
            {activeFeature.heading}
          </h3>
          <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
            {activeFeature.description}
          </p>

          {/* Highlights List */}
          <ul className="space-y-3 pt-2">
            {activeFeature.highlights.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-xs sm:text-sm font-medium text-foreground">
                <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <Link
              href={activeFeature.ctaLink}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200"
            >
              <span>{activeFeature.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Dynamic Live Preview Mockup */}
        <div className="lg:col-span-7 bg-surface-subtle/50 rounded-2xl p-4 sm:p-6 border border-surface-border">
          {activeKey === "resources" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                <span className="text-xs font-bold text-foreground">Sample Branch: CSE • 3rd Sem</span>
                <span className="text-xs text-primary font-semibold">8 Notes Available</span>
              </div>
              {INITIAL_RESOURCES.slice(0, 2).map((res) => (
                <div key={res.id} className="p-4 rounded-xl bg-surface border border-surface-border shadow-sm">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold uppercase tracking-wider">
                      {res.type}
                    </span>
                    <span className="text-xs text-foreground-secondary">{res.subject}</span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mb-1">{res.title}</h4>
                  <p className="text-xs text-foreground-secondary line-clamp-2 mb-3">{res.description}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-surface-border text-xs text-foreground-secondary">
                    <span>Uploaded by {res.author?.full_name}</span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-primary font-semibold">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        {res.upvotes_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <Download className="w-3.5 h-3.5" />
                        {res.downloads_count}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeKey === "helpdesk" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                <span className="text-xs font-bold text-foreground">Trending Q&A Threads</span>
                <span className="text-xs text-primary font-semibold">+ Ask Question</span>
              </div>
              {INITIAL_QUESTIONS.slice(0, 2).map((q) => (
                <div key={q.id} className="p-4 rounded-xl bg-surface border border-surface-border shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-accent/15 text-violet-accent font-semibold">
                      {q.category}
                    </span>
                    <span className="text-xs text-foreground-secondary">{q.answers_count} Answers</span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mb-1">{q.title}</h4>
                  <p className="text-xs text-foreground-secondary line-clamp-2 mb-3">{q.body}</p>
                  <div className="flex items-center justify-between text-xs text-foreground-secondary pt-2 border-t border-surface-border">
                    <span>Asked by {q.author?.full_name}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Accepted
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeKey === "hackathons" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                <span className="text-xs font-bold text-foreground">Featured Hackathons</span>
                <span className="text-xs text-amber-500 font-semibold">Live Countdown</span>
              </div>
              {INITIAL_HACKATHONS.slice(0, 2).map((hack) => (
                <div key={hack.id} className="p-4 rounded-xl bg-surface border border-surface-border shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-amber-500">{hack.prize_pool}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-subtle text-foreground-secondary border border-surface-border">
                      {hack.mode}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mb-1">{hack.title}</h4>
                  <p className="text-xs text-foreground-secondary line-clamp-1 mb-3">{hack.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-red-500 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Registration Open
                    </span>
                    <span className="text-primary font-semibold hover:underline cursor-pointer">
                      View Teammates Needed &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeKey === "deadlines" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                <span className="text-xs font-bold text-foreground">Personal Schedule View</span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">1 Completed</span>
              </div>
              <div className="p-3 rounded-xl bg-surface border border-surface-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked={false} className="rounded text-primary h-4 w-4" />
                  <div>
                    <p className="text-xs font-bold text-foreground">OS Lab Assignment: Scheduling</p>
                    <p className="text-[10px] text-foreground-secondary">Due in 2 days</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/15 text-red-600 font-bold uppercase">
                  Urgent
                </span>
              </div>
              <div className="p-3 rounded-xl bg-surface border border-surface-border flex items-center justify-between opacity-75">
                <div className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked={true} className="rounded text-primary h-4 w-4" />
                  <div>
                    <p className="text-xs font-bold text-foreground line-through">Minor Project Synopsis</p>
                    <p className="text-[10px] text-foreground-secondary">Submitted</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 font-bold uppercase">
                  Done
                </span>
              </div>
            </div>
          )}

          {activeKey === "communities" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-surface-border">
                <span className="text-xs font-bold text-foreground">Auto-Enrolled Channels</span>
                <span className="text-xs text-primary font-semibold">1,420 Campus Members</span>
              </div>
              {INITIAL_COMMUNITIES.slice(0, 3).map((comm) => (
                <div key={comm.id} className="p-3 rounded-xl bg-surface border border-surface-border flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-foreground">{comm.name}</p>
                    <p className="text-[10px] text-foreground-secondary">{comm.description}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-primary">{comm.members_count} Students</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

