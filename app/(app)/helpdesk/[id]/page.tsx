"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ThumbsUp, CheckCircle2, Flag } from "lucide-react";
import { Answer, Question, browserClient, categoryOf, isSenior, timeAgo } from "@/lib/helpdesk/client";
import { checkContent } from "@/lib/helpdesk/safety";
import { ReportDialog, SafetyNote } from "@/components/helpdesk/helpdesk-dialogs";
import "@/components/helpdesk/helpdesk.css";

export default function QuestionPage() {
  const { id } = useParams<{ id: string }>();
  const [q, setQ] = useState<Question | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [me, setMe] = useState<{ id: string; year: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState<{ type: "question" | "answer"; id: string } | null>(null);

  const load = useCallback(async () => {
    const sb = browserClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) setMe({ id: auth.user.id, year: Number(auth.user.user_metadata?.year_of_study) || 0 });

    const [{ data: question }, { data: ans }, { data: votes }] = await Promise.all([
      sb.from("helpdesk_questions_public").select("*").eq("id", id).maybeSingle(),
      sb.from("helpdesk_answers").select("*").eq("question_id", id).order("created_at", { ascending: true }),
      sb.from("helpdesk_votes").select("answer_id"),
    ]);
    setQ((question as Question) ?? null);
    setAnswers((ans ?? []) as Answer[]);
    setVoted(new Set((votes ?? []).map((v: { answer_id: string }) => v.answer_id)));
    setLoading(false);
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const postAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const verdict = checkContent(text);
    if (!verdict.ok) return setError(verdict.message!);
    setBusy(true);
    const res = await fetch("/api/helpdesk/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "answer", questionId: id, body: text }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error ?? "Something went wrong. Try again.");
    setText("");
    load();
  };

  const toggleHelpful = async (a: Answer) => {
    if (!me || a.author_id === me.id) return;
    const sb = browserClient();
    if (voted.has(a.id)) await sb.from("helpdesk_votes").delete().eq("answer_id", a.id).eq("user_id", me.id);
    else await sb.from("helpdesk_votes").insert({ answer_id: a.id, user_id: me.id });
    load();
  };

  const accept = async (a: Answer) => {
    await browserClient().rpc("accept_answer", { p_question: id, p_answer: a.id });
    load();
  };

  if (loading) return <div className="dw"><p className="dw-panel text-center text-sm">Loading...</p></div>;

  if (!q) {
    return (
      <div className="dw">
        <div className="dw-panel">
          <b>This doubt is not available.</b> It may have been removed or is under review.
          <div className="mt-3"><Link href="/helpdesk" className="dw-link">Back to the wall</Link></div>
        </div>
      </div>
    );
  }

  const cat = categoryOf(q.category);
  const canAnswer = !!me && (!q.mentors_only || me.year >= 3);
  // Accepted answer first, then most helpful.
  const sorted = [...answers].sort(
    (a, b) => Number(b.id === q.accepted_answer_id) - Number(a.id === q.accepted_answer_id) || b.helpful_count - a.helpful_count
  );

  return (
    <div className="dw">
      <Link href="/helpdesk" className="dw-plate mb-4 inline-flex items-center gap-2 text-sm font-bold">
        <ArrowLeft className="h-4 w-4" /> Back to the wall
      </Link>

      <article className="dw-paper">
        <span className="dw-cat rounded px-2 py-0.5" style={{ background: cat.color }}>{cat.label}</span>
        <h1 className="mt-3 text-2xl sm:text-3xl">{q.title}</h1>
        <p className="dw-soft mt-1">
          {q.author_name}{isSenior(q.author_year) && " · Senior"} · {timeAgo(q.created_at)}
          {q.mentors_only && " · Seniors (3rd/4th year) only"}
        </p>
        <p className="mt-4 whitespace-pre-wrap leading-relaxed">{q.body}</p>
        <button type="button" className="dw-link mt-4 inline-flex items-center gap-1" onClick={() => setReport({ type: "question", id: q.id })}>
          <Flag className="h-3.5 w-3.5" /> Report
        </button>
      </article>

      <h2 className="dw-plate mt-6 inline-block text-xl">{answers.length} answer{answers.length === 1 ? "" : "s"}</h2>

      {sorted.map((a) => {
        const accepted = a.id === q.accepted_answer_id;
        return (
          <div key={a.id} className="dw-reply" data-accepted={accepted}>
            {accepted && <p className="mb-1 flex items-center gap-1 text-sm font-extrabold text-green-700"><CheckCircle2 className="h-4 w-4" /> Accepted answer</p>}
            <p className="whitespace-pre-wrap leading-relaxed">{a.body}</p>
            <p className="dw-soft mt-2">{a.author_name}{isSenior(a.author_year) && " · Senior"} · {timeAgo(a.created_at)}</p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <button type="button" className="dw-link inline-flex items-center gap-1" onClick={() => toggleHelpful(a)}
                disabled={!me || a.author_id === me.id} aria-pressed={voted.has(a.id)}>
                <ThumbsUp className="h-3.5 w-3.5" /> {voted.has(a.id) ? "Marked helpful" : "Helpful"} ({a.helpful_count})
              </button>
              {q.is_mine && !accepted && (
                <button type="button" className="dw-link inline-flex items-center gap-1" onClick={() => accept(a)}>
                  <CheckCircle2 className="h-3.5 w-3.5" /> Accept this answer
                </button>
              )}
              <button type="button" className="dw-link inline-flex items-center gap-1" onClick={() => setReport({ type: "answer", id: a.id })}>
                <Flag className="h-3.5 w-3.5" /> Report
              </button>
            </div>
          </div>
        );
      })}

      <form onSubmit={postAnswer} className="dw-paper mt-6">
        <label htmlFor="answer" className="font-extrabold">Your answer</label>
        {!me ? (
          <p className="dw-soft mt-2">Sign in with your college email to answer. <Link href="/login" className="dw-link">Sign in</Link></p>
        ) : !canAnswer ? (
          <p className="dw-soft mt-2">The asker wants answers from 3rd and 4th year students only.</p>
        ) : (
          <>
            <textarea id="answer" className="dw-field" rows={4} minLength={5} maxLength={3000} required value={text}
              onChange={(e) => setText(e.target.value)} placeholder="Share what worked for you. Your name will be shown with your answer." />
            {error && <p role="alert" className="dw-error">{error}</p>}
            <button type="submit" className="dw-btn dw-btn-primary mt-3" disabled={busy}>{busy ? "Posting..." : "Post answer"}</button>
          </>
        )}
      </form>

      <SafetyNote />

      {report && <ReportDialog targetType={report.type} targetId={report.id} onClose={() => setReport(null)} />}
    </div>
  );
}