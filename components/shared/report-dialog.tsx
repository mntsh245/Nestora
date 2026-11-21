"use client";

import React, { useState } from "react";
import { Flag, X, CheckCircle2, AlertCircle } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

interface ReportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  contentType: "resource" | "question" | "answer" | "post" | "comment" | "user";
  contentTitle?: string;
}

const REPORT_REASONS = [
  "Academic Misconduct / Cheating (Solved live exams)",
  "Copyright Infringement / Commercial Textbook",
  "Incorrect or Misleading Academic Content",
  "Harassment / Hate Speech / Inappropriate",
  "Spam / Commercial Promotion / Outsider Activity",
];

export function ReportDialog({ isOpen, onClose, contentType, contentTitle }: ReportDialogProps) {
  const { playSuccess, playError } = useSound();
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSuccess();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-3xl bg-surface border border-surface-border p-6 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2 text-rose-500 font-bold text-sm">
            <Flag className="w-4 h-4" />
            <span>Report Content for Moderation</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-2 animate-in fade-in">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h4 className="font-heading font-bold text-foreground">Report Received</h4>
            <p className="text-xs text-foreground-secondary max-w-xs mx-auto">
              Campus moderators will review this content against NESTORA academic guidelines.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {contentTitle && (
              <div className="p-2.5 rounded-xl bg-surface-subtle border border-surface-border">
                <span className="text-foreground-secondary text-[11px]">Flagging item:</span>
                <p className="font-semibold text-foreground truncate">{contentTitle}</p>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Primary Reason</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                {REPORT_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Additional Notes (Optional)</label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Explain why this content violates academic integrity..."
                className="w-full p-2.5 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-10 rounded-xl border border-surface-border text-foreground hover:bg-surface-subtle font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-md"
              >
                Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
