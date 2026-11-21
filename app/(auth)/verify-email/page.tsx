"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Mail, CheckCircle2, RefreshCw, ArrowRight, Sparkles } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "your-college-email@bbditm.ac.in";
  const { playSuccess, playPop } = useSound();

  const [cooldown, setCooldown] = useState(60);
  const [isResent, setIsResent] = useState(false);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleResend = () => {
    if (cooldown > 0) return;
    playPop();
    setCooldown(60);
    setIsResent(true);
    setTimeout(() => setIsResent(false), 4000);
  };

  const handleSimulateVerification = () => {
    playSuccess();
    if (typeof window !== "undefined") {
      localStorage.setItem("nestora_active_email", email);
    }
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-md mx-auto text-center space-y-6">
      <div className="w-16 h-16 mx-auto rounded-3xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-lg">
        <Mail className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
          Verify Your College Email
        </h1>
        <p className="text-sm text-foreground-secondary leading-relaxed">
          We&apos;ve dispatched a secure verification link to:
        </p>
        <p className="font-mono text-xs font-bold text-primary px-3 py-1.5 rounded-xl bg-surface-subtle border border-surface-border inline-block max-w-full truncate">
          {email}
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-surface border border-surface-border text-xs text-foreground-secondary leading-normal space-y-2">
        <p>
          Click the link in your college inbox to confirm institutional enrollment and activate your verified badge.
        </p>
        <p className="text-[11px] text-foreground-secondary">
          Check your institutional spam folder or departmental junk box if not received within 2 minutes.
        </p>
      </div>

      {isResent && (
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1.5 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>New verification link dispatched!</span>
        </div>
      )}

      {/* Resend Cooldown Button */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={handleResend}
          disabled={cooldown > 0}
          className="w-full h-11 rounded-xl text-xs font-semibold border border-surface-border bg-surface hover:bg-surface-subtle disabled:opacity-50 flex items-center justify-center gap-2 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${cooldown > 0 ? "animate-spin" : ""}`} />
          <span>
            {cooldown > 0 ? `Resend email in ${cooldown}s` : "Resend Verification Email"}
          </span>
        </button>

        {/* Demo Fast-Track Button */}
        <button
          type="button"
          onClick={handleSimulateVerification}
          className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-gold-champagne" />
          <span>Simulate Email Click & Enter Campus &rarr;</span>
        </button>
      </div>

      <div className="pt-4 border-t border-surface-border text-xs text-foreground-secondary">
        Wrong college email?{" "}
        <Link href="/signup" className="font-bold text-primary hover:underline">
          Re-enter credentials
        </Link>
      </div>
    </div>
  );
}

