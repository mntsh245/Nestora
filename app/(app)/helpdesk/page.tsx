"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Plus, MessageSquare, Lock, CheckCircle2 } from "lucide-react";
import { CATEGORIES, Question, browserClient, categoryOf, isSenior, timeAgo } from "@/lib/helpdesk/client";
import { AskDialog, SafetyNote } from "@/components/helpdesk/helpdesk-dialogs";
import "@/components/helpdesk/helpdesk.css";

export default function HelpDeskPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [needsAnswers, setNeedsAnswers] = useState(false);
  const [query, setQuery] = useState("");
  const [askOpen, setAskOpen] = useState(false);

  const load = useCallback(async () => {
    try {
      const sb = browserClient();
      const { data: auth } = await sb.auth.getUser();
      setSignedIn(!!auth.user);
      const { data, error: err } = await sb
        .from("helpdesk_questions_public")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (err) throw err;
      setQuestions((data ?? []) as Question[]);
      setError("");
    } catch {
      setError("Could not load the wall. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return questions
      .filter((x) => category === "all" || x.category === category)
      .filter((x) => !needsAnswers || x.answer_count === 0)
      .filter((x) => !q || x.title.toLowerCase().includes(q) || x.body.toLowerCase().includes(q));
  }, [questions, category, needsAnswers, query]);

  return (
    <div className="dw">
      <header className="dw-plate flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="dw-hand text-lg">Anyone can ask. Anyone can answer.</p>
          <h1 className="text-3xl sm:text-4xl">Doubt Wall</h1>
          <p className="dw-soft mt-1 max-w-xl">Pin a doubt, and a classmate or senior will reply. Answered doubts get a green tick.</p>
        </div>
        <button type="button" className="dw-btn dw-btn-primary" disabled={!signedIn} onClick={() => setAskOpen(true)}>
          <Plus className="h-4 w-4" /> Pin a doubt
        </button>
      </header>

      {!signedIn && (
        <div className="dw-panel mt-4 text-sm" role="status">
          Sign in with your college email to ask and answer. <Link href="/login" className="dw-link">Go to sign in</Link>
        </div>
      )}

      <details className="dw-panel mt-4 text-sm">
        <summary className="cursor-pointer font-bold">House rules (30 seconds)</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Everyone here is a verified college student. Be respectful, always.</li>
          <li>No phone numbers, social handles or &quot;DM me&quot;. Keep help inside NESTORA.</li>
          <li>Answers always show your name. Questions can be anonymous.</li>
          <li>Unwanted personal attention, especially toward girls, is not tolerated. It leads to a warning, then muting, then removal.</li>
          <li>See something wrong? Press Report. Two or three reports hide a post until the team checks it.</li>
        </ul>
      </details>

      <div className="mt-4 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
          <input type="search" className="dw-input" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search before you ask (Wi-Fi, SIH, lab assignments...)" aria-label="Search questions" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="dw-chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>All</button>
          {CATEGORIES.map((c) => (
            <button key={c.key} type="button" className="dw-chip" aria-pressed={category === c.key} onClick={() => setCategory(c.key)}>{c.label}</button>
          ))}
          <button type="button" className="dw-chip" aria-pressed={needsAnswers} onClick={() => setNeedsAnswers((v) => !v)}>Needs answers</button>
        </div>
      </div>

      {loading ? (
        <p className="dw-panel mt-6 text-center text-sm">Loading the wall...</p>
      ) : error ? (
        <p role="alert" className="dw-error mt-6">{error}</p>
      ) : shown.length === 0 ? (
        <div className="dw-panel mt-6 text-center">
          <b>No doubts here yet.</b>
          <p className="dw-soft">Be the first to pin one, or clear the filters.</p>
        </div>
      ) : (
        <div className="dw-grid">
          {shown.map((q) => {
            const cat = categoryOf(q.category);
            return (
              <article key={q.id} className="dw-note" style={{ ["--c" as string]: cat.color }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="dw-cat">{cat.label}</span>
                  <span className="flex items-center gap-1">
                    {q.mentors_only && <span className="dw-badge" title="Only 3rd and 4th year students can answer"><Lock className="inline h-3 w-3" /> Seniors</span>}
                    {q.accepted_answer_id && <span className="dw-badge dw-solved"><CheckCircle2 className="inline h-3 w-3" /> Solved</span>}
                  </span>
                </div>
                <h2 className="dw-title"><Link href={`/helpdesk/${q.id}`}>{q.title}</Link></h2>
                <p className="dw-body">{q.body}</p>
                <div className="dw-foot">
                  <span>{q.author_name}{isSenior(q.author_year) && " · Senior"} · {timeAgo(q.created_at)}</span>
                  <Link href={`/helpdesk/${q.id}`} className="dw-link flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" /> {q.answer_count}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <SafetyNote />

      {askOpen && <AskDialog questions={questions} onClose={() => setAskOpen(false)} onPosted={load} />}
    </div>
  );
}