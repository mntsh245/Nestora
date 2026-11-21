import React from "react";
import Link from "next/link";
import { Layers, ShieldCheck, Sparkles, BookOpen, Trophy } from "lucide-react";
import { SoundToggle } from "@/components/sound/sound-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row w-full bg-background selection:bg-primary/20">
      {/* Brand Hero Panel (Left on Desktop, Top Banner on Mobile) */}
      <div className="relative lg:w-5/12 bg-gradient-to-br from-primary via-violet-700 to-indigo-950 text-white p-6 sm:p-10 lg:p-14 flex flex-col justify-between overflow-hidden">
        {/* Background Mesh Blobs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-violet-400/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:scale-105 transition-transform duration-200">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-2xl tracking-tight text-white">
                NESTORA
              </span>
              <span className="text-[10px] text-white/70 font-medium -mt-1">
                Verified Student Platform
              </span>
            </div>
          </Link>

          <div className="lg:hidden flex items-center gap-2">
            <SoundToggle className="bg-white/10 text-white border-white/20" />
            <ThemeToggle className="bg-white/10 text-white border-white/20" />
          </div>
        </div>

        {/* Middle Value Proposition */}
        <div className="relative z-10 my-10 lg:my-auto space-y-6 max-w-md">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-champagne" />
            <span className="text-gold-champagne font-bold">Institutional Domain Locked</span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
            Academics. Communities. Opportunities.
          </h2>

          <p className="text-white/80 text-sm leading-relaxed">
            Connect with verified peers from your branch and campus. Access syllabus notes, find hackathon teammates, and never miss a lab submission.
          </p>

          <div className="pt-2 grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
              <BookOpen className="w-4 h-4 text-white/90 mb-1" />
              <div className="font-bold">5-Year Solved PYQs</div>
              <div className="text-[10px] text-white/70">Verified helpful notes</div>
            </div>
            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
              <Trophy className="w-4 h-4 text-amber-300 mb-1" />
              <div className="font-bold">Hackathon Teams</div>
              <div className="text-[10px] text-white/70">Skill-matched partners</div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Note */}
        <div className="relative z-10 hidden lg:flex items-center justify-between text-xs text-white/70 pt-6 border-t border-white/15">
          <span>&copy; {new Date().getFullYear()} NESTORA</span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-gold-champagne" />
            DPDP Act 2023 Compliant
          </span>
        </div>
      </div>

      {/* Auth Content Area (Right on Desktop) */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-14 max-w-2xl mx-auto w-full">
        {/* Top Controls on Desktop */}
        <div className="hidden lg:flex items-center justify-end gap-3 pb-4">
          <SoundToggle />
          <ThemeToggle />
        </div>

        {/* Auth Body (Page Child) */}
        <div className="flex-1 flex flex-col justify-center my-auto w-full">
          {children}
        </div>

        {/* Auth Footer Links */}
        <div className="pt-8 text-center text-xs text-foreground-secondary flex items-center justify-center gap-4">
          <Link href="/privacy" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link href="/terms" className="hover:text-primary transition-colors">
            Terms of Conduct
          </Link>
          <span>•</span>
          <a href="mailto:support@nestora.dev" className="hover:text-primary transition-colors">
            Support
          </a>
        </div>
      </div>
    </div>
  );
}

