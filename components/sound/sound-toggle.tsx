"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

interface SoundToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function SoundToggle({ className = "", showLabel = false }: SoundToggleProps) {
  const { isMuted, toggleSound } = useSound();

  return (
    <button
      type="button"
      onClick={toggleSound}
      data-no-sound="true"
      aria-label={isMuted ? "Enable sound effects" : "Mute sound effects"}
      title={isMuted ? "Sound muted (click to unmute)" : "Sound enabled (click to mute)"}
      className={`relative inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
        isMuted
          ? "bg-surface/60 text-foreground-secondary border-surface-border hover:bg-surface-subtle"
          : "bg-primary/10 text-primary border-primary/25 hover:bg-primary/15"
      } ${className}`}
    >
      <span className="relative flex items-center justify-center w-4 h-4">
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-foreground-secondary" />
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-primary" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
          </>
        )}
      </span>
      {showLabel && (
        <span className="text-xs font-medium select-none">
          {isMuted ? "Muted" : "Sound On"}
        </span>
      )}
    </button>
  );
}

