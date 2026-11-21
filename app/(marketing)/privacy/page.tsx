import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Lock, Database, Trash2 } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to NESTORA</span>
      </Link>

      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold verified-gold-badge">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-champagne" />
          <span className="text-gold-champagne">DPDP Act 2023 Compliant</span>
        </div>

        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground">
          Privacy Policy & Data Processing Notice
        </h1>
        <p className="text-xs text-foreground-secondary">
          Last Updated: Academic Year 2024-2025 • Digital Personal Data Protection (DPDP) Act 2023 Aware
        </p>

        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-surface-border shadow-sm space-y-6 text-sm text-foreground-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              1. Institutional Scope & Purpose
            </h2>
            <p>
              NESTORA operates exclusively as a student academic network. We only collect the minimum personal data required to verify your enrollment in an accredited institution (such as your college email domain, full name, branch, and academic year).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <Database className="w-4 h-4 text-primary" />
              2. Data Protection Principles (DPDP 2023)
            </h2>
            <p>
              Under the Digital Personal Data Protection Act, 2023, you retain sovereign rights over your digital persona:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Notice & Consent:</strong> Data is processed only upon your explicit, affirmative consent at signup.</li>
              <li><strong>Purpose Limitation:</strong> Academic credentials are used solely for campus verification and platform features.</li>
              <li><strong>No Third-Party Sale:</strong> Student data is never sold to advertisers or marketing aggregators.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-primary" />
              3. Right to Correction, Export & Erasure
            </h2>
            <p>
              You have the right to request a complete JSON export of your personal academic profile, or trigger permanent deletion of your account and uploaded data via the Settings panel or by emailing <code className="text-primary font-mono text-xs">privacy@nestora.dev</code>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

