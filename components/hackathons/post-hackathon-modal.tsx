"use client";

import React, { useState } from "react";
import { X, Trophy, Sparkles, AlertCircle } from "lucide-react";
import { Hackathon, HackathonMode } from "@/types/database.types";
import { useSound } from "@/hooks/use-sound";

interface PostHackathonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newHack: Hackathon) => void;
}

export function PostHackathonModal({ isOpen, onClose, onSuccess }: PostHackathonModalProps) {
  const { playSuccess, playError } = useSound();

  const [title, setTitle] = useState("");
  const [organizerName, setOrganizerName] = useState("BBDITM Tech Club");
  const [description, setDescription] = useState("");
  const [prizePool, setPrizePool] = useState("₹1,00,000");
  const [mode, setMode] = useState<HackathonMode>("Hybrid");
  const [deadline, setDeadline] = useState(
    new Date(Date.now() + 15 * 86400000).toISOString().split("T")[0]
  );
  const [eventDate, setEventDate] = useState(
    new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0]
  );
  const [registrationUrl, setRegistrationUrl] = useState("https://unstop.com");
  const [tagsStr, setTagsStr] = useState("AI, Web3, Innovation");
  const [bannerUrl, setBannerUrl] = useState(
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim() || !description.trim()) {
      playError();
      setErrorMsg("Please provide hackathon title and description.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      playSuccess();

      const created: Hackathon = {
        id: `hack-${Date.now()}`,
        title,
        organizer_name: organizerName,
        description,
        banner_url: bannerUrl,
        prize_pool: prizePool,
        mode,
        deadline: new Date(deadline).toISOString(),
        event_date: new Date(eventDate).toISOString(),
        eligibility: "Open to all verified college students across branches",
        registration_url: registrationUrl,
        tags: tagsStr.split(",").map((t) => t.trim()).filter(Boolean),
        is_featured: true,
        created_at: new Date().toISOString(),
      };

      onSuccess(created);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-surface border border-surface-border p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-foreground">Post Hackathon / Opportunity</h3>
              <p className="text-[11px] text-foreground-secondary">
                Organizer privilege: share competitions and campus innovation challenges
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

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Competition Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. National Smart Mobility Hackathon 2026"
              required
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-foreground">Organizer / Host Organization</label>
              <input
                type="text"
                value={organizerName}
                onChange={(e) => setOrganizerName(e.target.value)}
                required
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Prize Pool</label>
              <input
                type="text"
                value={prizePool}
                onChange={(e) => setPrizePool(e.target.value)}
                placeholder="₹2,50,000 + Swag"
                required
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-foreground">Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as HackathonMode)}
                className="w-full h-10 px-2 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Deadline Date</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                className="w-full h-10 px-2 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Event Date</label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                required
                className="w-full h-10 px-2 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-foreground">Registration Web Link</label>
            <input
              type="url"
              value={registrationUrl}
              onChange={(e) => setRegistrationUrl(e.target.value)}
              placeholder="https://..."
              required
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-foreground">Overview & Tracks</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Highlight problem statements, team sizes, and eligibility requirements..."
              required
              className="w-full p-2.5 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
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
                  <Trophy className="w-4 h-4" />
                  <span>Publish Hackathon</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
