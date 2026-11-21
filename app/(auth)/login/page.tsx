"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";
import { DemoAccountsPanel } from "@/components/auth/demo-accounts-panel";
import { DemoUserCredential } from "@/lib/constants/demo-users";
import { isAllowedCollegeEmail } from "@/lib/constants/colleges";
import { useSound } from "@/hooks/use-sound";

export default function LoginPage() {
  const router = useRouter();
  const { playSuccess, playError } = useSound();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSelectDemo = (user: DemoUserCredential) => {
    setEmail(user.email);
    setPassword(user.pass);
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password) {
      playError();
      setErrorMsg("Please provide both college email and password.");
      return;
    }

    // Check college domain whitelist
    const { isAllowed } = isAllowedCollegeEmail(email);
    if (!isAllowed) {
      playError();
      setErrorMsg(
        "Only allow-listed college emails (e.g., @bbditm.ac.in or @demo.nestora.dev) are permitted."
      );
      return;
    }

    setIsLoading(true);

    // Simulate auth check / store active profile in localStorage for demo session
    setTimeout(() => {
      setIsLoading(false);
      playSuccess();

      if (typeof window !== "undefined") {
        localStorage.setItem("nestora_active_email", email);
      }

      router.push("/dashboard");
    }, 700);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Title */}
      <div className="mb-6">
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
          Sign In to NESTORA
        </h1>
        <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
          Access your verified college notes, peer answers, and deadlines.
        </p>
      </div>

      {/* Demo Credentials Panel */}
      <DemoAccountsPanel onSelect={handleSelectDemo} />

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Email Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground flex items-center justify-between">
            <span>College Email Address</span>
            <span className="text-[10px] text-foreground-secondary font-normal">Must be institutional</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="e.g. rollnumber@bbditm.ac.in"
              required
              className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground">Password</label>
            <Link
              href="/forgot-password"
              className="text-[11px] font-semibold text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Enter your password"
              required
              className="w-full h-11 pl-10 pr-10 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-foreground-secondary hover:text-foreground"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember Me Checkbox */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="rememberMe"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="rounded text-primary focus:ring-primary h-4 w-4 border-surface-border cursor-pointer"
          />
          <label htmlFor="rememberMe" className="text-xs text-foreground-secondary select-none cursor-pointer">
            Remember this session
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
        >
          {isLoading ? (
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span>Sign In to Campus</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Signup */}
      <div className="mt-6 pt-6 border-t border-surface-border text-center text-xs text-foreground-secondary">
        Don&apos;t have a verified account yet?{" "}
        <Link href="/signup" className="font-bold text-primary hover:underline">
          Create student account
        </Link>
      </div>
    </div>
  );
}

