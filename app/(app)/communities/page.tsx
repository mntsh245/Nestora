"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Users, GraduationCap, Code, Globe, Cpu, Sparkles, ArrowRight } from "lucide-react";
import { INITIAL_COMMUNITIES } from "@/lib/mock-data";
import { Community } from "@/types/database.types";
import { useSound } from "@/hooks/use-sound";

export default function CommunitiesPage() {
  const { playPop } = useSound();
  const [communities] = useState<Community[]>(INITIAL_COMMUNITIES);

  const autoCommunities = communities.filter((c) => c.type !== "interest");
  const interestCommunities = communities.filter((c) => c.type === "interest");

  const getIcon = (slug: string) => {
    switch (slug) {
      case "bbditm-campus":
        return <GraduationCap className="w-6 h-6 text-primary" />;
      case "cse-department":
        return <Code className="w-6 h-6 text-violet-accent" />;
      case "web-development":
        return <Globe className="w-6 h-6 text-emerald-500" />;
      case "dsa-competitive-programming":
        return <Cpu className="w-6 h-6 text-amber-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary mb-2">
          <Users className="w-3.5 h-3.5" />
          <span>Campus Discussion Circles</span>
        </div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
          Communities & Guilds
        </h1>
        <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
          Auto-enrolled institutional groups plus student-led tech and coding guilds.
        </p>
      </div>

      {/* Auto-Enrolled Campus Circles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            <span>Your Auto-Enrolled Campus Circles</span>
          </h2>
          <span className="text-xs text-foreground-secondary">
            Enrolled based on your verified domain & branch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {autoCommunities.map((comm) => (
            <Link
              key={comm.id}
              href={`/communities/${comm.slug}`}
              className="glass-panel rounded-3xl p-6 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-border">
                  <div className="p-3 rounded-2xl bg-surface-subtle border border-surface-border group-hover:scale-105 transition-transform">
                    {getIcon(comm.slug)}
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {comm.members_count} Students Enrolled
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base text-foreground group-hover:text-primary transition-colors mb-1">
                  {comm.name}
                </h3>
                <p className="text-xs text-foreground-secondary leading-relaxed">
                  {comm.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-surface-border flex items-center justify-between text-xs text-primary font-bold">
                <span>Enter Community Feed</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Interest Guilds */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-accent" />
            <span>Tech Guilds & Interest Circles</span>
          </h2>
          <span className="text-xs text-foreground-secondary">
            Open across all departments
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {interestCommunities.map((comm) => (
            <Link
              key={comm.id}
              href={`/communities/${comm.slug}`}
              className="glass-panel rounded-3xl p-5 border border-surface-border shadow-card hover:shadow-card-hover transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-border">
                  <div className="p-2.5 rounded-2xl bg-surface-subtle border border-surface-border">
                    {getIcon(comm.slug)}
                  </div>
                  <span className="text-[11px] font-semibold text-foreground-secondary">
                    {comm.members_count} Members
                  </span>
                </div>

                <h3 className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors mb-1">
                  {comm.name}
                </h3>
                <p className="text-xs text-foreground-secondary line-clamp-2 leading-relaxed">
                  {comm.description}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-surface-border flex items-center justify-between text-xs text-primary font-bold">
                <span>View Discussions</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
