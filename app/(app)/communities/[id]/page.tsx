"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Users,
  Send,
  Pin,
  Sparkles,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { INITIAL_COMMUNITIES, INITIAL_POSTS } from "@/lib/mock-data";
import { Community, Post } from "@/types/database.types";
import { PostCard } from "@/components/communities/post-card";
import { ReportDialog } from "@/components/shared/report-dialog";
import { useSound } from "@/hooks/use-sound";

export default function CommunityFeedPage() {
  const params = useParams();
  const { playSuccess, playPop } = useSound();

  const slug = (params?.id as string) || "bbditm-campus";
  const community = INITIAL_COMMUNITIES.find((c) => c.slug === slug) || INITIAL_COMMUNITIES[0];

  const [posts, setPosts] = useState<Post[]>(
    INITIAL_POSTS.filter((p) => p.community_id === community.id || true)
  );

  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isAnnouncement, setIsAnnouncement] = useState(false);
  const [reportingPost, setReportingPost] = useState<Post | null>(null);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    playSuccess();

    const created: Post = {
      id: `post-${Date.now()}`,
      community_id: community.id,
      author_id: "usr-demo-aarav",
      content: content.trim(),
      image_url: imageUrl.trim() || undefined,
      is_announcement: isAnnouncement,
      likes_count: 1,
      comments_count: 0,
      is_hidden: false,
      author: {
        id: "usr-demo-aarav",
        college_id: "col-bbditm",
        email: "student@demo.nestora.dev",
        full_name: "Aarav Sharma",
        branch: "Computer Science & Engineering",
        year_of_study: 3,
        skills: ["React", "Python"],
        interests: ["Web Dev"],
        role: "student",
        is_verified: true,
        is_banned: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      created_at: new Date().toISOString(),
    };

    setPosts([created, ...posts]);
    setContent("");
    setImageUrl("");
    setIsAnnouncement(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Back button */}
      <Link
        href="/communities"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Communities</span>
      </Link>

      {/* Community Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-surface-border shadow-card relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary">
              <Users className="w-3.5 h-3.5" />
              <span>Campus Circle</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
              {community.name}
            </h1>
            <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
              {community.description}
            </p>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-surface border border-surface-border text-center shrink-0">
            <span className="font-heading font-extrabold text-lg text-primary">
              {community.members_count}
            </span>
            <span className="text-[10px] text-foreground-secondary block">Verified Students</span>
          </div>
        </div>
      </div>

      {/* New Post Composer */}
      <form onSubmit={handleCreatePost} className="glass-panel rounded-3xl p-5 border border-surface-border shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
            A
          </div>
          <span className="text-xs font-semibold text-foreground">
            Share an update, project showcase, or campus query...
          </span>
        </div>

        <textarea
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's happening on campus? Keep discussions constructive and helpful..."
          required
          className="w-full p-3 rounded-2xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs sm:text-sm"
        />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
          {/* Optional image input */}
          <div className="relative flex-1">
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Optional image URL (e.g. https://...)"
              className="w-full h-9 px-3 text-xs rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex items-center justify-end gap-2 shrink-0">
            {/* Announcement toggle for organizers */}
            <label className="flex items-center gap-1.5 text-xs text-foreground-secondary cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAnnouncement}
                onChange={(e) => setIsAnnouncement(e.target.checked)}
                className="rounded text-amber-500 focus:ring-amber-500 h-3.5 w-3.5"
              />
              <span className="text-[11px] font-semibold">Pin as Announcement</span>
            </label>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post</span>
            </button>
          </div>
        </div>
      </form>

      {/* Posts Feed */}
      <div className="space-y-5">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onReport={(p) => setReportingPost(p)}
          />
        ))}
      </div>

      {/* Universal Report Dialog */}
      <ReportDialog
        isOpen={!!reportingPost}
        onClose={() => setReportingPost(null)}
        contentType="post"
        contentTitle={reportingPost?.content.slice(0, 40) + "..."}
      />
    </div>
  );
}
