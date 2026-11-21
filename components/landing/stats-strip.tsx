"use client";

import React, { useState, useEffect, useRef } from "react";
import { BookOpen, HelpCircle, Trophy, ShieldCheck } from "lucide-react";

interface StatItem {
  icon: React.ElementType;
  target: number;
  suffix: string;
  label: string;
  color: string;
}

const STATS: StatItem[] = [
  { icon: BookOpen, target: 12400, suffix: "+", label: "Resources Shared", color: "text-primary" },
  { icon: HelpCircle, target: 4850, suffix: "+", label: "Questions Answered", color: "text-violet-accent" },
  { icon: Trophy, target: 180, suffix: "+", label: "Hackathons Curated", color: "text-amber-500" },
  { icon: ShieldCheck, target: 100, suffix: "%", label: "College Verified", color: "text-gold-champagne" },
];

export function StatsStrip() {
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1800; // 1.8 seconds
          const startTime = performance.now();

          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            setCounts(STATS.map((stat) => Math.floor(easeProgress * stat.target)));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={containerRef} className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-surface-border shadow-card">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex flex-col items-center text-center p-3">
                <div className={`p-3 rounded-2xl bg-surface-subtle border border-surface-border mb-3 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground">
                  {counts[idx].toLocaleString()}
                  <span>{stat.suffix}</span>
                </div>
                <div className="text-xs sm:text-sm font-medium text-foreground-secondary mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-6 pt-4 border-t border-surface-border text-center">
          <p className="text-[11px] text-foreground-secondary italic">
            * Metrics derived from pilot partner institutions and campus community activity (simulated demo dataset).
          </p>
        </div>
      </div>
    </section>
  );
}

