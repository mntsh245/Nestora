"use client";

import React, { useState } from "react";
import { X, HelpCircle, Sparkles, AlertCircle, Image as ImageIcon } from "lucide-react";
import { Question, QuestionCategory } from "@/types/database.types";
import { useSound } from "@/hooks/use-sound";

interface AskQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newQ: Question) => void;
}

const CATEGORIES: QuestionCategory[] = ["Academics", "Tech", "Projects", "Campus Info", "Placements"];

export function AskQuestionModal({ isOpen, onClose, onSuccess }: AskQuestionModalProps) {
  const { playSuccess, playError } = useSound();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<QuestionCategory>("Academics");
  const [imageUrl, setImageUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim() || !body.trim()) {
      playError();
      setErrorMsg("Please provide both a question headline and details.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      playSuccess();

      const newQuestion: Question = {
        id: `q-${Date.now()}`,
        title,
        body,
        category,
        image_url: imageUrl.trim() || undefined,
        author_id: "usr-demo-aarav",
        college_id: "col-bbditm",
        answers_count: 0,
        is_hidden: false,
        author: {
          id: "usr-demo-aarav",
          college_id: "col-bbditm",
          email: "student@demo.nestora.dev",
          full_name: "Aarav Sharma",
          branch: "Computer Science & Engineering",
          year_of_study: 3,
          skills: ["React", "Python"],
          interests: ["DSA"],
          role: "student",
          is_verified: true,
          is_banned: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      onSuccess(newQuestion);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-surface border border-surface-border p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-violet-accent/15 text-violet-accent">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-foreground">Ask Campus HelpDesk</h3>
              <p className="text-[11px] text-foreground-secondary">
                Get verified guidance from students and faculty coordinators
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Category</label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                    category === cat
                      ? "bg-violet-accent text-white border-violet-accent shadow-sm"
                      : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-foreground">Question Headline</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Best resources to prepare for AKTU Microprocessor end-sem exam?"
              required
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-foreground">Detailed Description & Code / Context</label>
            <textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Provide enough details for peers and seniors to give actionable answers..."
              required
              className="w-full p-2.5 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-foreground flex items-center justify-between">
              <span>Optional Diagram / Code Screenshot URL</span>
              <span className="text-[10px] text-foreground-secondary font-normal">Direct image link</span>
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/... or cloud image URL"
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-10 rounded-xl border border-surface-border text-foreground hover:bg-surface-subtle font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 h-10 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold shadow-md flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <HelpCircle className="w-4 h-4" />
                  <span>Post Question</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
