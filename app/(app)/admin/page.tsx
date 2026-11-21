"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  EyeOff,
  UserX,
  AlertTriangle,
  Sparkles,
  Lock,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { Report } from "@/types/database.types";
import { INITIAL_REPORTS } from "@/lib/mock-data";
import { useSound } from "@/hooks/use-sound";

export default function AdminModerationPage() {
  const { playSuccess, playError, playPop } = useSound();

  const [reports, setReports] = useState<Report[]>([
    INITIAL_REPORTS[0],
    {
      id: "rep-2",
      reporter_id: "usr-demo-priya",
      content_type: "post",
      content_id: "post-fake-2",
      reason: "User offering paid proxy assignment writing services (Academic Integrity violation).",
      status: "pending",
      created_at: new Date(Date.now() - 7200000).toISOString(),
    },
    {
      id: "rep-3",
      reporter_id: "usr-demo-vikram",
      content_type: "question",
      content_id: "q-fake-3",
      reason: "Live examination question leaked during ongoing sessional exam.",
      status: "pending",
      created_at: new Date(Date.now() - 14400000).toISOString(),
    },
  ]);

  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const handleHideContent = (reportId: string) => {
    playSuccess();
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: "resolved" } : r))
    );
    setActionNotice("Content successfully hidden from campus library and feeds.");
    setTimeout(() => setActionNotice(null), 4000);
  };

  const handleBanUser = (reportId: string) => {
    playError();
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: "resolved" } : r))
    );
    setActionNotice("Student account banned. Institutional access revoked.");
    setTimeout(() => setActionNotice(null), 4000);
  };

  const handleDismiss = (reportId: string) => {
    playPop();
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: "dismissed" } : r))
    );
    setActionNotice("Report reviewed and dismissed.");
    setTimeout(() => setActionNotice(null), 4000);
  };

  const pendingReports = reports.filter((r) => r.status === "pending");

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Campus Safety & Academic Integrity</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
            Moderation Queue & Safety Panel
          </h1>
          <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
            Review reported materials, enforce academic honesty rules, and manage user suspensions.
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-surface border border-surface-border text-center shrink-0">
          <span className="font-heading font-extrabold text-lg text-rose-600 dark:text-rose-400">
            {pendingReports.length}
          </span>
          <span className="text-[10px] text-foreground-secondary block">Pending Action</span>
        </div>
      </div>

      {actionNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Safety Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="glass-panel p-4 rounded-3xl border border-surface-border flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-foreground">Domain Verification</div>
            <div className="text-[10px] text-foreground-secondary">100% Locked to College Domains</div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-3xl border border-surface-border flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-primary/10 text-primary">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-foreground">DPDP Act 2023 Guard</div>
            <div className="text-[10px] text-foreground-secondary">Data minimization active</div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-3xl border border-surface-border flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-500">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-foreground">Rate Limiting</div>
            <div className="text-[10px] text-foreground-secondary">Brute-force protections enabled</div>
          </div>
        </div>
      </div>

      {/* Reports Table / Card List */}
      <div className="glass-panel rounded-3xl p-6 border border-surface-border shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <h2 className="font-heading font-bold text-base text-foreground">
            Flagged Items Awaiting Review
          </h2>
          <span className="text-xs text-foreground-secondary">
            Strict academic code enforcement
          </span>
        </div>

        {pendingReports.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h4 className="font-heading font-bold text-foreground">Moderation Queue Clear!</h4>
            <p className="text-xs text-foreground-secondary">
              No pending reports. All student content complies with campus policies.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingReports.map((r) => (
              <div
                key={r.id}
                className="p-5 rounded-2xl bg-surface border border-surface-border space-y-3"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                      Type: {r.content_type}
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      Report ID: {r.id}
                    </span>
                  </div>
                  <span className="text-[11px] text-foreground-secondary">
                    Logged 2 hours ago
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-subtle text-xs text-foreground leading-relaxed">
                  <strong>Report Reason:</strong> {r.reason}
                </div>

                {/* Moderation Actions */}
                <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-surface-border text-xs">
                  <button
                    type="button"
                    onClick={() => handleDismiss(r.id)}
                    className="px-3 py-1.5 rounded-xl border border-surface-border text-foreground-secondary hover:text-foreground hover:bg-surface-subtle font-semibold"
                  >
                    Dismiss Report
                  </button>

                  <button
                    type="button"
                    onClick={() => handleHideContent(r.id)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500 hover:text-white font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide Content</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleBanUser(r.id)}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <UserX className="w-3.5 h-3.5" />
                    <span>Ban Student Account</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
