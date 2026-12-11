import React from "react";
import Link from "next/link";
import {
  BookOpen,
  HelpCircle,
  Trophy,
  Store,
  Users,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";
import "./marketing.css";

const formulas = [
  { t: "E = mc²", c: "left-[4%] top-[10%] text-4xl -rotate-6" },
  { t: "F = ma", c: "right-[6%] top-[8%] text-3xl rotate-3" },
  { t: "e^iπ + 1 = 0", c: "left-[38%] top-[4%] text-2xl hidden md:block" },
  { t: "∇·E = ρ/ε₀", c: "right-[30%] bottom-[12%] text-2xl hidden md:block" },
  { t: "PV = nRT", c: "left-[6%] bottom-[8%] text-3xl rotate-2" },
  { t: "∫ eˣ dx = eˣ + C", c: "right-[4%] bottom-[30%] text-2xl -rotate-3 hidden lg:block" },
];

const modules = [
  { icon: BookOpen, title: "Resource Library", text: "Handwritten notes, PYQs and lab manuals, sorted by branch and semester." },
  { icon: HelpCircle, title: "Campus HelpDesk", text: "Ask a doubt, get answers with code blocks, see which one the asker accepted." },
  { icon: Trophy, title: "Hackathons", text: "Track registration deadlines and find teammates from your own college." },
  { icon: Users, title: "Communities", text: "Your college hub, department space and technical guilds in one place." },
  { icon: CalendarCheck, title: "Deadline Manager", text: "Assignments, exams and saved hackathons in list or calendar view." },
  { icon: Store, title: "Student Marketplace", text: "Buy and sell projects, services and campus items. Planned for Phase 6." },
];

const earn = [
  { title: "Sell your notes", text: "Good notes take hours. Set a price and let juniors buy them.", status: "Phase 6" },
  { title: "Win hackathon prizes", text: "Find hackathons with cash prizes and build a team before the deadline.", status: "Live now" },
  { title: "Offer your skills", text: "Posters, websites, tutoring: list a service and get hired by students and clubs.", status: "Phase 6" },
];

const steps = [
  { title: "Verify your email", text: "Sign up with your college email domain." },
  { title: "Set your profile", text: "Add branch, year, skills and interests." },
  { title: "Share and ask", text: "Upload notes, answer doubts, join a team." },
  { title: "Keep moving", text: "Track deadlines and build a record of your work." },
];

export default function MarketingPage() {
  return (
    <div className="ns-page min-h-screen">
      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        {formulas.map((f) => (
          <span key={f.t} aria-hidden className={`ns-formula ${f.c}`}>{f.t}</span>
        ))}

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-10 pt-16 lg:grid-cols-12 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white px-3 py-1 text-sm">
              <ShieldCheck className="h-4 w-4 text-[var(--indigo)]" />
              Only verified college emails can join
            </p>
            <h1 className="ns-display mt-6 text-5xl sm:text-6xl lg:text-7xl">
              Your whole campus, solved in one notebook.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink)]/75">
              Notes and PYQs, answers to your doubts, hackathon teams and every
              deadline. Made by students of your college, for students of your college.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="ns-btn ns-btn-primary">Verify college email</Link>
              <Link href="/login" className="ns-btn ns-btn-ghost">Sign in</Link>
            </div>
          </div>

          {/* Worked problem card */}
          <div className="lg:col-span-5">
            <div className="ns-sheet ns-hand text-xl leading-9">
              <p><b>Given:</b> exam in 6 days, 0 notes, 1 big doubt</p>
              <p><b>Find:</b> a calm night before the paper</p>
              <p className="mt-2"><b>Solution:</b></p>
              <p className="pl-4">PYQs from Resource Library</p>
              <p className="pl-4">+ doubt answered on HelpDesk</p>
              <p className="pl-4">+ reminder in Deadline Manager</p>
              <p className="mt-2 text-[var(--indigo)]">∴ sorted. <span className="ns-mark">Q.E.D.</span></p>
            </div>
          </div>
        </div>

        {/* Motion track: the signature moment */}
        <div className="relative mx-auto max-w-6xl px-5 pb-16">
          <div className="ns-track" role="img" aria-label="A car accelerating from semester 1 to semester 8">
            <div className="ns-car">
              <svg viewBox="0 0 88 36" width="88" height="36" aria-hidden>
                <path d="M6 24 L14 12 H52 L66 22 H80 Q84 22 84 26 V28 H4 V26 Z" fill="var(--red)" />
                <path d="M20 14 H36 V21 H16 Z M40 14 H50 L60 21 H40 Z" fill="#fff" opacity=".85" />
                <circle cx="22" cy="29" r="6" fill="var(--ink)" /><circle cx="66" cy="29" r="6" fill="var(--ink)" />
                <circle cx="22" cy="29" r="2" fill="#fff" /><circle cx="66" cy="29" r="2" fill="#fff" />
              </svg>
            </div>
            <div className="ns-ticks">
              {Array.from({ length: 8 }, (_, i) => <span key={i}>Sem {i + 1}</span>)}
            </div>
          </div>
          <p className="ns-hand mt-3 text-lg text-[var(--ink)]/70">
            s = ut + ½at²: start slow, pick up speed every semester.
          </p>
        </div>
      </section>

      {/* Modules */}
      <section id="features" className="border-t border-[var(--ink)]/10 bg-white/70 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="ns-display max-w-2xl text-3xl sm:text-4xl">Six tools you would otherwise find in six WhatsApp groups.</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t-2 border-[var(--ink)] pt-4">
                <Icon className="h-6 w-6 text-[var(--indigo)]" />
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-1 text-[var(--ink)]/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Earn: contrast band */}
      <section id="earn" className="ns-chalk py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="ns-display max-w-2xl text-3xl sm:text-4xl">Earn from what you already know.</h2>
          <p className="mt-4 max-w-xl text-white/70">
            Your notes, your code and your design skills are worth something to the batch below you.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {earn.map((e) => (
              <div key={e.title} className="rounded-lg border border-white/15 p-6">
                <span className={`rounded px-2 py-0.5 text-sm font-semibold ${e.status === "Live now" ? "bg-[var(--hi)] text-[var(--ink)]" : "bg-white/10 text-white/80"}`}>
                  {e.status}
                </span>
                <h3 className="mt-4 text-xl font-bold">{e.title}</h3>
                <p className="mt-2 text-white/70">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="ns-display text-3xl sm:text-4xl">Getting started takes four steps.</h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="ns-hand text-5xl text-[var(--indigo)]">{i + 1}.</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-[var(--ink)]/70">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/register" className="ns-btn ns-btn-primary mt-12">Verify college email</Link>
        </div>
      </section>

      <footer id="about" className="border-t border-[var(--ink)]/10 py-8 text-sm text-[var(--ink)]/60">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 sm:flex-row">
          <span className="font-semibold text-[var(--ink)]">NESTORA</span>
          <span>© {new Date().getFullYear()} NESTORA. Built by students.</span>
        </div>
      </footer>
    </div>
  );
}