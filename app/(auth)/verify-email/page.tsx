// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { useSearchParams, useRouter } from "next/navigation";
// import { Mail, CheckCircle2, RefreshCw, ArrowRight, Sparkles } from "lucide-react";
// import { useSound } from "@/hooks/use-sound";

// export default function VerifyEmailPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const email = searchParams.get("email") || "your-college-email@bbditm.ac.in";
//   const { playSuccess, playPop } = useSound();

//   const [cooldown, setCooldown] = useState(60);
//   const [isResent, setIsResent] = useState(false);

//   useEffect(() => {
//     if (cooldown > 0) {
//       const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [cooldown]);

//   const handleResend = () => {
//     if (cooldown > 0) return;
//     playPop();
//     setCooldown(60);
//     setIsResent(true);
//     setTimeout(() => setIsResent(false), 4000);
//   };

//   const handleSimulateVerification = () => {
//     playSuccess();
//     if (typeof window !== "undefined") {
//       localStorage.setItem("nestora_active_email", email);
//     }
//     router.push("/dashboard");
//   };

//   return (
//     <div className="w-full max-w-md mx-auto text-center space-y-6">
//       <div className="w-16 h-16 mx-auto rounded-3xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-lg">
//         <Mail className="w-8 h-8" />
//       </div>

//       <div className="space-y-2">
//         <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
//           Verify Your College Email
//         </h1>
//         <p className="text-sm text-foreground-secondary leading-relaxed">
//           We&apos;ve dispatched a secure verification link to:
//         </p>
//         <p className="font-mono text-xs font-bold text-primary px-3 py-1.5 rounded-xl bg-surface-subtle border border-surface-border inline-block max-w-full truncate">
//           {email}
//         </p>
//       </div>

//       <div className="p-4 rounded-2xl bg-surface border border-surface-border text-xs text-foreground-secondary leading-normal space-y-2">
//         <p>
//           Click the link in your college inbox to confirm institutional enrollment and activate your verified badge.
//         </p>
//         <p className="text-[11px] text-foreground-secondary">
//           Check your institutional spam folder or departmental junk box if not received within 2 minutes.
//         </p>
//       </div>

//       {isResent && (
//         <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1.5 animate-in fade-in">
//           <CheckCircle2 className="w-4 h-4" />
//           <span>New verification link dispatched!</span>
//         </div>
//       )}

//       {/* Resend Cooldown Button */}
//       <div className="space-y-3">
//         <button
//           type="button"
//           onClick={handleResend}
//           disabled={cooldown > 0}
//           className="w-full h-11 rounded-xl text-xs font-semibold border border-surface-border bg-surface hover:bg-surface-subtle disabled:opacity-50 flex items-center justify-center gap-2 transition-colors"
//         >
//           <RefreshCw className={`w-3.5 h-3.5 ${cooldown > 0 ? "animate-spin" : ""}`} />
//           <span>
//             {cooldown > 0 ? `Resend email in ${cooldown}s` : "Resend Verification Email"}
//           </span>
//         </button>

//         {/* Demo Fast-Track Button */}
//         <button
//           type="button"
//           onClick={handleSimulateVerification}
//           className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
//         >
//           <Sparkles className="w-4 h-4 text-gold-champagne" />
//           <span>Simulate Email Click & Enter Campus &rarr;</span>
//         </button>
//       </div>

//       <div className="pt-4 border-t border-surface-border text-xs text-foreground-secondary">
//         Wrong college email?{" "}
//         <Link href="/signup" className="font-bold text-primary hover:underline">
//           Re-enter credentials
//         </Link>
//       </div>
//     </div>
//   );
// }


"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";
import { AlertCircle, MailCheck } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 60;

function VerifyForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { playSuccess, playError } = useSound();

  const email = params.get("email") ?? "";
  const mode = params.get("mode") === "signup" ? "signup" : "login";

  const supabase = useMemo(
    () =>
      createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      ),
    []
  );

  const [code, setCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [info, setInfo] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const verify = async (token: string) => {
    setIsLoading(true);
    setErrorMsg("");
    const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
    setIsLoading(false);

    if (error) {
      playError();
      setCode("");
      setErrorMsg("That code is wrong or has expired. Check the latest email or request a new code.");
      return;
    }
    playSuccess();
    router.push(mode === "signup" ? "/onboarding" : "/dashboard");
    router.refresh();
  };

  const onChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, CODE_LENGTH);
    setCode(digits);
    setErrorMsg("");
    if (digits.length === CODE_LENGTH) verify(digits);
  };

  const resend = async () => {
    setErrorMsg("");
    setInfo("");
    const res = await fetch("/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, mode: "login" }),
    });
    if (res.ok) {
      setInfo("New code sent. Only the latest one works.");
      setCooldown(RESEND_SECONDS);
    } else {
      setErrorMsg((await res.json()).error ?? "Could not resend the code.");
    }
  };

  if (!email) {
    return (
      <div>
        <h1 className="na-display text-3xl">No email to verify</h1>
        <p className="mt-2 text-sm text-[var(--ink)]/70">Start from the sign-in page so we know where to send the code.</p>
        <Link href="/login" className="mt-4 inline-block font-bold text-[var(--indigo)] underline">Go to sign in</Link>
      </div>
    );
  }

  return (
    <div>
      <MailCheck className="h-8 w-8 text-[var(--indigo)]" />
      <h1 className="na-display mt-3 text-3xl">Check your college email</h1>
      <p className="mt-2 text-sm text-[var(--ink)]/70">
        We sent a 6-digit code to <b className="text-[var(--ink)]">{email}</b>. It expires in a few minutes.
      </p>

      <form onSubmit={(e) => { e.preventDefault(); if (code.length === CODE_LENGTH) verify(code); }} className="mt-6 space-y-4">
        {errorMsg && (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm font-semibold text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {info && <p className="rounded-lg bg-[var(--hi)]/40 p-3 text-sm font-semibold">{info}</p>}

        <label htmlFor="otp" className="sr-only">6-digit code</label>
        <input
          id="otp"
          className="na-otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          maxLength={CODE_LENGTH}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          placeholder="000000"
        />

        <button
          type="submit"
          disabled={isLoading || code.length !== CODE_LENGTH}
          className="bg-primary flex h-12 w-full items-center justify-center rounded-lg text-sm font-bold text-white disabled:opacity-50"
        >
          {isLoading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : "Verify and continue"}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--ink)]/15 pt-5 text-sm">
        <button type="button" onClick={resend} disabled={cooldown > 0} className="font-bold text-[var(--indigo)] underline disabled:no-underline disabled:opacity-50">
          {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
        </button>
        <Link href="/login" className="text-[var(--ink)]/70 hover:text-[var(--indigo)]">Use a different email</Link>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyForm />
    </Suspense>
  );
}