"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Sparkles, User, Bell } from "lucide-react";
import { SoundToggle } from "@/components/sound/sound-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { DEMO_USERS } from "@/lib/constants/demo-users";

export function DesktopTopbar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const activeUser = DEMO_USERS[0].profile; // Default demo active user

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/resources?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header className="hidden md:flex sticky top-0 z-40 w-full h-16 items-center justify-between px-6 border-b border-surface-border bg-surface/85 backdrop-blur-md">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notes, PYQs, questions, hackathons..."
          className="w-full h-9 pl-10 pr-4 text-sm rounded-full bg-surface-subtle/80 border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
        />
      </form>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Sound Toggle */}
        <SoundToggle showLabel={false} />

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications Icon */}
        <button
          type="button"
          aria-label="View notifications"
          className="relative p-2 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
        </button>

        {/* College Verified Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium verified-gold-badge">
          <Sparkles className="w-3.5 h-3.5 text-gold-champagne animate-pulse" />
          <span className="font-semibold text-gold-champagne tracking-wide">BBDITM Verified</span>
        </div>

        {/* Profile Avatar & Link */}
        <Link
          href="/profile"
          className="flex items-center gap-2.5 p-1 pl-2 pr-3 rounded-full hover:bg-surface-subtle transition-all duration-200 border border-transparent hover:border-surface-border"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-xs border border-primary/20">
            {activeUser.full_name.charAt(0)}
          </div>
          <div className="hidden xl:flex flex-col text-left">
            <span className="text-xs font-semibold leading-tight">{activeUser.full_name}</span>
            <span className="text-[10px] text-foreground-secondary">CSE, 3rd Year</span>
          </div>
        </Link>
      </div>
    </header>
  );
}

