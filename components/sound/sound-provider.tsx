"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { soundEngine, SoundEffectType } from "@/lib/sound/sound-engine";

interface SoundContextType {
  isMuted: boolean;
  toggleSound: () => void;
  playSound: (type: SoundEffectType, options?: { pitchMultiplier?: number; volumeMultiplier?: number }) => void;
  playPop: () => void;
  playTick: () => void;
  playSuccess: () => void;
  playError: () => void;
}

const SoundContext = createContext<SoundContextType>({
  isMuted: false,
  toggleSound: () => {},
  playSound: () => {},
  playPop: () => {},
  playTick: () => {},
  playSuccess: () => {},
  playError: () => {},
});

export const useSound = () => useContext(SoundContext);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsMuted(soundEngine.getIsMuted());

    // Global click listener for ubiquitous interactive audio feedback
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check for opt-out attribute
      if (target.closest("[data-no-sound]")) {
        return;
      }

      // Check if clicked element or parent is interactive
      const interactiveEl = target.closest(
        'button, a, [role="button"], input[type="checkbox"], input[type="radio"], input[type="submit"], [role="tab"], [role="switch"], [role="menuitem"], [data-sound], summary, select'
      );

      if (interactiveEl) {
        const customSound = interactiveEl.getAttribute("data-sound") as SoundEffectType | null;
        if (customSound && ["pop", "tick", "success", "error"].includes(customSound)) {
          soundEngine.play(customSound);
        } else {
          soundEngine.play("pop");
        }
      }
    };

    // Attach global click handler
    document.addEventListener("click", handleGlobalClick, { capture: true, passive: true });

    return () => {
      document.removeEventListener("click", handleGlobalClick, { capture: true });
    };
  }, []);

  const toggleSound = useCallback(() => {
    const nextState = soundEngine.toggleMute();
    setIsMuted(nextState);
    if (!nextState) {
      // Play celebratory chime when unmuting
      soundEngine.play("success", { pitchMultiplier: 1.1 });
    }
  }, []);

  const playSound = useCallback(
    (type: SoundEffectType, options?: { pitchMultiplier?: number; volumeMultiplier?: number }) => {
      soundEngine.play(type, options);
    },
    []
  );

  const playPop = useCallback(() => soundEngine.play("pop"), []);
  const playTick = useCallback(() => soundEngine.play("tick"), []);
  const playSuccess = useCallback(() => soundEngine.play("success"), []);
  const playError = useCallback(() => soundEngine.play("error"), []);

  return (
    <SoundContext.Provider
      value={{
        isMuted: mounted ? isMuted : false,
        toggleSound,
        playSound,
        playPop,
        playTick,
        playSuccess,
        playError,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

