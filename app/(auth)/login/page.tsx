"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, AlertCircle } from "lucide-react";
import { DemoAccountsPanel } from "@/components/auth/demo-accounts-panel";
import { DemoUserCredential } from "@/lib/constants/demo-users";
import { isAllowedCollegeEmail } from "@/lib/constants/colleges";
import { useSound } from "@/hooks/use-sound";

export default function LoginPage() {
  const router = useRouter();
  const { playSuccess, playError } = useSound();

  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSelectDemo = (user: DemoUserCredential) => {
    setEmail(user.email);
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const clean = email.trim().toLowerCase();

    if (!isAllowedCollegeEmail(clean).isAllowed) {
      playError();
      setErrorMsg("Use your college email, for example rollnumber@bbditm.ac.in.");
      return;
    }

    // Demo accounts cannot receive email, so they skip the code.
    // Remove this block before going live.
    if (clean.endsWith("@demo.nestora.dev")) {
      localStorage.setItem("nestora_active_email", clean);
      playSuccess();
      router.push("/dashboard");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: clean, mode: "login" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      playSuccess();
      router.push(`/verify-email?email=${encodeURIComponent(clean)}&mode=login`);
    } catch (err) {
      playError();
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="na-display text-3xl">Sign in to NESTORA</h1>
      <p className="mt-2 text-sm text-[var(--ink)]/70">
        Enter your college email. We will send a 6-digit code to confirm it is you.
      </p>

      <div className="mt-5"><DemoAccountsPanel onSelect={handleSelectDemo} /></div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {errorMsg && (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm font-semibold text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-bold">College email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (errorMsg) setErrorMsg(""); }}
              placeholder="rollnumber@bbditm.ac.in"
              required
              className="h-12 w-full rounded-lg border-2 border-[var(--ink)]/30 bg-white pl-10 pr-4 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-primary flex h-12 w-full items-center justify-center rounded-lg text-sm font-bold text-white disabled:opacity-60"
        >
          {isLoading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : "Send my code"}
        </button>
      </form>

      <p className="mt-6 border-t border-[var(--ink)]/15 pt-5 text-center text-sm text-[var(--ink)]/70">
        New here?{" "}
        <Link href="/signup" className="font-bold text-[var(--indigo)] underline">Create a student account</Link>
      </p>
    </div>
  );
}