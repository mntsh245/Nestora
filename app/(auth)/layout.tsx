// // import React from "react";
// // import Link from "next/link";
// // import { Layers, ShieldCheck, Sparkles, BookOpen, Trophy } from "lucide-react";
// // import { SoundToggle } from "@/components/sound/sound-toggle";
// // import { ThemeToggle } from "@/components/ui/theme-toggle";

// // export default function AuthLayout({ children }: { children: React.ReactNode }) {
// //   return (
// //     <div className="min-h-screen flex flex-col lg:flex-row w-full bg-background selection:bg-primary/20">
// //       {/* Brand Hero Panel (Left on Desktop, Top Banner on Mobile) */}
// //       <div className="relative lg:w-5/12 bg-gradient-to-br from-primary via-violet-700 to-indigo-950 text-white p-6 sm:p-10 lg:p-14 flex flex-col justify-between overflow-hidden">
// //         {/* Background Mesh Blobs */}
// //         <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-violet-400/20 blur-3xl pointer-events-none" />
// //         <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />

// //         {/* Top Logo */}
// //         <div className="relative z-10 flex items-center justify-between">
// //           <Link href="/" className="flex items-center gap-2.5 group">
// //             <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:scale-105 transition-transform duration-200">
// //               <Layers className="w-5 h-5 text-white" />
// //             </div>
// //             <div className="flex flex-col">
// //               <span className="font-heading font-extrabold text-2xl tracking-tight text-white">
// //                 NESTORA
// //               </span>
// //               <span className="text-[10px] text-white/70 font-medium -mt-1">
// //                 Verified Student Platform
// //               </span>
// //             </div>
// //           </Link>

// //           <div className="lg:hidden flex items-center gap-2">
// //             <SoundToggle className="bg-white/10 text-white border-white/20" />
// //             <ThemeToggle className="bg-white/10 text-white border-white/20" />
// //           </div>
// //         </div>

// //         {/* Middle Value Proposition */}
// //         <div className="relative z-10 my-10 lg:my-auto space-y-6 max-w-md">
// //           <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
// //             <ShieldCheck className="w-3.5 h-3.5 text-gold-champagne" />
// //             <span className="text-gold-champagne font-bold">Institutional Domain Locked</span>
// //           </div>

// //           <h2 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
// //             Academics. Communities. Opportunities.
// //           </h2>

// //           <p className="text-white/80 text-sm leading-relaxed">
// //             Connect with verified peers from your branch and campus. Access syllabus notes, find hackathon teammates, and never miss a lab submission.
// //           </p>

// //           <div className="pt-2 grid grid-cols-2 gap-3 text-xs">
// //             <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
// //               <BookOpen className="w-4 h-4 text-white/90 mb-1" />
// //               <div className="font-bold">5-Year Solved PYQs</div>
// //               <div className="text-[10px] text-white/70">Verified helpful notes</div>
// //             </div>
// //             <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
// //               <Trophy className="w-4 h-4 text-amber-300 mb-1" />
// //               <div className="font-bold">Hackathon Teams</div>
// //               <div className="text-[10px] text-white/70">Skill-matched partners</div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Bottom Trust Note */}
// //         <div className="relative z-10 hidden lg:flex items-center justify-between text-xs text-white/70 pt-6 border-t border-white/15">
// //           <span>&copy; {new Date().getFullYear()} NESTORA</span>
// //           <span className="flex items-center gap-1">
// //             <Sparkles className="w-3.5 h-3.5 text-gold-champagne" />
// //             DPDP Act 2023 Compliant
// //           </span>
// //         </div>
// //       </div>

// //       {/* Auth Content Area (Right on Desktop) */}
// //       <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-14 max-w-2xl mx-auto w-full">
// //         {/* Top Controls on Desktop */}
// //         <div className="hidden lg:flex items-center justify-end gap-3 pb-4">
// //           <SoundToggle />
// //           <ThemeToggle />
// //         </div>

// //         {/* Auth Body (Page Child) */}
// //         <div className="flex-1 flex flex-col justify-center my-auto w-full">
// //           {children}
// //         </div>

// //         {/* Auth Footer Links */}
// //         <div className="pt-8 text-center text-xs text-foreground-secondary flex items-center justify-center gap-4">
// //           <Link href="/privacy" className="hover:text-primary transition-colors">
// //             Privacy Policy
// //           </Link>
// //           <span>•</span>
// //           <Link href="/terms" className="hover:text-primary transition-colors">
// //             Terms of Conduct
// //           </Link>
// //           <span>•</span>
// //           <a href="mailto:support@nestora.dev" className="hover:text-primary transition-colors">
// //             Support
// //           </a>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import React from "react";
// import Link from "next/link";
// import { ShieldCheck } from "lucide-react";
// import { SoundToggle } from "@/components/sound/sound-toggle";
// import { ThemeToggle } from "@/components/ui/theme-toggle";
// import "./auth.css";

// const formulas = [
//   { t: "E = mc²", c: "left-[6%] top-[14%] text-3xl -rotate-6" },
//   { t: "∇ × B = μ₀J", c: "right-[8%] top-[22%] text-2xl rotate-3" },
//   { t: "ΔxΔp ≥ ħ/2", c: "left-[10%] bottom-[22%] text-2xl rotate-2" },
//   { t: "λ = h/p", c: "right-[12%] bottom-[14%] text-3xl -rotate-3" },
//   { t: "∮ E·dA = Q/ε₀", c: "left-[40%] top-[6%] text-xl hidden xl:block" },
// ];

// export default function AuthLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="na-root min-h-screen w-full lg:grid lg:grid-cols-[5fr_7fr]">
//       {/* Chalkboard Panel */}
//       <aside className="na-board relative flex flex-col justify-between overflow-hidden p-6 sm:p-10 lg:sticky lg:top-0 lg:h-screen lg:p-12">
//         {formulas.map((f) => (
//           <span
//             key={f.t}
//             aria-hidden="true"
//             className={`na-formula pointer-events-none hidden select-none lg:block ${f.c}`}
//           >
//             {f.t}
//           </span>
//         ))}

//         {/* Top Brand & Mobile Controls */}
//         <div className="relative z-10 flex items-center justify-between">
//           <Link href="/" className="group flex items-center gap-3">
//             <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffe14d] text-lg font-extrabold text-[#14183a] shadow-[3px_3px_0_#3b2fe0] transition-transform group-hover:-translate-y-0.5">
//               N
//             </span>
//             <span className="flex flex-col leading-tight">
//               <span className="text-xl font-extrabold tracking-tight text-white">
//                 NESTORA
//               </span>
//               <span className="text-[11px] text-white/60">
//                 Verified Student Platform
//               </span>
//             </span>
//           </Link>

//           <div className="flex items-center gap-2 lg:hidden">
//             <SoundToggle className="border-white/20 bg-white/10 text-white" />
//             <ThemeToggle className="border-white/20 bg-white/10 text-white" />
//           </div>
//         </div>

//         {/* Worked Proof: Desktop */}
//         <div className="relative z-10 my-10 hidden max-w-md lg:block">
//           <div className="na-atom mb-10" aria-hidden="true">
//             <span className="orbit" />
//             <span className="orbit" />
//             <span className="orbit" />
//             <span className="nucleus" />
//           </div>

//           <span className="na-chalk-chip inline-flex items-center gap-1.5 text-white/85">
//             <ShieldCheck className="h-3.5 w-3.5 text-[#ffe14d]" />
//             Institutional Email Verification
//           </span>

//           <div className="na-proof na-hand mt-6 text-xl leading-9 text-white/90">
//             <p>
//               <b>Given:</b> you@bbdnitm.ac.in
//             </p>
//             <p>
//               <b>To prove:</b> you study here
//             </p>
//             <p className="mt-1">
//               <b>Proof:</b>
//             </p>
//             <p className="pl-4">6-digit code → your college inbox</p>
//             <p className="pl-4">+ you type it within 10 minutes</p>
//             <p className="mt-1 text-[#ffe14d]">∴ verified student. ∎</p>
//           </div>
//         </div>

//         {/* Mobile One-Liner */}
//         <p className="na-hand relative z-10 mt-5 text-lg text-white/80 lg:hidden">
//           Only real college inboxes get in. ∴ every peer is verified.
//         </p>

//         {/* Bottom Institutional Footer */}
//         <div className="relative z-10 hidden items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50 lg:flex">
//           <span>© {new Date().getFullYear()} NESTORA</span>
//           <span>DPDP Act 2023 Oriented</span>
//         </div>
//       </aside>

//       {/* Right Auth Form Panel */}
//       <main className="relative flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-10 dark:bg-[#0B0D17] sm:px-8 lg:px-12">
//         <div className="absolute right-6 top-6 hidden items-center gap-2 lg:flex">
//           <SoundToggle />
//           <ThemeToggle />
//         </div>

//         <div className="mx-auto w-full max-w-md">{children}</div>
//       </main>
//     </div>
//   );
// }

import React from "react";
import Link from "next/link";
import { Layers, ShieldCheck } from "lucide-react";
import { SoundToggle } from "@/components/sound/sound-toggle";
import "./auth.css";

const formulas = [
  { t: "E = mc²", c: "left-[8%] top-[34%] text-5xl -rotate-6" },
  { t: "F = ma", c: "right-[10%] top-[18%] text-4xl rotate-3" },
  { t: "e^iπ + 1 = 0", c: "right-[8%] bottom-[26%] text-3xl -rotate-2" },
  { t: "λ = h/p", c: "left-[10%] bottom-[14%] text-3xl rotate-2" },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="na-page flex min-h-screen w-full flex-col lg:flex-row">
      <aside className="na-side relative flex flex-col justify-between overflow-hidden p-6 text-white sm:p-10 lg:w-5/12 lg:p-14">
        {formulas.map((f) => (
          <span key={f.t} aria-hidden className={`na-formula ${f.c}`}>{f.t}</span>
        ))}

        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[var(--ink)]">
              <Layers className="h-5 w-5" />
            </span>
            <span className="text-2xl font-extrabold tracking-tight">NESTORA</span>
          </Link>
          <div className="lg:hidden"><SoundToggle className="bg-white/10 text-white border-white/20" /></div>
        </div>

        <div className="relative z-10 my-10 max-w-md space-y-6 lg:my-auto">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3 py-1 text-sm">
            <ShieldCheck className="h-4 w-4 text-[var(--hi)]" />
            Only college emails get in
          </p>
          <h2 className="na-display text-4xl sm:text-5xl">Prove you are from campus. Then get to work.</h2>
          <div className="na-hand na-log">
            <p><b>Hypothesis:</b> only real students should be here.</p>
            <p><b>Method:</b> a 6-digit code sent to your college email.</p>
            <p><b>Result:</b> no outsiders, no spam.</p>
          </div>
        </div>

        <p className="relative z-10 hidden border-t border-white/15 pt-5 text-sm text-white/70 lg:block">
          © {new Date().getFullYear()} NESTORA. DPDP Act 2023 compliant.
        </p>
      </aside>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col p-6 sm:p-10 lg:p-14">
        <div className="hidden items-center justify-end pb-4 lg:flex"><SoundToggle /></div>
        <div className="my-auto flex w-full justify-center">
          <div className="na-card w-full max-w-md">{children}</div>
        </div>
        <div className="flex items-center justify-center gap-5 pt-8 text-sm text-[var(--ink)]/65">
          <Link href="/privacy" className="hover:text-[var(--indigo)]">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-[var(--indigo)]">Terms of Conduct</Link>
          <a href="mailto:support@nestora.dev" className="hover:text-[var(--indigo)]">Support</a>
        </div>
      </main>
    </div>
  );
}