"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  HelpCircle,
  Trophy,
  CalendarCheck,
  Users,
  User,
  ShieldAlert,
  Settings,
  Sparkles,
  Layers,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Resource Library", href: "/resources", icon: BookOpen, badge: "PYQs" },
  { label: "HelpDesk Q&A", href: "/helpdesk", icon: HelpCircle },
  { label: "Hackathons", href: "/hackathons", icon: Trophy, badge: "Active" },
  { label: "Deadlines", href: "/deadlines", icon: CalendarCheck },
  { label: "Communities", href: "/communities", icon: Users },
  { label: "My Profile", href: "/profile", icon: User },
  { label: "Moderation", href: "/admin", icon: ShieldAlert, badge: "Admin" },
];

export function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 border-r border-surface-border bg-surface select-none z-50">
      {/* Brand Header */}
      <div className="flex items-center gap-3 h-16 px-6 border-b border-surface-border">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary via-violet-600 to-lavender-accent flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-lg tracking-tight bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">
              NESTORA
            </span>
            <span className="text-[10px] text-foreground-secondary -mt-1 font-medium">
              Student World
            </span>
          </div>
        </Link>
      </div>

      {/* Nav List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-foreground-secondary uppercase">
          Menu
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-primary text-white shadow-sm font-semibold"
                  : "text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-foreground-secondary"}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-surface-subtle text-foreground-secondary border border-surface-border"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Settings & College Affiliation */}
      <div className="p-4 border-t border-surface-border space-y-2">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-foreground-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>Settings & Privacy</span>
        </Link>

        <div className="p-3 rounded-xl bg-surface-subtle/80 border border-surface-border text-xs flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-semibold text-foreground text-[11px]">Campus Affiliation</span>
            <span className="text-[10px] text-foreground-secondary truncate max-w-[130px]">bbditm.ac.in</span>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Connected to campus network" />
        </div>
      </div>
    </aside>
  );
}

