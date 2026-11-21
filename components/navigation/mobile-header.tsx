"use client";

import React from "react";
import Link from "next/link";
import { Layers, Search } from "lucide-react";
import { SoundToggle } from "@/components/sound/sound-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function MobileHeader() {
  return (
    <header className="md:hidden sticky top-0 z-40 w-full h-14 px-4 flex items-center justify-between border-b border-surface-border bg-surface/90 backdrop-blur-md">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-primary to-violet-accent flex items-center justify-center text-white shadow-sm">
          <Layers className="w-4 h-4 text-white" />
        </div>
        <span className="font-heading font-extrabold text-base tracking-tight bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">
          NESTORA
        </span>
      </Link>

      <div className="flex items-center gap-2">
        <Link
          href="/resources"
          aria-label="Search resources"
          className="p-1.5 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
        >
          <Search className="w-4 h-4" />
        </Link>
        <SoundToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}

