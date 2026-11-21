"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

export default function ForgotPasswordPage() {
  const { playSuccess, playError } = useSound();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !email.includes("@")) {
      playError();
      setErrorMsg("Please enter a valid college email address.");
      return;
    }

    playSuccess();
    setIsSubmitted(true);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Login</span>
      </Link>

      <div className="space-y-1">
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
          Reset Your Password
        </h1>
        <p className="text-xs sm:text-sm text-foreground-secondary">
          Enter your registered college email and we&apos;ll send you instructions to reset your password.
        </p>
      </div>

      {isSubmitted ? (
        <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3 animate-in fade-in">
          <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-base text-foreground">Reset Link Dispatched</h3>
          <p className="text-xs text-foreground-secondary leading-relaxed">
            We&apos;ve sent a password reset token to <strong className="text-foreground">{email}</strong>. Please check your inbox and follow the steps.
          </p>
          <div className="pt-2">
            <Link
              href="/reset-password?token=demo-token"
              className="text-xs font-bold text-primary hover:underline"
            >
              Simulate Reset Token &rarr;
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">College Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@bbditm.ac.in"
                required
                className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>Send Reset Instructions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}

