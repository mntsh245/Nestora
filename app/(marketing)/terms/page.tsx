import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ShieldAlert, Award } from "lucide-react";

export default function TermsOfServicePage() {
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
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground">
          Terms of Service & Academic Code of Conduct
        </h1>
        <p className="text-xs text-foreground-secondary">
          Effective Date: Academic Session 2024-2025
        </p>

        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-surface-border shadow-sm space-y-6 text-sm text-foreground-secondary leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-primary" />
              1. Prohibition of Academic Misconduct
            </h2>
            <p>
              NESTORA strictly prohibits academic dishonesty. Contract cheating, paid assignment completion, proxy attendance services, and live exam answers are banned. Any accounts offering or soliciting assignment completion services will be permanently terminated.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              2. Intellectual Property & Upload Guidelines
            </h2>
            <p>
              Students may only upload study notes, past examination papers, syllabus blueprints, and guides that they authored or have legitimate fair-use educational rights to share. Commercial copyrighted textbooks may not be distributed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              3. Verification & Institutional Domain Integrity
            </h2>
            <p>
              You agree to register only with your authentic institution-issued college email address. Impersonating other students, creating fake accounts, or attempting to bypass college domain checks will result in an immediate hardware and IP ban.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

