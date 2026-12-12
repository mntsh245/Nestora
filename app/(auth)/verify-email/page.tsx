// "use client";

// import React, { Suspense, useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import { createBrowserClient } from "@supabase/ssr";
// import { AlertCircle, MailCheck } from "lucide-react";
// import { useSound } from "@/hooks/use-sound";

// const CODE_LENGTH = 6;
// const RESEND_SECONDS = 60;

// function VerifyForm() {
//   const router = useRouter();
//   const params = useSearchParams();
//   const { playSuccess, playError } = useSound();

//   const email = params.get("email") ?? "";
//   const mode = params.get("mode") === "signup" ? "signup" : "login";

//   const supabase = useMemo(
//     () =>
//       createBrowserClient(
//         process.env.NEXT_PUBLIC_SUPABASE_URL!,
//         process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
//       ),
//     []
//   );

//   const [code, setCode] = useState("");
//   const [errorMsg, setErrorMsg] = useState("");
//   const [info, setInfo] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [cooldown, setCooldown] = useState(RESEND_SECONDS);

//   useEffect(() => {
//     if (cooldown <= 0) return;
//     const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
//     return () => clearTimeout(t);
//   }, [cooldown]);

//   const verify = async (token: string) => {
//     setIsLoading(true);
//     setErrorMsg("");
//     const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
//     setIsLoading(false);

//     if (error) {
//       playError();
//       setCode("");
//       setErrorMsg("That code is wrong or has expired. Check the latest email or request a new code.");
//       return;
//     }
//     playSuccess();
//     router.push(mode === "signup" ? "/onboarding" : "/dashboard");
//     router.refresh();
//   };

//   const onChange = (value: string) => {
//     const digits = value.replace(/\D/g, "").slice(0, CODE_LENGTH);
//     setCode(digits);
//     setErrorMsg("");
//     if (digits.length === CODE_LENGTH) verify(digits);
//   };

//   const resend = async () => {
//     setErrorMsg("");
//     setInfo("");
//     const res = await fetch("/api/auth/send-otp", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, mode: "login" }),
//     });
//     if (res.ok) {
//       setInfo("New code sent. Only the latest one works.");
//       setCooldown(RESEND_SECONDS);
//     } else {
//       setErrorMsg((await res.json()).error ?? "Could not resend the code.");
//     }
//   };

//   if (!email) {
//     return (
//       <div>
//         <h1 className="na-display text-3xl">No email to verify</h1>
//         <p className="mt-2 text-sm text-[var(--ink)]/70">Start from the sign-in page so we know where to send the code.</p>
//         <Link href="/login" className="mt-4 inline-block font-bold text-[var(--indigo)] underline">Go to sign in</Link>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <MailCheck className="h-8 w-8 text-[var(--indigo)]" />
//       <h1 className="na-display mt-3 text-3xl">Check your college email</h1>
//       <p className="mt-2 text-sm text-[var(--ink)]/70">
//         We sent a 6-digit code to <b className="text-[var(--ink)]">{email}</b>. It expires in a few minutes.
//       </p>

//       <form onSubmit={(e) => { e.preventDefault(); if (code.length === CODE_LENGTH) verify(code); }} className="mt-6 space-y-4">
//         {errorMsg && (
//           <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm font-semibold text-red-700">
//             <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//             <span>{errorMsg}</span>
//           </div>
//         )}
//         {info && <p className="rounded-lg bg-[var(--hi)]/40 p-3 text-sm font-semibold">{info}</p>}

//         <label htmlFor="otp" className="sr-only">6-digit code</label>
//         <input
//           id="otp"
//           className="na-otp"
//           inputMode="numeric"
//           autoComplete="one-time-code"
//           autoFocus
//           maxLength={CODE_LENGTH}
//           value={code}
//           onChange={(e) => onChange(e.target.value)}
//           placeholder="000000"
//         />

//         <button
//           type="submit"
//           disabled={isLoading || code.length !== CODE_LENGTH}
//           className="bg-primary flex h-12 w-full items-center justify-center rounded-lg text-sm font-bold text-white disabled:opacity-50"
//         >
//           {isLoading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> : "Verify and continue"}
//         </button>
//       </form>

//       <div className="mt-6 flex items-center justify-between border-t border-[var(--ink)]/15 pt-5 text-sm">
//         <button type="button" onClick={resend} disabled={cooldown > 0} className="font-bold text-[var(--indigo)] underline disabled:no-underline disabled:opacity-50">
//           {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
//         </button>
//         <Link href="/login" className="text-[var(--ink)]/70 hover:text-[var(--indigo)]">Use a different email</Link>
//       </div>
//     </div>
//   );
// }

// export default function VerifyEmailPage() {
//   return (
//     <Suspense fallback={null}>
//       <VerifyForm />
//     </Suspense>
//   );
// }

"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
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

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          code: token,
          purpose: mode,
          mode,
        }),
      });
      const data = await res.json();
      setIsLoading(false);

      if (!res.ok) {
        playError();
        setCode("");
        setErrorMsg(
          data.error ||
          "That code is wrong or has expired. Check the latest email or request a new code."
        );
        return;
      }

      playSuccess();
      router.push(mode === "signup" ? "/onboarding" : "/dashboard");
      router.refresh();
    } catch {
      setIsLoading(false);
      playError();
      setCode("");
      setErrorMsg("Network error while verifying code. Please try again.");
    }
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
      body: JSON.stringify({ email, mode, purpose: mode }),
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
        <p className="mt-2 text-sm text-[var(--ink)]/70">
          Start from the sign-in page so we know where to send the code.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-block font-bold text-[var(--indigo)] underline"
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <div>
      <MailCheck className="h-8 w-8 text-[var(--indigo)]" />
      <h1 className="na-display mt-3 text-3xl">Check your email</h1>
      <p className="mt-2 text-sm text-[var(--ink)]/70">
        We sent a 6-digit code to <b className="text-[var(--ink)]">{email}</b>. It
        expires in a few minutes.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (code.length === CODE_LENGTH) verify(code);
        }}
        className="mt-6 space-y-4"
      >
        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm font-semibold text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {info && (
          <p className="rounded-lg bg-[var(--hi)]/40 p-3 text-sm font-semibold">
            {info}
          </p>
        )}

        <label htmlFor="otp" className="sr-only">
          6-digit code
        </label>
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
          {isLoading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            "Verify and continue"
          )}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--ink)]/15 pt-5 text-sm">
        <button
          type="button"
          onClick={resend}
          disabled={cooldown > 0}
          className="font-bold text-[var(--indigo)] underline disabled:no-underline disabled:opacity-50"
        >
          {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
        </button>
        <Link
          href="/login"
          className="text-[var(--ink)]/70 hover:text-[var(--indigo)]"
        >
          Use a different email
        </Link>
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