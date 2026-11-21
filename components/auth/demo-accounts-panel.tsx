"use client";

import React from "react";
import { Sparkles, User, ShieldAlert, Trophy, Award } from "lucide-react";
import { DEMO_USERS, DemoUserCredential } from "@/lib/constants/demo-users";
import { useSound } from "@/hooks/use-sound";

interface DemoAccountsPanelProps {
  onSelect: (user: DemoUserCredential) => void;
}

export function DemoAccountsPanel({ onSelect }: DemoAccountsPanelProps) {
  const { playPop } = useSound();

  return (
    <div className="p-4 rounded-2xl bg-surface-subtle/80 border border-primary/20 shadow-sm mb-6">
      <div className="flex items-center justify-between pb-2 mb-3 border-b border-surface-border">
        <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Demo Mode: One-Click Quick Fill</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
          demo.nestora.dev
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {DEMO_USERS.map((user) => {
          const getIcon = () => {
            switch (user.role) {
              case "admin":
                return <ShieldAlert className="w-4 h-4 text-rose-500" />;
              case "organizer":
                return <Trophy className="w-4 h-4 text-amber-500" />;
              default:
                return <User className="w-4 h-4 text-primary" />;
            }
          };

          return (
            <button
              key={user.email}
              type="button"
              onClick={() => {
                playPop();
                onSelect(user);
              }}
              className="flex items-center gap-2.5 p-2 rounded-xl bg-surface hover:bg-surface-subtle border border-surface-border text-left transition-all duration-150 group hover:border-primary/40"
            >
              <div className="p-1.5 rounded-lg bg-surface-subtle group-hover:bg-primary/10 transition-colors">
                {getIcon()}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-foreground truncate group-hover:text-primary transition-colors">
                  {user.name}
                </span>
                <span className="text-[10px] text-foreground-secondary truncate">
                  {user.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-[10px] text-foreground-secondary mt-2 text-center">
        Click any role above to instantly auto-populate login credentials.
      </p>
    </div>
  );
}

