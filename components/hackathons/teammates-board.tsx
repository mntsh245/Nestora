"use client";

import React, { useState } from "react";
import { Users, Plus, MessageCircle, Mail, ExternalLink, Sparkles, Check } from "lucide-react";
import { TeamPost } from "@/types/database.types";
import { INITIAL_TEAM_POSTS } from "@/lib/mock-data";
import { useSound } from "@/hooks/use-sound";

interface TeammatesBoardProps {
  hackathonId: string;
}

export function TeammatesBoard({ hackathonId }: TeammatesBoardProps) {
  const { playSuccess, playPop } = useSound();
  const [posts, setPosts] = useState<TeamPost[]>(
    INITIAL_TEAM_POSTS.filter((p) => p.hackathon_id === hackathonId || true)
  );

  const [isPosting, setIsPosting] = useState(false);
  const [title, setTitle] = useState("");
  const [skillsStr, setSkillsStr] = useState("React, Tailwind, Node.js");
  const [currentMembers, setCurrentMembers] = useState(2);
  const [maxMembers, setMaxMembers] = useState(4);
  const [contactType, setContactType] = useState<"whatsapp" | "email">("whatsapp");
  const [contactValue, setContactValue] = useState("");

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !contactValue.trim()) return;

    playSuccess();

    const created: TeamPost = {
      id: `team-${Date.now()}`,
      hackathon_id: hackathonId,
      author_id: "usr-demo-aarav",
      title,
      skills_needed: skillsStr.split(",").map((s) => s.trim()).filter(Boolean),
      current_members_count: currentMembers,
      max_members: maxMembers,
      contact_type: contactType,
      contact_value: contactValue,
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
    };

    setPosts([created, ...posts]);
    setTitle("");
    setContactValue("");
    setIsPosting(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Post Trigger */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl bg-surface border border-surface-border">
        <div>
          <h3 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <span>Looking for Teammates Board</span>
          </h3>
          <p className="text-xs text-foreground-secondary">
            Find skill-matched classmates and connect directly via verified WhatsApp or student email.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playPop();
            setIsPosting(!isPosting);
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isPosting ? "Close Form" : "Post Team Request"}</span>
        </button>
      </div>

      {/* Creator Form */}
      {isPosting && (
        <form onSubmit={handleCreatePost} className="p-6 rounded-3xl bg-surface-subtle/80 border border-primary/20 space-y-3.5 text-xs animate-in fade-in">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Request Headline</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Need 1 UI/UX Designer and 1 FastAPI Dev for Smart Education track"
              required
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1 sm:col-span-1">
              <label className="font-semibold text-foreground">Skills Needed (comma separated)</label>
              <input
                type="text"
                value={skillsStr}
                onChange={(e) => setSkillsStr(e.target.value)}
                placeholder="Figma, React, Tailwind, Python"
                required
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Current Members</label>
              <input
                type="number"
                min={1}
                max={5}
                value={currentMembers}
                onChange={(e) => setCurrentMembers(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Target Team Size</label>
              <input
                type="number"
                min={2}
                max={6}
                value={maxMembers}
                onChange={(e) => setMaxMembers(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-foreground">Contact Method</label>
              <select
                value={contactType}
                onChange={(e) => setContactType(e.target.value as "whatsapp" | "email")}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                <option value="whatsapp">WhatsApp Link / Phone</option>
                <option value="email">College Email Address</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Contact Value</label>
              <input
                type="text"
                value={contactValue}
                onChange={(e) => setContactValue(e.target.value)}
                placeholder={contactType === "whatsapp" ? "https://wa.me/919876543210 or 9876543210" : "student@bbditm.ac.in"}
                required
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Publish Teammate Request</span>
          </button>
        </form>
      )}

      {/* Cards Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map((post) => (
          <div key={post.id} className="glass-panel rounded-3xl p-5 border border-surface-border shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-surface-border text-xs">
                <span className="font-bold text-foreground truncate max-w-[150px]">
                  {post.author?.full_name}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary">
                  {post.current_members_count} / {post.max_members} Members Filled
                </span>
              </div>

              <h4 className="font-heading font-bold text-sm text-foreground mb-2">
                {post.title}
              </h4>

              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-foreground-secondary tracking-wider">
                  Skills Needed:
                </span>
                <div className="flex flex-wrap gap-1">
                  {post.skills_needed.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-surface-subtle text-foreground border border-surface-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-surface-border flex items-center justify-between">
              <span className="text-[10px] text-foreground-secondary">
                Verified Student
              </span>

              {post.contact_type === "whatsapp" ? (
                <a
                  href={post.contact_value.startsWith("http") ? post.contact_value : `https://wa.me/${post.contact_value.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Connect via WhatsApp</span>
                </a>
              ) : (
                <a
                  href={`mailto:${post.contact_value}?subject=Connecting for Hackathon Team on NESTORA`}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white shadow-sm flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Connect via Email</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
