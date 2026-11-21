"use client";

import React from "react";
import { BookOpen, Users, Trophy, ShoppingBag, Sparkles } from "lucide-react";

export function MarqueeStrip() {
  const PILLS = [
    { label: "Academics", icon: BookOpen, soon: false },
    { label: "Communities", icon: Users, soon: false },
    { label: "Opportunities", icon: Trophy, soon: false },
    { label: "Marketplace", icon: ShoppingBag, soon: true },
    { label: "All together.", icon: Sparkles, soon: false, special: true },
  ];

  return (
    <div className="py-6 overflow-hidden border-y border-surface-border bg-surface-subtle/40 select-none">
      <div className="flex w-max animate-[shimmer_35s_linear_infinite] gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            {PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <div
                  key={`${i}-${pill.label}`}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border backdrop-blur-sm transition-transform duration-200 hover:scale-105 ${
                    pill.special
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-surface text-foreground border-surface-border shadow-sm"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${pill.special ? "text-white" : "text-primary"}`} />
                  <span>{pill.label}</span>
                  {pill.soon && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-violet-accent/15 text-violet-accent border border-violet-accent/25">
                      Soon
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

