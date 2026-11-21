"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  branch: string;
  year: string;
  college: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Finding 5-year solved PYQs for Operating Systems before sessional exams used to be a frantic hunt across dead WhatsApp groups. On NESTORA, I found the exact verified notes in 10 seconds.",
    name: "Aarav Sharma",
    branch: "Computer Science & Engineering",
    year: "3rd Year",
    college: "BBDITM",
  },
  {
    quote: "Our team for Smart India Hackathon formed directly through the NESTORA Hackathons Hub! We found an IoT developer from 2nd year ECE and synced all our milestone deadlines in one calendar.",
    name: "Vikram Sengupta",
    branch: "Information Technology",
    year: "4th Year",
    college: "BBDITM",
  },
  {
    quote: "The HelpDesk accepted-answer feature is a lifesaver. When lab Wi-Fi proxy blocked our Docker pulls, a senior's accepted configuration answer saved our entire batch 4 hours of debugging.",
    name: "Priya Patel",
    branch: "Electronics & Communication",
    year: "2nd Year",
    college: "BBDITM",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  };

  const next = () => {
    setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));
  };

  const active = TESTIMONIALS[current];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Student Stories</span>
        </div>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight text-foreground">
          Why Campus Students Love NESTORA.
        </h2>
        <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
          (Sample student feedback from initial pilot testing)
        </p>
      </div>

      <div className="relative glass-panel rounded-3xl p-8 sm:p-12 border border-surface-border shadow-card flex flex-col items-center text-center">
        <Quote className="w-10 h-10 text-primary/30 mb-6" />

        <p className="text-base sm:text-xl font-medium text-foreground leading-relaxed max-w-2xl mb-8">
          &ldquo;{active.quote}&rdquo;
        </p>

        <div className="flex flex-col items-center">
          <span className="font-heading font-bold text-base text-foreground">{active.name}</span>
          <span className="text-xs text-foreground-secondary">
            {active.branch} • {active.year} • {active.college}
          </span>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-3 mt-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="p-2.5 rounded-full bg-surface border border-surface-border text-foreground-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 px-2">
            {TESTIMONIALS.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  i === current ? "w-6 bg-primary" : "bg-surface-border"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="p-2.5 rounded-full bg-surface border border-surface-border text-foreground-secondary hover:text-foreground hover:bg-surface-subtle transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

