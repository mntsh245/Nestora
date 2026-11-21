"use client";

import React from "react";
import { ShieldCheck, Check, Sparkles, School, Lock } from "lucide-react";

export function VerifiedBadgeSection() {
  return (
    <section id="verification" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-16 border border-surface-border shadow-xl relative overflow-hidden">
        {/* Background Radial Glow */}
        <div
          className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full blur-[100px] pointer-events-none opacity-20"
          style={{ background: "#D6B56D" }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: 3D Champagne Gold Shield Graphic */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
            <div className="relative group">
              {/* Outer Pulsing Glow */}
              <div
                className="absolute inset-0 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-subtle"
                style={{ background: "rgba(214, 181, 109, 0.3)" }}
              />

              {/* Verified Shield Box */}
              <div
                className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl p-6 flex flex-col items-center justify-center border shadow-2xl transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, rgba(39, 35, 59, 0.95), rgba(23, 21, 43, 0.98))",
                  borderColor: "rgba(214, 181, 109, 0.6)",
                }}
              >
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mb-3 shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #D6B56D 0%, #A8863A 100%)",
                  }}
                >
                  <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-slate-950 stroke-[2.2]" />
                </div>
                <span
                  className="text-xs sm:text-sm font-extrabold tracking-wider uppercase"
                  style={{ color: "#D6B56D" }}
                >
                  College Verified
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  Institutional Domain Locked
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Explanatory Copy & Safety Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider verified-gold-badge">
              <Sparkles className="w-3.5 h-3.5 text-gold-champagne" />
              <span className="text-gold-champagne">Zero Outsiders • 100% Student Protected</span>
            </div>

            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground leading-tight">
              A Verified Sanctuary for Your Academic Life.
            </h3>

            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed">
              Open social networks are flooded with spam, non-students, and academic fraud. NESTORA restricts access exclusively to verified college email domains (<code className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface-subtle border border-surface-border">@bbditm.ac.in</code>, <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface-subtle border border-surface-border">@iitd.ac.in</code>, etc.).
            </p>

            {/* Trust Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-surface border border-surface-border">
                <div className="flex items-center gap-2 mb-1.5 font-bold text-xs text-foreground">
                  <School className="w-4 h-4 text-primary" />
                  <span>College Domain Matching</span>
                </div>
                <p className="text-[11px] text-foreground-secondary leading-normal">
                  Signups require active institutional mail validation. Non-college emails cannot access campus feeds.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-surface border border-surface-border">
                <div className="flex items-center gap-2 mb-1.5 font-bold text-xs text-foreground">
                  <Lock className="w-4 h-4 text-primary" />
                  <span>DPDP Act 2023 Compliant</span>
                </div>
                <p className="text-[11px] text-foreground-secondary leading-normal">
                  Your student data is strictly protected. One-click data export and permanent deletion requests are fully supported.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

