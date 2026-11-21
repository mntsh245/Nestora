"use client";

import React, { useState } from "react";
import { MessageSquarePlus, CheckCircle2, ArrowRight, Sparkles, Upload } from "lucide-react";
import { ResourceRequest } from "@/types/database.types";
import { useSound } from "@/hooks/use-sound";

interface ResourceRequestsViewProps {
  onFulfill: (subject: string, semester: number, branch: string) => void;
}

const INITIAL_REQUESTS: ResourceRequest[] = [
  {
    id: "req-1",
    subject: "Microprocessor & Microcontrollers (KEC-502)",
    branch: "Electronics & Communication",
    semester: 5,
    description: "Looking for 2023-2024 sessional test papers and 8086 addressing mode handwritten summary.",
    requested_by: "usr-demo-priya",
    is_fulfilled: false,
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: "req-2",
    subject: "Compiler Design (KCS-601)",
    branch: "Computer Science & Engineering",
    semester: 6,
    description: "Need solved numericals on FIRST and FOLLOW sets with LL(1) parse table construction.",
    requested_by: "usr-demo-aarav",
    is_fulfilled: false,
    created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    id: "req-3",
    subject: "Engineering Mathematics-II",
    branch: "Computer Science & Engineering",
    semester: 2,
    description: "Formula cheat sheet for Differential Equations and Laplace Transforms.",
    requested_by: "usr-demo-student",
    is_fulfilled: true,
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
  },
];

export function ResourceRequestsView({ onFulfill }: ResourceRequestsViewProps) {
  const { playSuccess, playPop } = useSound();
  const [requests, setRequests] = useState<ResourceRequest[]>(INITIAL_REQUESTS);
  const [isCreating, setIsCreating] = useState(false);
  const [newSubject, setNewSubject] = useState("");
  const [newBranch, setNewBranch] = useState("Computer Science & Engineering");
  const [newSemester, setNewSemester] = useState(3);
  const [newDesc, setNewDesc] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim()) return;

    playSuccess();
    const created: ResourceRequest = {
      id: `req-${Date.now()}`,
      subject: newSubject,
      branch: newBranch,
      semester: newSemester,
      description: newDesc,
      requested_by: "usr-demo-aarav",
      is_fulfilled: false,
      created_at: new Date().toISOString(),
    };

    setRequests([created, ...requests]);
    setNewSubject("");
    setNewDesc("");
    setIsCreating(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Request Trigger */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl bg-surface border border-surface-border">
        <div>
          <h3 className="font-heading font-bold text-base text-foreground">
            Student Resource Requests
          </h3>
          <p className="text-xs text-foreground-secondary">
            Can&apos;t find specific notes or question papers? Ask classmates or fulfill an existing request.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playPop();
            setIsCreating(!isCreating);
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center gap-1.5 shrink-0"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{isCreating ? "Close Form" : "Request Study Material"}</span>
        </button>
      </div>

      {/* Request Creator Form */}
      {isCreating && (
        <form onSubmit={handleCreate} className="p-6 rounded-3xl bg-surface-subtle/80 border border-primary/20 space-y-3.5 text-xs animate-in fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1 sm:col-span-1">
              <label className="font-semibold text-foreground">Subject Name</label>
              <input
                type="text"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="e.g. Computer Networks"
                required
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Branch</label>
              <select
                value={newBranch}
                onChange={(e) => setNewBranch(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                <option value="Computer Science & Engineering">CSE</option>
                <option value="Information Technology">IT</option>
                <option value="Electronics & Communication">ECE</option>
                <option value="Mechanical Engineering">Mechanical</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Semester</label>
              <select
                value={newSemester}
                onChange={(e) => setNewSemester(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-foreground">Details / Specific Chapters Needed</label>
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="e.g. Need Unit 3 and Unit 4 handwritten notes or solved 2024 papers"
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center gap-1.5"
          >
            <span>Post Request to Campus</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      )}

      {/* Requests Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {requests.map((req) => (
          <div key={req.id} className="p-5 rounded-3xl bg-surface border border-surface-border shadow-sm flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  Sem {req.semester} • {req.branch}
                </span>
                {req.is_fulfilled ? (
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Fulfilled
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-amber-500">
                    Open Request
                  </span>
                )}
              </div>

              <h4 className="font-heading font-bold text-sm text-foreground mb-1">
                {req.subject}
              </h4>
              <p className="text-xs text-foreground-secondary line-clamp-2 leading-relaxed">
                {req.description}
              </p>
            </div>

            <div className="pt-3 border-t border-surface-border flex items-center justify-between">
              <span className="text-[10px] text-foreground-secondary">
                Posted by Student
              </span>

              {!req.is_fulfilled && (
                <button
                  type="button"
                  onClick={() => onFulfill(req.subject, req.semester, req.branch)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-primary/10 text-primary hover:bg-primary hover:text-white border border-primary/20 transition-all flex items-center gap-1"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Fulfill by Uploading</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
