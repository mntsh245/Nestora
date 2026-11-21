"use client";

import React, { useState } from "react";
import { Heart, MessageSquare, Pin, Send, Flag, Sparkles } from "lucide-react";
import { Post, Comment } from "@/types/database.types";
import { formatRelativeTime } from "@/lib/utils";
import { useSound } from "@/hooks/use-sound";

interface PostCardProps {
  post: Post;
  onReport: (post: Post) => void;
}

export function PostCard({ post, onReport }: PostCardProps) {
  const { playSuccess, playPop } = useSound();

  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [hasLiked, setHasLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: `comm-sample-${post.id}`,
      post_id: post.id,
      author_id: "usr-demo-priya",
      content: "Great update! Looking forward to collaborating.",
      is_hidden: false,
      author: {
        id: "usr-demo-priya",
        college_id: "col-bbditm",
        email: "priya@demo.nestora.dev",
        full_name: "Priya Patel",
        branch: "Electronics & Communication",
        year_of_study: 2,
        skills: ["IoT"],
        interests: ["Robotics"],
        role: "student",
        is_verified: true,
        is_banned: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      created_at: new Date(Date.now() - 3600000).toISOString(),
    },
  ]);
  const [commentText, setCommentText] = useState("");

  const handleToggleLike = () => {
    playPop();
    if (hasLiked) {
      setLikesCount((c) => c - 1);
      setHasLiked(false);
    } else {
      setLikesCount((c) => c + 1);
      setHasLiked(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    playSuccess();

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      post_id: post.id,
      author_id: "usr-demo-aarav",
      content: commentText.trim(),
      is_hidden: false,
      author: {
        id: "usr-demo-aarav",
        college_id: "col-bbditm",
        email: "student@demo.nestora.dev",
        full_name: "Aarav Sharma",
        branch: "Computer Science & Engineering",
        year_of_study: 3,
        skills: ["React"],
        interests: ["Web Dev"],
        role: "student",
        is_verified: true,
        is_banned: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      created_at: new Date().toISOString(),
    };

    setComments([...comments, newComment]);
    setCommentText("");
  };

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-surface-border shadow-card space-y-4">
      {/* Pinned announcement banner */}
      {post.is_announcement && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          <Pin className="w-3.5 h-3.5" />
          <span>Official Pinned Announcement</span>
        </div>
      )}

      {/* Author Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
            {post.author?.full_name?.charAt(0) || "U"}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-bold text-sm text-foreground">
                {post.author?.full_name || "Campus Member"}
              </span>
              <span className="text-[10px] text-foreground-secondary">
                • {post.author?.branch || "CSE"}
              </span>
            </div>
            <span className="text-[10px] text-foreground-secondary">
              {formatRelativeTime(post.created_at)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onReport(post)}
          className="p-1.5 rounded-full text-foreground-secondary hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
          title="Report Post"
        >
          <Flag className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Content */}
      <div className="text-xs sm:text-sm text-foreground leading-relaxed whitespace-pre-line">
        {post.content}
      </div>

      {/* Image if any */}
      {post.image_url && (
        <div className="rounded-2xl overflow-hidden border border-surface-border max-h-80">
          <img src={post.image_url} alt="Post media" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Footer Likes & Comments Count */}
      <div className="pt-2 border-t border-surface-border flex items-center justify-between text-xs text-foreground-secondary">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleToggleLike}
            className={`flex items-center gap-1.5 font-semibold transition-transform active:scale-125 ${
              hasLiked ? "text-rose-500" : "hover:text-foreground"
            }`}
          >
            <Heart className={`w-4 h-4 ${hasLiked ? "fill-rose-500 stroke-rose-500" : ""}`} />
            <span>{likesCount}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playPop();
              setShowComments(!showComments);
            }}
            className="flex items-center gap-1.5 font-semibold hover:text-foreground"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{comments.length} Comments</span>
          </button>
        </div>

        <span className="text-[10px]">Verified Student Post</span>
      </div>

      {/* Comments Drawer */}
      {showComments && (
        <div className="pt-3 border-t border-surface-border space-y-3 animate-in fade-in">
          {/* Comments List */}
          <div className="space-y-2">
            {comments.map((comm) => (
              <div key={comm.id} className="p-3 rounded-2xl bg-surface-subtle/80 text-xs space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-foreground">
                    {comm.author?.full_name}
                  </span>
                  <span className="text-foreground-secondary text-[10px]">
                    {formatRelativeTime(comm.created_at)}
                  </span>
                </div>
                <p className="text-foreground leading-relaxed">{comm.content}</p>
              </div>
            ))}
          </div>

          {/* New Comment Input */}
          <form onSubmit={handleAddComment} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a constructive student comment..."
              className="flex-1 h-9 px-3 text-xs rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              className="h-9 px-3 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover flex items-center gap-1 shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Reply</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
