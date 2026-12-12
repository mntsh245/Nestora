// //app/(app)/hackathons/[id]/page.tsx
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import {
//   ArrowLeft,
//   Trophy,
//   Calendar,
//   Clock,
//   ExternalLink,
//   PlusCircle,
//   Sparkles,
//   Users,
//   CheckCircle2,
// } from "lucide-react";
// import { INITIAL_HACKATHONS } from "@/lib/mock-data";
// import { Hackathon, Deadline } from "@/types/database.types";
// import { formatDate } from "@/lib/utils";
// import { TeammatesBoard } from "@/components/hackathons/teammates-board";
// import { useSound } from "@/hooks/use-sound";

// export default function HackathonDetailPage() {
//   const params = useParams();
//   const { playSuccess, playPop } = useSound();

//   const hackId = (params?.id as string) || "hack-1";
//   const hack = INITIAL_HACKATHONS.find((h) => h.id === hackId) || INITIAL_HACKATHONS[0];

//   const [isAdded, setIsAdded] = useState(false);
//   const [toastMsg, setToastMsg] = useState("");

//   const handleAddToDeadlines = () => {
//     playSuccess();
//     setIsAdded(true);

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

//   return (
//     <div className="space-y-6 max-w-5xl mx-auto">
//       {/* Back button */}
//       <Link
//         href="/hackathons"
//         className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
//       >
//         <ArrowLeft className="w-4 h-4" />
//         <span>Back to Hackathons Hub</span>
//       </Link>

//       {/* Toast alert */}
//       {toastMsg && (
//         <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2 animate-in fade-in">
//           <CheckCircle2 className="w-4 h-4 shrink-0" />
//           <span>{toastMsg}</span>
//         </div>
//       )}

//       {/* Main Hackathon Showcase */}
//       <div className="glass-panel rounded-3xl overflow-hidden border border-surface-border shadow-card">
//         {hack.banner_url && (
//           <div className="relative h-60 sm:h-72 w-full overflow-hidden">
//             <img src={hack.banner_url} alt={hack.title} className="w-full h-full object-cover" />
//             <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />

//             <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
//               <div className="space-y-1">
//                 <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
//                   {hack.organizer_name}
//                 </span>
//                 <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
//                   {hack.title}
//                 </h1>
//                 <div className="flex items-center gap-3 text-xs text-white/80">
//                   <span>Mode: {hack.mode}</span>
//                   <span>•</span>
//                   <span>Prize Pool: {hack.prize_pool}</span>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2 shrink-0">
//                 <button
//                   type="button"
//                   onClick={handleAddToDeadlines}
//                   disabled={isAdded}
//                   className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 shadow-md transition-all ${
//                     isAdded
//                       ? "bg-emerald-600 text-white border-emerald-500"
//                       : "bg-white text-slate-950 hover:bg-slate-100 border-white"
//                   }`}
//                 >
//                   <PlusCircle className="w-4 h-4" />
//                   <span>{isAdded ? "In Deadlines" : "Add to Deadlines"}</span>
//                 </button>

//                 <a
//                   href={hack.registration_url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="px-4 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white shadow-md flex items-center gap-1.5 transition-all"
//                 >
//                   <span>Official Registration</span>
//                   <ExternalLink className="w-3.5 h-3.5" />
//                 </a>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Overview Body */}
//         <div className="p-6 sm:p-8 space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
//             <div className="p-4 rounded-2xl bg-surface-subtle/80 border border-surface-border">
//               <span className="text-foreground-secondary font-medium">Registration Closes:</span>
//               <div className="font-bold text-foreground text-sm mt-0.5">{formatDate(hack.deadline)}</div>
//             </div>

//             <div className="p-4 rounded-2xl bg-surface-subtle/80 border border-surface-border">
//               <span className="text-foreground-secondary font-medium">Hackathon Hack Date:</span>
//               <div className="font-bold text-foreground text-sm mt-0.5">{formatDate(hack.event_date)}</div>
//             </div>

//             <div className="p-4 rounded-2xl bg-surface-subtle/80 border border-surface-border">
//               <span className="text-foreground-secondary font-medium">Eligibility:</span>
//               <div className="font-bold text-foreground text-sm mt-0.5">{hack.eligibility}</div>
//             </div>
//           </div>

//           <div className="space-y-2">
//             <h3 className="font-heading font-bold text-base text-foreground">
//               About This Hackathon
//             </h3>
//             <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
//               {hack.description}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Sub-Board: Teammates */}
//       <TeammatesBoard hackathonId={hack.id} />
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  PlusCircle,
  CheckCircle2,
} from "lucide-react";
import { INITIAL_HACKATHONS } from "@/lib/mock-data";
import { Deadline } from "@/types/database.types";
import { formatDate } from "@/lib/utils";
import { TeammatesBoard } from "@/components/hackathons/teammates-board";
import { useSound } from "@/hooks/use-sound";
import { useHackathons } from "@/hooks/use-hackathons";

export default function HackathonDetailPage() {
  const params = useParams();
  const { playSuccess } = useSound();

  const hackId = (params?.id as string) || "hack-1";
  const { hackathons, isLoading } = useHackathons();
  const hack =
    hackathons.find((h) => h.id === hackId) ??
    INITIAL_HACKATHONS.find((h) => h.id === hackId) ??
    INITIAL_HACKATHONS[0];

  const [isAdded, setIsAdded] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const handleAddToDeadlines = () => {
    playSuccess();
    setIsAdded(true);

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

  if (isLoading) return <p className="p-6 text-sm">Loading hackathon...</p>;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Back button */}
      <Link
        href="/hackathons"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Hackathons Hub</span>
      </Link>

      {/* Toast alert */}
      {toastMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Main Hackathon Showcase */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-surface-border shadow-card">
        {hack.banner_url ? (
          <div className="relative h-60 sm:h-72 w-full overflow-hidden">
            <img src={hack.banner_url} alt={hack.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {hack.organizer_name}
                </span>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  {hack.title}
                </h1>
                <div className="flex items-center gap-3 text-xs text-white/80">
                  <span>Mode: {hack.mode}</span>
                  <span>•</span>
                  <span>Prize Pool: {hack.prize_pool}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleAddToDeadlines}
                  disabled={isAdded}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 shadow-md transition-all ${isAdded
                    ? "bg-emerald-600 text-white border-emerald-500"
                    : "bg-white text-slate-950 hover:bg-slate-100 border-white"
                    }`}
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{isAdded ? "In Deadlines" : "Add to Deadlines"}</span>
                </button>

                <a
                  href={hack.registration_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white shadow-md flex items-center gap-1.5 transition-all"
                >
                  <span>Official Registration</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 pb-0 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {hack.organizer_name}
              </span>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
                {hack.title}
              </h1>
              <div className="flex items-center gap-3 text-xs text-foreground-secondary">
                <span>Mode: {hack.mode}</span>
                <span>•</span>
                <span>Prize Pool: {hack.prize_pool}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleAddToDeadlines}
                disabled={isAdded}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 shadow-md transition-all ${isAdded
                  ? "bg-emerald-600 text-white border-emerald-500"
                  : "bg-surface text-foreground hover:bg-surface-subtle border-surface-border"
                  }`}
              >
                <PlusCircle className="w-4 h-4" />
                <span>{isAdded ? "In Deadlines" : "Add to Deadlines"}</span>
              </button>

              <a
                href={hack.registration_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white shadow-md flex items-center gap-1.5 transition-all"
              >
                <span>Official Registration</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Overview Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-surface-subtle/80 border border-surface-border">
              <span className="text-foreground-secondary font-medium">Registration Closes:</span>
              <div className="font-bold text-foreground text-sm mt-0.5">{formatDate(hack.deadline)}</div>
            </div>

            <div className="p-4 rounded-2xl bg-surface-subtle/80 border border-surface-border">
              <span className="text-foreground-secondary font-medium">Hackathon Hack Date:</span>
              <div className="font-bold text-foreground text-sm mt-0.5">{formatDate(hack.event_date)}</div>
            </div>

            <div className="p-4 rounded-2xl bg-surface-subtle/80 border border-surface-border">
              <span className="text-foreground-secondary font-medium">Eligibility:</span>
              <div className="font-bold text-foreground text-sm mt-0.5">{hack.eligibility}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-heading font-bold text-base text-foreground">
              About This Hackathon
            </h3>
            <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
              {hack.description}
            </p>
          </div>
        </div>
      </div>

      {/* Sub-Board: Teammates */}
      <TeammatesBoard hackathonId={hack.id} />
    </div>
  );
}