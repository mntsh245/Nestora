"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Heart, Sparkles } from "lucide-react";

export function FinalCtaFooter() {
  return (
    <div className="w-full">
      {/* Final CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="relative overflow-hidden rounded-3xl p-10 sm:p-16 text-center border border-primary/30 shadow-2xl bg-gradient-to-tr from-primary via-violet-700 to-indigo-900 text-white">
          {/* Subtle animated background shine */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-gold-champagne" />
              <span>Free for All Verified Students</span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Ready to Upgrade Your College Journey?
            </h2>

            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Join thousands of engineering students sharing high-scoring notes, finding dream hackathon teams, and crushing deadlines together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/signup"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-bold text-primary bg-white hover:bg-slate-100 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Join NESTORA Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 transition-all duration-200 flex items-center justify-center"
              >
                Explore Demo Mode
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-border bg-surface py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white">
                <Layers className="w-4 h-4 text-white" />
              </div>
              <span className="font-heading font-extrabold text-lg tracking-tight bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">
                NESTORA
              </span>
            </Link>
            <p className="text-xs text-foreground-secondary">
              Your Student World, Connected. • Academics. Communities. Opportunities. Marketplace.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-foreground-secondary">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy (DPDP 2023)
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <a href="mailto:support@nestora.dev" className="hover:text-primary transition-colors">
              Contact & Support
            </a>
            <Link href="/login" className="hover:text-primary transition-colors">
              Demo Login
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-foreground-secondary gap-3">
          <span>&copy; {new Date().getFullYear()} NESTORA. Built with passion for college students.</span>
          <span className="flex items-center gap-1">
            Empowering campus excellence <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          </span>
        </div>
      </footer>
    </div>
  );
}

