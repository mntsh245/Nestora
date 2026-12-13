// "use client";

// import React, { useState, useMemo } from "react";
// import {
//   Search,
//   Filter,
//   Plus,
//   BookOpen,
//   Sparkles,
//   SlidersHorizontal,
//   ThumbsUp,
//   Download,
//   Bookmark,
//   MessageSquare,
// } from "lucide-react";
// import { INITIAL_RESOURCES } from "@/lib/mock-data";
// import { Resource, ResourceType } from "@/types/database.types";
// import { ResourceCard } from "@/components/resources/resource-card";
// import { PdfPreviewModal } from "@/components/resources/pdf-preview-modal";
// import { UploadResourceSheet } from "@/components/resources/upload-resource-sheet";
// import { ResourceRequestsView } from "@/components/resources/resource-requests-view";
// import { ReportDialog } from "@/components/shared/report-dialog";
// import { useSound } from "@/hooks/use-sound";

// export default function ResourcesPage() {
//   const { playSuccess, playPop } = useSound();

//   const [resources, setResources] = useState<Resource[]>(INITIAL_RESOURCES);
//   const [activeTab, setActiveTab] = useState<"catalog" | "requests">("catalog");

//   // Filters
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedBranch, setSelectedBranch] = useState("all");
//   const [selectedSemester, setSelectedSemester] = useState<number | "all">("all");
//   const [selectedType, setSelectedType] = useState<string>("all");

//   // Interaction State
//   const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
//   const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

//   // Modals
//   const [previewResource, setPreviewResource] = useState<Resource | null>(null);
//   const [isUploadOpen, setIsUploadOpen] = useState(false);
//   const [reportingResource, setReportingResource] = useState<Resource | null>(null);

//   // Filter logic
//   const filteredResources = useMemo(() => {
//     return resources.filter((res) => {
//       // Search
//       if (searchQuery.trim()) {
//         const q = searchQuery.toLowerCase();
//         const matches =
//           res.title.toLowerCase().includes(q) ||
//           res.subject.toLowerCase().includes(q) ||
//           res.description.toLowerCase().includes(q);
//         if (!matches) return false;
//       }

//       // Branch
//       if (selectedBranch !== "all" && res.branch !== selectedBranch) {
//         return false;
//       }

//       // Semester
//       if (selectedSemester !== "all" && res.semester !== selectedSemester) {
//         return false;
//       }

//       // Type
//       if (selectedType !== "all" && res.type !== selectedType) {
//         return false;
//       }

//       return true;
//     });
//   }, [resources, searchQuery, selectedBranch, selectedSemester, selectedType]);

//   const handleVote = (id: string) => {
//     setResources((prev) =>
//       prev.map((r) => {
//         if (r.id === id) {
//           const hasVoted = votedIds.has(id);
//           return {
//             ...r,
//             upvotes_count: hasVoted ? r.upvotes_count - 1 : r.upvotes_count + 1,
//           };
//         }
//         return r;
//       })
//     );

//     setVotedIds((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       return next;
//     });
//   };

//   const handleBookmark = (id: string) => {
//     setBookmarkedIds((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       return next;
//     });
//   };

//   const handleDownload = (res: Resource) => {
//     playSuccess();
//     setResources((prev) =>
//       prev.map((r) => (r.id === res.id ? { ...r, downloads_count: r.downloads_count + 1 } : r))
//     );
//     // Trigger virtual download
//     const link = document.createElement("a");
//     link.href = res.file_url;
//     link.download = `${res.title.replace(/\s+/g, "_")}.pdf`;
//     link.target = "_blank";
//     link.click();
//   };

//   const handleUploadSuccess = (newRes: Resource) => {
//     setResources([newRes, ...resources]);
//   };

//   const handleFulfillRequest = (subject: string, semester: number, branch: string) => {
//     setIsUploadOpen(true);
//   };

//   return (
//     <div className="space-y-6">
//       {/* Top Header & Upload Action */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//         <div>
//           <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary mb-2">
//             <BookOpen className="w-3.5 h-3.5" />
//             <span>Campus Resource Archive</span>
//           </div>
//           <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
//             Resource Library & Solved PYQs
//           </h1>
//           <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
//             Verified study notes, past 5-year university exam papers, and syllabus cheat sheets.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => {
//             playPop();
//             setIsUploadOpen(true);
//           }}
//           className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 shrink-0 transform hover:-translate-y-0.5"
//         >
//           <Plus className="w-4 h-4" />
//           <span>Upload Notes / PYQ</span>
//         </button>
//       </div>

//       {/* Tabs: Catalog vs Requests */}
//       <div className="flex items-center gap-2 border-b border-surface-border pb-3">
//         <button
//           type="button"
//           onClick={() => {
//             playPop();
//             setActiveTab("catalog");
//           }}
//           className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
//             activeTab === "catalog"
//               ? "bg-primary text-white shadow-sm"
//               : "text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
//           }`}
//         >
//           All Study Materials ({filteredResources.length})
//         </button>

//         <button
//           type="button"
//           onClick={() => {
//             playPop();
//             setActiveTab("requests");
//           }}
//           className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
//             activeTab === "requests"
//               ? "bg-primary text-white shadow-sm"
//               : "text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
//           }`}
//         >
//           <MessageSquare className="w-3.5 h-3.5" />
//           <span>Resource Requests (3)</span>
//         </button>
//       </div>

//       {activeTab === "catalog" ? (
//         <>
//           {/* Search & Filter Toolbar */}
//           <div className="glass-panel p-4 sm:p-5 rounded-3xl border border-surface-border shadow-sm space-y-4">
//             {/* Search Input */}
//             <div className="relative">
//               <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
//               <input
//                 type="search"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search by topic, subject code, or keyword (e.g. Trees, Compiler, Operating Systems)..."
//                 className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-2xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
//               />
//             </div>

//             {/* Filter Pills Row */}
//             <div className="flex flex-wrap items-center gap-2 text-xs">
//               <span className="font-semibold text-foreground-secondary flex items-center gap-1 pr-1">
//                 <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
//                 <span>Filters:</span>
//               </span>

//               {/* Branch Select */}
//               <select
//                 value={selectedBranch}
//                 onChange={(e) => {
//                   playPop();
//                   setSelectedBranch(e.target.value);
//                 }}
//                 className="h-8 px-3 rounded-full bg-surface border border-surface-border text-foreground text-xs font-medium focus:outline-none focus:ring-1 focus:ring-primary"
//               >
//                 <option value="all">All Branches</option>
//                 <option value="Computer Science & Engineering">CSE</option>
//                 <option value="Information Technology">IT</option>
//                 <option value="Electronics & Communication">ECE</option>
//                 <option value="Mechanical Engineering">Mechanical</option>
//               </select>

//               {/* Semester Select */}
//               <select
//                 value={selectedSemester}
//                 onChange={(e) => {
//                   playPop();
//                   setSelectedSemester(e.target.value === "all" ? "all" : Number(e.target.value));
//                 }}
//                 className="h-8 px-3 rounded-full bg-surface border border-surface-border text-foreground text-xs font-medium focus:outline-none focus:ring-1 focus:ring-primary"
//               >
//                 <option value="all">All Semesters</option>
//                 {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
//                   <option key={s} value={s}>
//                     Semester {s}
//                   </option>
//                 ))}
//               </select>

//               {/* Type Filter Chips */}
//               <div className="flex items-center gap-1.5 flex-wrap">
//                 {[
//                   { label: "All Types", value: "all" },
//                   { label: "Notes", value: "notes" },
//                   { label: "Solved PYQs", value: "pyq" },
//                   { label: "Cheat Sheets", value: "cheat_sheet" },
//                   { label: "Lab Guides", value: "guide" },
//                 ].map((t) => (
//                   <button
//                     key={t.value}
//                     type="button"
//                     onClick={() => {
//                       playPop();
//                       setSelectedType(t.value);
//                     }}
//                     className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
//                       selectedType === t.value
//                         ? "bg-primary text-white border-primary shadow-sm"
//                         : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
//                     }`}
//                   >
//                     {t.label}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Resources Cards Grid */}
//           {filteredResources.length === 0 ? (
//             <div className="p-12 rounded-3xl bg-surface border border-surface-border text-center space-y-3">
//               <BookOpen className="w-12 h-12 text-foreground-secondary/40 mx-auto" />
//               <h3 className="font-heading font-bold text-base text-foreground">No Resources Found</h3>
//               <p className="text-xs text-foreground-secondary max-w-sm mx-auto">
//                 No study materials match your current search and filters. Be the first to upload notes for this subject!
//               </p>
//               <button
//                 type="button"
//                 onClick={() => setIsUploadOpen(true)}
//                 className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md inline-flex items-center gap-1.5 mt-2"
//               >
//                 <Plus className="w-4 h-4" />
//                 <span>Upload Now</span>
//               </button>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//               {filteredResources.map((res) => (
//                 <ResourceCard
//                   key={res.id}
//                   resource={res}
//                   onPreview={(r) => setPreviewResource(r)}
//                   onVote={handleVote}
//                   onBookmark={handleBookmark}
//                   onReport={(r) => setReportingResource(r)}
//                   onDownload={handleDownload}
//                   hasVoted={votedIds.has(res.id)}
//                   hasBookmarked={bookmarkedIds.has(res.id)}
//                 />
//               ))}
//             </div>
//           )}
//         </>
//       ) : (
//         /* Requests Tab */
//         <ResourceRequestsView onFulfill={handleFulfillRequest} />
//       )}

//       {/* PDF Preview Modal */}
//       <PdfPreviewModal
//         resource={previewResource}
//         onClose={() => setPreviewResource(null)}
//         onDownload={handleDownload}
//       />

//       {/* Upload Sheet */}
//       <UploadResourceSheet
//         isOpen={isUploadOpen}
//         onClose={() => setIsUploadOpen(false)}
//         onSuccess={handleUploadSuccess}
//       />

//       {/* Universal Report Dialog */}
//       <ReportDialog
//         isOpen={!!reportingResource}
//         onClose={() => setReportingResource(null)}
//         contentType="resource"
//         contentTitle={reportingResource?.title}
//       />
//     </div>
//   );
// }




"use client";

import React, { useMemo, useState } from "react";
import { Search, Eye, Download, FolderOpen } from "lucide-react";
import { MATERIALS, COURSES, TYPE_LABEL, driveLinks, Material } from "@/lib/content/study-materials";
import { StudyDecor } from "@/components/resources/study-decor";
import "@/components/resources/study-desk.css";

type Tab = "all" | "notes" | "pyq";

const TABS: { value: Tab; label: string }[] = [
  { value: "all", label: "Everything" },
  { value: "notes", label: "Notes" },
  { value: "pyq", label: "Previous year questions" },
];

const isNew = (m: Material) => Date.now() - new Date(m.added).getTime() < 14 * 86_400_000;

export default function ResourcesPage() {
  const [course, setCourse] = useState<string>("all");
  const [semester, setSemester] = useState<number | "all">("all");
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATERIALS.filter((m) => course === "all" || m.course === course)
      .filter((m) => semester === "all" || m.semester === semester)
      .filter((m) => (tab === "all" ? true : tab === "pyq" ? m.type === "pyq" : m.type !== "pyq"))
      .filter((m) => !q || m.title.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q));
  }, [course, semester, tab, query]);

  // Group by course + semester + subject. PYQs show the newest exam year first.
  const groups = useMemo(() => {
    const map = new Map<string, { subject: string; course: string; semester: number; items: Material[] }>();
    for (const m of filtered) {
      const key = `${m.course}|${m.semester}|${m.subject}`;
      if (!map.has(key)) map.set(key, { subject: m.subject, course: m.course, semester: m.semester, items: [] });
      map.get(key)!.items.push(m);
    }
    return Array.from(map.values())
      .sort((a, b) => a.course.localeCompare(b.course) || a.semester - b.semester || a.subject.localeCompare(b.subject))
      .map((g) => ({
        ...g,
        items: g.items.sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title)),
      }));
  }, [filtered]);

  return (
    <div className="rs">
      <StudyDecor />

      <header>
        <p className="rs-hand text-lg">Uploaded by the NESTORA team. Free for verified students.</p>
        <h1 className="mt-1 text-3xl sm:text-5xl">
          Study <span className="rs-hl">notes</span> &amp; <span className="rs-hl-pink">previous year questions</span>
        </h1>
        <p className="rs-soft mt-3 max-w-xl">
          Pick your course and semester, then open or download. Every file is checked before it goes up.
        </p>
      </header>

      <div className="mt-6 space-y-3">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
          <input
            type="search"
            className="rs-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a subject or topic (Compiler Design, DBMS...)"
            aria-label="Search study materials"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rs-label">Course:</span>
          {["all", ...COURSES].map((c) => (
            <button key={c} type="button" className="rs-chip" aria-pressed={course === c} onClick={() => setCourse(c)}>
              {c === "all" ? "All courses" : c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rs-label">Semester:</span>
          {(["all", 1, 2, 3, 4, 5, 6, 7, 8] as const).map((s) => (
            <button key={s} type="button" className="rs-chip" aria-pressed={semester === s} onClick={() => setSemester(s)}>
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
      </div>

      <div role="tablist" className="mt-7 flex flex-wrap gap-2 border-b-2 border-[var(--ink)]">
        {TABS.map((t) => (
          <button key={t.value} role="tab" type="button" className="rs-tab" aria-selected={tab === t.value} onClick={() => setTab(t.value)}>
            {t.label}
          </button>
        ))}
      </div>

      <p className="rs-soft mt-4">
        {filtered.length} file{filtered.length === 1 ? "" : "s"}
      </p>

      {groups.length === 0 ? (
        <div className="mt-6 max-w-md rounded-lg border-2 border-[var(--ink)] bg-white p-6">
          <h2 className="text-xl">Nothing here yet</h2>
          <p className="rs-soft mt-1">
            Notes for this course and semester are on the way. Try another semester or clear the search.
          </p>
        </div>
      ) : (
        groups.map((g) => (
          <section key={`${g.course}-${g.semester}-${g.subject}`} className="rs-group">
            <h2>
              <span className="rs-hl-mint">{g.subject}</span>
            </h2>
            <p className="rs-soft">
              {g.course} · Semester {g.semester}
            </p>

            <ul className="rs-list">
              {g.items.map((m) => {
                const links = driveLinks(m.drive);
                return (
                  <li key={m.id} className="rs-row">
                    <div>
                      <p className="rs-title">
                        {m.title}
                        {isNew(m) && <span className="rs-new">New</span>}
                      </p>
                      <p className="rs-soft">
                        {TYPE_LABEL[m.type]}
                        {m.year ? ` · Exam year ${m.year}` : ""}
                        {m.author ? ` · by ${m.author}` : ""}
                      </p>
                    </div>

                    {links ? (
                      <div className="rs-actions">
                        <a href={links.view} target="_blank" rel="noopener noreferrer" className="rs-btn">
                          {links.isFolder ? <FolderOpen className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          {links.isFolder ? "Open folder" : "View"}
                        </a>
                        {links.download && (
                          <a href={links.download} target="_blank" rel="noopener noreferrer" className="rs-btn rs-btn-primary">
                            <Download className="h-4 w-4" />
                            Download
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="rs-soon">Link coming soon</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
