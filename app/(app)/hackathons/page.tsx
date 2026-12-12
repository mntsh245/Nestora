// //app/(app)/hackathons/page.tsx
// "use client";

// import React, { useState, useMemo } from "react";
// import { Trophy, Search, Filter, Plus, Calendar, Sparkles, CheckCircle2 } from "lucide-react";
// import { INITIAL_HACKATHONS } from "@/lib/mock-data";
// import { Hackathon, HackathonMode, Deadline } from "@/types/database.types";
// import { HackathonCard } from "@/components/hackathons/hackathon-card";
// import { PostHackathonModal } from "@/components/hackathons/post-hackathon-modal";
// import { useSound } from "@/hooks/use-sound";

// export default function HackathonsPage() {
//   const { playSuccess, playPop } = useSound();

//   const [hackathons, setHackathons] = useState<Hackathon[]>(INITIAL_HACKATHONS);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedMode, setSelectedMode] = useState<HackathonMode | "all">("all");
//   const [isPostModalOpen, setIsPostModalOpen] = useState(false);
//   const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
//   const [addedDeadlineIds, setAddedDeadlineIds] = useState<Set<string>>(new Set());
//   const [toastMsg, setToastMsg] = useState("");

//   const filtered = useMemo(() => {
//     return hackathons.filter((h) => {
//       if (searchQuery.trim()) {
//         const q = searchQuery.toLowerCase();
//         const matches =
//           h.title.toLowerCase().includes(q) ||
//           h.organizer_name.toLowerCase().includes(q) ||
//           h.tags.some((t) => t.toLowerCase().includes(q));
//         if (!matches) return false;
//       }
//       if (selectedMode !== "all" && h.mode !== selectedMode) {
//         return false;
//       }
//       return true;
//     });
//   }, [hackathons, searchQuery, selectedMode]);

//   const handleBookmark = (id: string) => {
//     setBookmarkedIds((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       return next;
//     });
//   };

//   const handleAddToDeadlines = (hack: Hackathon) => {
//     playSuccess();
//     setAddedDeadlineIds((prev) => new Set(prev).add(hack.id));

//     // Store in localStorage for seamless sync with Deadlines page
//     if (typeof window !== "undefined") {
//       const existing = JSON.parse(localStorage.getItem("nestora_custom_deadlines") || "[]");
//       const newDeadline: Deadline = {
//         id: `dead-hack-${hack.id}`,
//         user_id: "usr-demo-aarav",
//         title: `${hack.title} Submission Deadline`,
//         due_date: hack.deadline,
//         priority: "High",
//         category: "Hackathon",
//         is_completed: false,
//         source_hackathon_id: hack.id,
//         created_at: new Date().toISOString(),
//       };
//       localStorage.setItem("nestora_custom_deadlines", JSON.stringify([newDeadline, ...existing]));
//     }

//     setToastMsg(`"${hack.title}" synced to your personal Deadline Manager!`);
//     setTimeout(() => setToastMsg(""), 4000);
//   };

//   const handleSuccessPost = (newHack: Hackathon) => {
//     setHackathons([newHack, ...hackathons]);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Toast alert */}
//       {toastMsg && (
//         <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
//           <CheckCircle2 className="w-4 h-4 shrink-0" />
//           <span>{toastMsg}</span>
//         </div>
//       )}

//       {/* Top Banner */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//         <div>
//           <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 mb-2">
//             <Trophy className="w-3.5 h-3.5" />
//             <span>Opportunities & Innovation Hub</span>
//           </div>
//           <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
//             Hackathons & Competitions
//           </h1>
//           <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
//             Browse premier student hackathons, win cash prize bounties, and find teammates.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => {
//             playPop();
//             setIsPostModalOpen(true);
//           }}
//           className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 shrink-0 transform hover:-translate-y-0.5"
//         >
//           <Plus className="w-4 h-4" />
//           <span>Post Hackathon</span>
//         </button>
//       </div>

//       {/* Filter and Search Bar */}
//       <div className="glass-panel p-4 sm:p-5 rounded-3xl border border-surface-border shadow-sm space-y-4">
//         <div className="relative">
//           <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
//           <input
//             type="search"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search by hackathon name, tech track, or organizer (e.g. SIH, AI/ML, Unstop)..."
//             className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-2xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
//           />
//         </div>

//         {/* Mode Chips */}
//         <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
//           {(["all", "Online", "Offline", "Hybrid"] as const).map((mode) => (
//             <button
//               key={mode}
//               type="button"
//               onClick={() => {
//                 playPop();
//                 setSelectedMode(mode);
//               }}
//               className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
//                 selectedMode === mode
//                   ? "bg-primary text-white border-primary shadow-sm"
//                   : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
//               }`}
//             >
//               {mode === "all" ? "All Modes" : `${mode} Hackathons`}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Hackathons Grid */}
//       {filtered.length === 0 ? (
//         <div className="p-12 rounded-3xl bg-surface border border-surface-border text-center space-y-3">
//           <Trophy className="w-12 h-12 text-foreground-secondary/40 mx-auto" />
//           <h3 className="font-heading font-bold text-base text-foreground">No Competitions Found</h3>
//           <p className="text-xs text-foreground-secondary max-w-sm mx-auto">
//             Try searching for a different keyword or view all modes.
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filtered.map((hack) => (
//             <HackathonCard
//               key={hack.id}
//               hackathon={hack}
//               onAddToDeadlines={handleAddToDeadlines}
//               onBookmark={handleBookmark}
//               isBookmarked={bookmarkedIds.has(hack.id)}
//               isAddedToDeadlines={addedDeadlineIds.has(hack.id)}
//             />
//           ))}
//         </div>
//       )}

//       {/* Post Modal */}
//       <PostHackathonModal
//         isOpen={isPostModalOpen}
//         onClose={() => setIsPostModalOpen(false)}
//         onSuccess={handleSuccessPost}
//       />
//     </div>
//   );
// }


"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, Plus, CheckCircle2 } from "lucide-react";
import { Hackathon, HackathonMode, Deadline } from "@/types/database.types";
// import { EventCard } from "@/components/hackathons/event-card";
import { EventCard } from "@/components/hackathons/element-card";
import { RegisterPanel } from "@/components/hackathons/register-panel";
import { PostHackathonModal } from "@/components/hackathons/post-hackathon-modal";
import { useHackathons } from "@/hooks/use-hackathons";
import { useRegistrations } from "@/hooks/use-registrations";
import { useSound } from "@/hooks/use-sound";
import "@/components/hackathons/hackathons.css";

type Filter = HackathonMode | "all" | "mine";

const daysLeft = (h: Hackathon) => Math.ceil((new Date(h.deadline).getTime() - Date.now()) / 86_400_000);

export default function HackathonsPage() {
  const { playSuccess, playPop } = useSound();
  const { hackathons: fetched, isLoading, isLive } = useHackathons();
  const { regs, start, confirm, clear } = useRegistrations();

  const [posted, setPosted] = useState<Hackathon[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [isPostOpen, setIsPostOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const awaitingReturn = useRef<string | null>(null);

  const all = useMemo(() => [...posted, ...fetched].filter((h) => daysLeft(h) >= 0), [posted, fetched]);
  const active = all.find((h) => h.id === activeId) ?? null;
  const myCount = all.filter((h) => regs[h.id]).length;

  // When the student comes back from the official site, ask if they finished.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible" && awaitingReturn.current) {
        setActiveId(awaitingReturn.current);
        awaitingReturn.current = null;
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all
      .filter((h) => (filter === "all" ? true : filter === "mine" ? !!regs[h.id] : h.mode === filter))
      .filter(
        (h) =>
          !q ||
          h.title.toLowerCase().includes(q) ||
          h.organizer_name.toLowerCase().includes(q) ||
          h.tags?.some((t) => t.toLowerCase().includes(q))
      );
  }, [all, query, filter, regs]);

  const groups = useMemo(
    () =>
      filter === "mine"
        ? [{ title: "Your registrations", items: filtered }]
        : [
          { title: "Closing this week", items: filtered.filter((h) => daysLeft(h) <= 7) },
          { title: "Closing this month", items: filtered.filter((h) => daysLeft(h) > 7 && daysLeft(h) <= 31) },
          { title: "Open for later", items: filtered.filter((h) => daysLeft(h) > 31) },
        ].filter((g) => g.items.length > 0),
    [filtered, filter]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const addToDeadlines = (hack: Hackathon, silent = false) => {
    if (addedIds.has(hack.id)) return;
    setAddedIds((prev) => new Set(prev).add(hack.id));
    const existing = JSON.parse(localStorage.getItem("nestora_custom_deadlines") || "[]");
    const entry: Deadline = {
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
    localStorage.setItem("nestora_custom_deadlines", JSON.stringify([entry, ...existing]));
    if (!silent) {
      playSuccess();
      showToast(`"${hack.title}" added to your Deadline Manager.`);
    }
  };

  const openOfficial = (hack: Hackathon) => {
    start(hack.id);
    awaitingReturn.current = hack.id;
    window.open(hack.registration_url, "_blank", "noopener,noreferrer");
  };

  const handleConfirm = (hack: Hackathon, proof?: string) => {
    confirm(hack.id, proof);
    addToDeadlines(hack, true);
    playSuccess();
    showToast(`Registered for "${hack.title}". Deadline added. Good luck!`);
  };

  const toggleBookmark = (id: string) =>
    setBookmarked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const chips: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "Online", label: "Online" },
    { value: "Offline", label: "Offline" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "mine", label: `My registrations (${myCount})` },
  ];

  return (
    <div className="hz">
      {toast && (
        <div role="status" className="mb-4 flex items-center gap-2 rounded-lg border-2 border-[var(--ok)] bg-white p-3 text-sm font-bold text-[var(--ok)]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="hz-soft">
            {isLoading ? "Loading events..." : isLive ? `${all.length} open hackathons, updated every hour` : "Showing sample data (live feed unavailable)"}
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl">Hackathon board</h1>
        </div>
        <button
          type="button"
          className="hz-btn hz-btn-primary"
          style={{ flex: "none" }}
          onClick={() => { playPop(); setIsPostOpen(true); }}
        >
          <Plus className="h-4 w-4" />
          Post a hackathon
        </button>
      </header>

      <ol className="hz-steps hz-hand mt-5 text-lg">
        <li><b>1.</b>Pick a hackathon</li>
        <li><b>2.</b>Register on its official website</li>
        <li><b>3.</b>Come back and confirm. We add the deadline.</li>
      </ol>

      <div className="mt-6 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
          <input
            type="search"
            className="hz-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, organizer or track (AI/ML, Web3, IoT...)"
            aria-label="Search hackathons"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {chips.map((c) => (
            <button
              key={c.value}
              type="button"
              className="hz-chip"
              aria-pressed={filter === c.value}
              onClick={() => { playPop(); setFilter(c.value); }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <p className="hz-soft py-16 text-center">Loading events...</p>
      ) : groups.length === 0 ? (
        <p className="hz-soft py-16 text-center">
          {filter === "mine" ? "You have not started any registration yet." : "No hackathon matches. Try another keyword or filter."}
        </p>
      ) : (
        groups.map((g) => (
          <section key={g.title}>
            <div className="hz-section">
              <h2>{g.title}</h2>
              <span>{g.items.length} event{g.items.length === 1 ? "" : "s"}</span>
            </div>
            <div className="hz-grid">
              {g.items.map((h) => (
                <EventCard
                  key={h.id}
                  hackathon={h}
                  registration={regs[h.id]}
                  onRegister={(x) => setActiveId(x.id)}
                  onAddToDeadlines={(x) => addToDeadlines(x)}
                  onBookmark={toggleBookmark}
                  isBookmarked={bookmarked.has(h.id)}
                  isAddedToDeadlines={addedIds.has(h.id)}
                />
              ))}
            </div>
          </section>
        ))
      )}

      {active && (
        <RegisterPanel
          hackathon={active}
          registration={regs[active.id]}
          onOpenOfficial={openOfficial}
          onConfirm={handleConfirm}
          onReset={(x) => clear(x.id)}
          onClose={() => setActiveId(null)}
        />
      )}

      <PostHackathonModal
        isOpen={isPostOpen}
        onClose={() => setIsPostOpen(false)}
        onSuccess={(h: Hackathon) => setPosted((prev) => [h, ...prev])}
      />
    </div>
  );
}