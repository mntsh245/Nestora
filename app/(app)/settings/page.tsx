"use client";

import React, { useState } from "react";
import {
  Settings,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  ShieldCheck,
  Download,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Lock,
} from "lucide-react";
import { useSound } from "@/hooks/use-sound";
import { useTheme } from "@/components/providers/theme-provider";
import { DEMO_USERS } from "@/lib/constants/demo-users";

export default function SettingsPage() {
  const { isMuted, toggleSound, playSuccess, playError } = useSound();
  const { resolvedTheme, toggleTheme } = useTheme();
  const user = DEMO_USERS[0].profile;

  const [isExported, setIsExported] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [isDeleted, setIsDeleted] = useState(false);

  const handleExportData = () => {
    playSuccess();
    setIsExported(true);

    const exportData = {
      platform: "NESTORA",
      dpdp_compliance: "DPDP Act 2023 Data Export",
      export_timestamp: new Date().toISOString(),
      student_profile: user,
      active_consents: {
        academic_data_processing: true,
        terms_and_integrity_code: true,
      },
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `nestora_student_data_${user.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmation.trim().toLowerCase() !== "delete my account") {
      playError();
      return;
    }

    playError();
    setIsDeleted(true);
    setShowDeleteModal(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary mb-2">
          <Settings className="w-3.5 h-3.5" />
          <span>User Preferences & Privacy</span>
        </div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
          Platform Settings
        </h1>
        <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
          Customize your sensory experience, sound preferences, and manage your DPDP data rights.
        </p>
      </div>

      {/* Preferences Section */}
      <div className="glass-panel rounded-3xl p-6 border border-surface-border shadow-card space-y-6">
        <h2 className="font-heading font-bold text-base text-foreground">
          Sensory & Theme Experience
        </h2>

        {/* Sound Toggle Row */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-border">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-surface-subtle text-primary border border-surface-border">
              {isMuted ? <VolumeX className="w-5 h-5 text-foreground-secondary" /> : <Volume2 className="w-5 h-5" />}
            </div>
            <div>
              <div className="font-bold text-sm text-foreground">Tactile Web Audio Feedback</div>
              <div className="text-xs text-foreground-secondary">
                Procedurally synthesized pops, ticks, and completion chimes for buttons and cards.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleSound}
            data-no-sound="true"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              isMuted
                ? "bg-surface-subtle text-foreground-secondary border-surface-border"
                : "bg-primary text-white border-primary shadow-sm"
            }`}
          >
            {isMuted ? "Audio Muted" : "Audio Active"}
          </button>
        </div>

        {/* Theme Toggle Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-surface-subtle text-amber-500 border border-surface-border">
              {resolvedTheme === "dark" ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5" />}
            </div>
            <div>
              <div className="font-bold text-sm text-foreground">Color Appearance</div>
              <div className="text-xs text-foreground-secondary">
                Currently running in <strong className="capitalize">{resolvedTheme} Mode</strong>.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl text-xs font-bold border border-surface-border bg-surface hover:bg-surface-subtle transition-all"
          >
            Switch to {resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>

      {/* DPDP Act 2023 Compliance Panel */}
      <div className="glass-panel rounded-3xl p-6 border border-surface-border shadow-card space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gold-champagne" />
            <h2 className="font-heading font-bold text-base text-foreground">
              DPDP Act 2023 Student Data Rights
            </h2>
          </div>
          <span className="text-[10px] uppercase font-bold verified-gold-badge px-2.5 py-0.5 rounded-full">
            Legal Compliance
          </span>
        </div>

        <p className="text-xs text-foreground-secondary leading-relaxed">
          In strict accordance with the Digital Personal Data Protection Act (DPDP), 2023, you have full sovereign access to inspect, export, or permanently erase all personal student data stored on NESTORA.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Export Data */}
          <div className="p-4 rounded-2xl bg-surface border border-surface-border space-y-3">
            <div className="flex items-center gap-2 font-bold text-xs text-foreground">
              <Download className="w-4 h-4 text-primary" />
              <span>Export Personal Archive</span>
            </div>
            <p className="text-[11px] text-foreground-secondary leading-normal">
              Download a machine-readable JSON copy of your profile, skills, deadlines, and activity logs.
            </p>
            <button
              type="button"
              onClick={handleExportData}
              className="w-full py-2 rounded-xl text-xs font-semibold bg-surface-subtle hover:bg-primary/10 hover:text-primary border border-surface-border transition-colors flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download My Data (JSON)</span>
            </button>
            {isExported && (
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Data export generated!
              </span>
            )}
          </div>

          {/* Delete Account */}
          <div className="p-4 rounded-2xl bg-surface border border-surface-border space-y-3">
            <div className="flex items-center gap-2 font-bold text-xs text-rose-600 dark:text-rose-400">
              <Trash2 className="w-4 h-4" />
              <span>Right to Erasure (Delete Account)</span>
            </div>
            <p className="text-[11px] text-foreground-secondary leading-normal">
              Permanently wipe your account, verified college domain link, and private deadlines.
            </p>
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="w-full py-2 rounded-xl text-xs font-semibold bg-rose-500/10 hover:bg-rose-600 hover:text-white text-rose-600 dark:text-rose-400 border border-rose-500/20 transition-colors flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Request Account Deletion</span>
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-surface border border-surface-border shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-rose-600 font-bold text-base">
              <AlertTriangle className="w-5 h-5" />
              <span>Confirm Account Deletion</span>
            </div>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              This action is permanent and cannot be undone. To confirm, please type <strong className="text-foreground font-mono">delete my account</strong> below.
            </p>
            <input
              type="text"
              value={deleteConfirmation}
              onChange={(e) => setDeleteConfirmation(e.target.value)}
              placeholder="delete my account"
              className="w-full h-10 px-3 text-xs rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 h-10 rounded-xl border border-surface-border text-foreground hover:bg-surface-subtle text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md"
              >
                Permanently Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleted && (
        <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-xs font-semibold text-rose-600 dark:text-rose-400 text-center animate-in fade-in">
          Account deletion request registered under DPDP Act 2023. You will be logged out in demo mode.
        </div>
      )}
    </div>
  );
}
