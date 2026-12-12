// // "use client";

// // import React, { useState } from "react";
// // import Link from "next/link";
// // import { useRouter } from "next/navigation";
// // import { ArrowRight, Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";
// // import { DemoAccountsPanel } from "@/components/auth/demo-accounts-panel";
// // import { DemoUserCredential } from "@/lib/constants/demo-users";
// // import { isAllowedCollegeEmail } from "@/lib/constants/colleges";
// // import { useSound } from "@/hooks/use-sound";

// // export default function LoginPage() {
// //   const router = useRouter();
// //   const { playSuccess, playError } = useSound();

// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [rememberMe, setRememberMe] = useState(true);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [errorMsg, setErrorMsg] = useState("");

// //   const handleSelectDemo = (user: DemoUserCredential) => {
// //     setEmail(user.email);
// //     setPassword(user.pass);
// //     setErrorMsg("");
// //   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setErrorMsg("");

// //     if (!email || !password) {
// //       playError();
// //       setErrorMsg("Please provide both college email and password.");
// //       return;
// //     }

// //     // Check college domain whitelist
// //     const { isAllowed } = isAllowedCollegeEmail(email);
// //     if (!isAllowed) {
// //       playError();
// //       setErrorMsg(
// //         "Only allow-listed college emails (e.g., @bbditm.ac.in or @demo.nestora.dev) are permitted."
// //       );
// //       return;
// //     }

// //     setIsLoading(true);

// //     // Simulate auth check / store active profile in localStorage for demo session
// //     setTimeout(() => {
// //       setIsLoading(false);
// //       playSuccess();

// //       if (typeof window !== "undefined") {
// //         localStorage.setItem("nestora_active_email", email);
// //       }

// //       router.push("/dashboard");
// //     }, 700);
// //   };

// //   return (
// //     <div className="w-full max-w-md mx-auto">
// //       {/* Title */}
// //       <div className="mb-6">
// //         <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
// //           Sign In to NESTORA
// //         </h1>
// //         <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
// //           Access your verified college notes, peer answers, and deadlines.
// //         </p>
// //       </div>

// //       {/* Demo Credentials Panel */}
// //       <DemoAccountsPanel onSelect={handleSelectDemo} />

// //       {/* Login Form */}
// //       <form onSubmit={handleSubmit} className="space-y-4">
// //         {errorMsg && (
// //           <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-start gap-2">
// //             <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
// //             <span>{errorMsg}</span>
// //           </div>
// //         )}

// //         {/* Email Field */}
// //         <div className="space-y-1.5">
// //           <label className="text-xs font-semibold text-foreground flex items-center justify-between">
// //             <span>College Email Address</span>
// //             <span className="text-[10px] text-foreground-secondary font-normal">Must be institutional</span>
// //           </label>
// //           <div className="relative">
// //             <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
// //             <input
// //               type="email"
// //               value={email}
// //               onChange={(e) => {
// //                 setEmail(e.target.value);
// //                 if (errorMsg) setErrorMsg("");
// //               }}
// //               placeholder="e.g. rollnumber@bbditm.ac.in"
// //               required
// //               className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
// //             />
// //           </div>
// //         </div>

// //         {/* Password Field */}
// //         <div className="space-y-1.5">
// //           <div className="flex items-center justify-between">
// //             <label className="text-xs font-semibold text-foreground">Password</label>
// //             <Link
// //               href="/forgot-password"
// //               className="text-[11px] font-semibold text-primary hover:underline"
// //             >
// //               Forgot password?
// //             </Link>
// //           </div>
// //           <div className="relative">
// //             <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
// //             <input
// //               type={showPassword ? "text" : "password"}
// //               value={password}
// //               onChange={(e) => {
// //                 setPassword(e.target.value);
// //                 if (errorMsg) setErrorMsg("");
// //               }}
// //               placeholder="Enter your password"
// //               required
// //               className="w-full h-11 pl-10 pr-10 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
// //             />
// //             <button
// //               type="button"
// //               onClick={() => setShowPassword(!showPassword)}
// //               aria-label={showPassword ? "Hide password" : "Show password"}
// //               className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-foreground-secondary hover:text-foreground"
// //             >
// //               {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
// //             </button>
// //           </div>
// //         </div>

// //         {/* Remember Me Checkbox */}
// //         <div className="flex items-center gap-2 pt-1">
// //           <input
// //             type="checkbox"
// //             id="rememberMe"
// //             checked={rememberMe}
// //             onChange={(e) => setRememberMe(e.target.checked)}
// //             className="rounded text-primary focus:ring-primary h-4 w-4 border-surface-border cursor-pointer"
// //           />
// //           <label htmlFor="rememberMe" className="text-xs text-foreground-secondary select-none cursor-pointer">
// //             Remember this session
// //           </label>
// //         </div>

// //         {/* Submit Button */}
// //         <button
// //           type="submit"
// //           disabled={isLoading}
// //           className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
// //         >
// //           {isLoading ? (
// //             <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// //           ) : (
// //             <>
// //               <span>Sign In to Campus</span>
// //               <ArrowRight className="w-4 h-4" />
// //             </>
// //           )}
// //         </button>
// //       </form>

// //       {/* Switch to Signup */}
// //       <div className="mt-6 pt-6 border-t border-surface-border text-center text-xs text-foreground-secondary">
// //         Don&apos;t have a verified account yet?{" "}
// //         <Link href="/signup" className="font-bold text-primary hover:underline">
// //           Create student account
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   ArrowRight,
//   ArrowLeft,
//   Lock,
//   Mail,
//   Eye,
//   EyeOff,
//   AlertCircle,
//   ShieldCheck,
//   KeyRound,
// } from "lucide-react";
// import { DemoAccountsPanel } from "@/components/auth/demo-accounts-panel";
// import { DemoUserCredential } from "@/lib/constants/demo-users";
// import { isAllowedCollegeEmail } from "@/lib/constants/colleges";
// import { useSound } from "@/hooks/use-sound";

// export default function LoginPage() {
//   const router = useRouter();
//   const { playSuccess, playError, playPop } = useSound();

//   const [step, setStep] = useState<"credentials" | "otp">("credentials");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [otp, setOtp] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(true);
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [infoMsg, setInfoMsg] = useState("");

//   const handleSelectDemo = (user: DemoUserCredential) => {
//     setEmail(user.email);
//     setPassword(user.pass);
//     setErrorMsg("");
//     setInfoMsg("");
//   };

//   const handleSendOtp = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrorMsg("");
//     setInfoMsg("");

//     if (!email || !password) {
//       playError();
//       setErrorMsg("Please provide both college email and password.");
//       return;
//     }

//     const { isAllowed } = isAllowedCollegeEmail(email);
//     if (!isAllowed) {
//       playError();
//       setErrorMsg(
//         "Only allow-listed college emails (e.g., @bbditm.ac.in or @demo.nestora.dev) are permitted."
//       );
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const res = await fetch("/api/auth/send-otp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, purpose: "login" }),
//       });
//       const data = await res.json();

//       if (!res.ok) {
//         playError();
//         setErrorMsg(data.error || "Could not send verification code.");
//         return;
//       }

//       playPop();
//       setInfoMsg(data.message);
//       setStep("otp");
//     } catch {
//       playError();
//       setErrorMsg("Network error while sending OTP.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleVerifyOtp = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrorMsg("");

//     if (otp.trim().length !== 6) {
//       playError();
//       setErrorMsg("Enter the 6-digit code sent to your college inbox.");
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const res = await fetch("/api/auth/verify-otp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, code: otp.trim(), purpose: "login" }),
//       });
//       const data = await res.json();

//       if (!res.ok) {
//         playError();
//         setErrorMsg(data.error || "Invalid verification code.");
//         return;
//       }

//       playSuccess();
//       if (typeof window !== "undefined") {
//         localStorage.setItem("nestora_active_email", email);
//       }
//       router.push("/dashboard");
//     } catch {
//       playError();
//       setErrorMsg("Network error while verifying OTP.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="w-full max-w-md mx-auto">
//       {/* Header */}
//       <div className="mb-6">
//         <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--hi)] px-3 py-1 text-xs font-bold text-[#14183a] shadow-[2px_2px_0_var(--ink)]">
//           <ShieldCheck className="h-3.5 w-3.5" />
//           {step === "credentials" ? "Step 1 · Institutional Sign In" : "Step 2 · Email OTP Check"}
//         </span>

//         <h1 className="na-display mt-4 text-3xl sm:text-4xl">
//           {step === "credentials" ? "Sign in to NESTORA." : "Check your college inbox."}
//         </h1>
//         <p className="na-soft mt-2 text-sm">
//           {step === "credentials"
//             ? "Verify your college email with a 6-digit OTP to enter your campus workspace."
//             : `We sent a 6-digit verification code to ${email}.`}
//         </p>
//       </div>

//       {step === "credentials" && <DemoAccountsPanel onSelect={handleSelectDemo} />}

//       {errorMsg && (
//         <div className="mb-4 flex items-start gap-2 rounded-xl border-2 border-[var(--red)] bg-[var(--red)]/10 p-3 text-xs font-semibold text-[var(--red)]">
//           <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//           <span>{errorMsg}</span>
//         </div>
//       )}

//       {infoMsg && (
//         <div className="mb-4 rounded-xl border-2 border-[var(--indigo)] bg-[var(--indigo)]/10 p-3 text-xs font-semibold text-[var(--ink)]">
//           {infoMsg}
//         </div>
//       )}

//       {step === "credentials" ? (
//         <form onSubmit={handleSendOtp} className="space-y-4">
//           <div className="space-y-1.5">
//             <label className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
//               <span>College Email</span>
//               <span className="na-mono text-[11px] font-normal text-[var(--ink-soft)]">
//                 @bbditm.ac.in
//               </span>
//             </label>
//             <div className="relative">
//               <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]" />
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => {
//                   setEmail(e.target.value);
//                   if (errorMsg) setErrorMsg("");
//                 }}
//                 placeholder="you@bbditm.ac.in"
//                 required
//                 className="h-11 w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--card)] pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--indigo)]/30"
//               />
//             </div>
//           </div>

//           <div className="space-y-1.5">
//             <div className="flex items-center justify-between">
//               <label className="text-xs font-bold uppercase tracking-wider">Password</label>
//               <Link href="/forgot-password" className="na-link text-xs">
//                 Forgot password?
//               </Link>
//             </div>
//             <div className="relative">
//               <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => {
//                   setPassword(e.target.value);
//                   if (errorMsg) setErrorMsg("");
//                 }}
//                 placeholder="Enter your password"
//                 required
//                 className="h-11 w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--card)] pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-[var(--indigo)]/30"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-soft)] hover:text-[var(--ink)]"
//               >
//                 {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//               </button>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 pt-1">
//             <input
//               type="checkbox"
//               id="rememberMe"
//               checked={rememberMe}
//               onChange={(e) => setRememberMe(e.target.checked)}
//               className="h-4 w-4 cursor-pointer rounded border-2 border-[var(--ink)] accent-[var(--indigo)]"
//             />
//             <label htmlFor="rememberMe" className="na-soft cursor-pointer select-none text-xs">
//               Remember this session
//             </label>
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-[var(--ink)] bg-[var(--ink)] text-sm font-bold text-white shadow-[4px_4px_0_var(--indigo)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--indigo)] disabled:opacity-60"
//           >
//             {isLoading ? (
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//             ) : (
//               <>
//                 <span>Send 6-Digit OTP</span>
//                 <ArrowRight className="h-4 w-4" />
//               </>
//             )}
//           </button>
//         </form>
//       ) : (
//         <form onSubmit={handleVerifyOtp} className="space-y-4">
//           <div className="space-y-1.5">
//             <label className="text-xs font-bold uppercase tracking-wider">
//               6-Digit Verification Code
//             </label>
//             <div className="relative">
//               <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]" />
//               <input
//                 type="text"
//                 inputMode="numeric"
//                 maxLength={6}
//                 value={otp}
//                 onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
//                 placeholder="000000"
//                 required
//                 className="na-mono h-12 w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--card)] pl-10 pr-4 text-center text-xl font-bold tracking-[0.4em] outline-none focus:ring-2 focus:ring-[var(--indigo)]/30"
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-[var(--ink)] bg-[var(--indigo)] text-sm font-bold text-white shadow-[4px_4px_0_var(--ink)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-60"
//           >
//             {isLoading ? (
//               <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//             ) : (
//               <>
//                 <span>Verify &amp; Enter Campus</span>
//                 <ArrowRight className="h-4 w-4" />
//               </>
//             )}
//           </button>

//           <div className="flex items-center justify-between pt-2 text-xs">
//             <button
//               type="button"
//               onClick={() => {
//                 setStep("credentials");
//                 setOtp("");
//                 setErrorMsg("");
//               }}
//               className="inline-flex items-center gap-1 font-semibold text-[var(--ink-soft)] hover:text-[var(--ink)]"
//             >
//               <ArrowLeft className="h-3.5 w-3.5" />
//               Change email
//             </button>

//             <button
//               type="button"
//               onClick={handleSendOtp}
//               disabled={isLoading}
//               className="na-link"
//             >
//               Resend code
//             </button>
//           </div>
//         </form>
//       )}

//       <div className="mt-6 border-t border-[var(--ink-faint)] pt-5 text-center text-xs text-[var(--ink-soft)]">
//         Don&apos;t have a verified account yet?{" "}
//         <Link href="/signup" className="na-link">
//           Create student account
//         </Link>
//       </div>
//     </div>
//   );
// }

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