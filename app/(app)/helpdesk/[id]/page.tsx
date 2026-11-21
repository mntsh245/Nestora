"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ThumbsUp,
  MessageSquare,
  Sparkles,
  Flag,
  Share2,
  Send,
  User,
} from "lucide-react";
import { INITIAL_QUESTIONS, INITIAL_ANSWERS } from "@/lib/mock-data";
import { Question, Answer } from "@/types/database.types";
import { formatRelativeTime } from "@/lib/utils";
import { ReportDialog } from "@/components/shared/report-dialog";
import { useSound } from "@/hooks/use-sound";

export default function QuestionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { playSuccess, playPop } = useSound();

  const questionId = (params?.id as string) || "q-1";

  // Find question or default to first
  const initialQ = INITIAL_QUESTIONS.find((q) => q.id === questionId) || INITIAL_QUESTIONS[0];
  const [question, setQuestion] = useState<Question>(initialQ);

  // Answers for this question
  const [answers, setAnswers] = useState<Answer[]>(
    INITIAL_ANSWERS.filter((a) => a.question_id === initialQ.id)
  );

  const [newAnswerBody, setNewAnswerBody] = useState("");
  const [votedAnswerIds, setVotedAnswerIds] = useState<Set<string>>(new Set());
  const [reportingTitle, setReportingTitle] = useState<string | null>(null);

  const handleVoteAnswer = (ansId: string) => {
    playPop();
    setAnswers((prev) =>
      prev.map((a) => {
        if (a.id === ansId) {
          const hasVoted = votedAnswerIds.has(ansId);
          return {
            ...a,
            upvotes_count: hasVoted ? a.upvotes_count - 1 : a.upvotes_count + 1,
          };
        }
        return a;
      })
    );

    setVotedAnswerIds((prev) => {
      const next = new Set(prev);
      if (next.has(ansId)) next.delete(ansId);
      else next.add(ansId);
      return next;
    });
  };

  const handleAcceptAnswer = (ansId: string) => {
    playSuccess();
    setAnswers((prev) =>
      prev.map((a) => ({
        ...a,
        is_accepted: a.id === ansId ? !a.is_accepted : false,
      }))
    );
    setQuestion((prev) => ({
      ...prev,
      accepted_answer_id: prev.accepted_answer_id === ansId ? undefined : ansId,
    }));
  };

  const handleSubmitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnswerBody.trim()) return;

    playSuccess();

    const createdAnswer: Answer = {
      id: `ans-${Date.now()}`,
      question_id: question.id,
      author_id: "usr-demo-aarav",
      body: newAnswerBody,
      is_accepted: false,
      upvotes_count: 1,
      is_hidden: false,
      author: {
        id: "usr-demo-aarav",
        college_id: "col-bbditm",
        email: "student@demo.nestora.dev",
        full_name: "Aarav Sharma",
        branch: "Computer Science & Engineering",
        year_of_study: 3,
        skills: ["React", "Python"],
        interests: ["DSA"],
        role: "student",
        is_verified: true,
        is_banned: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      created_at: new Date().toISOString(),
    };

    setAnswers([...answers, createdAnswer]);
    setQuestion((prev) => ({ ...prev, answers_count: prev.answers_count + 1 }));
    setNewAnswerBody("");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Back button */}
      <Link
        href="/helpdesk"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Questions</span>
      </Link>

      {/* Main Question Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-surface-border shadow-card space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-accent/15 text-violet-accent border border-violet-accent/25">
            {question.category}
          </span>

          <button
            type="button"
            onClick={() => setReportingTitle(question.title)}
            className="p-1.5 rounded-full text-foreground-secondary hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
            title="Report Question"
          >
            <Flag className="w-4 h-4" />
          </button>
        </div>

        <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-foreground">
          {question.title}
        </h1>

        <div className="flex items-center gap-2.5 text-xs text-foreground-secondary pb-3 border-b border-surface-border">
          <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
            {question.author?.full_name?.charAt(0) || "S"}
          </div>
          <span className="font-semibold text-foreground">
            {question.author?.full_name || "Campus Student"}
          </span>
          <span>•</span>
          <span>{question.author?.branch || "CSE"}</span>
          <span>•</span>
          <span>{formatRelativeTime(question.created_at)}</span>
        </div>

        {/* Question Body */}
        <div className="text-sm text-foreground leading-relaxed whitespace-pre-line py-2">
          {question.body}
        </div>

        {/* Optional Image */}
        {question.image_url && (
          <div className="rounded-2xl overflow-hidden border border-surface-border max-w-lg">
            <img src={question.image_url} alt="Question context" className="w-full object-cover" />
          </div>
        )}
      </div>

      {/* Answers Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            <span>{answers.length} Answers</span>
          </h2>
          <span className="text-xs text-foreground-secondary">
            Verified campus peers & seniors
          </span>
        </div>

        {/* Answers List */}
        <div className="space-y-4">
          {answers.map((ans) => {
            const hasVoted = votedAnswerIds.has(ans.id);

            return (
              <div
                key={ans.id}
                className={`rounded-3xl p-5 sm:p-6 border transition-all ${
                  ans.is_accepted
                    ? "bg-surface border-gold-champagne shadow-md"
                    : "glass-panel border-surface-border shadow-sm"
                }`}
              >
                {/* Accepted Answer Gold Ribbon */}
                {ans.is_accepted && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold verified-gold-badge mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-champagne" />
                    <span>Accepted Answer by Author</span>
                  </div>
                )}

                {/* Answer Author Header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-surface-border text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-surface-subtle text-foreground flex items-center justify-center font-bold text-xs">
                      {ans.author?.full_name?.charAt(0) || "U"}
                    </div>
                    <div>
                      <span className="font-bold text-foreground">
                        {ans.author?.full_name || "Campus Member"}
                      </span>
                      <span className="text-[10px] text-foreground-secondary ml-1.5">
                        {ans.author?.role === "organizer" && "(Club Organizer)"}
                        {ans.author?.role === "admin" && "(Faculty Coordinator)"}
                        {ans.author?.role === "student" && "(Verified Student)"}
                      </span>
                    </div>
                  </div>

                  <span className="text-[11px] text-foreground-secondary">
                    {formatRelativeTime(ans.created_at)}
                  </span>
                </div>

                {/* Answer Body */}
                <div className="text-xs sm:text-sm text-foreground leading-relaxed whitespace-pre-line mb-4">
                  {ans.body}
                </div>

                {/* Footer Controls: Upvote + Accept Toggle */}
                <div className="flex items-center justify-between pt-3 border-t border-surface-border text-xs">
                  <button
                    type="button"
                    onClick={() => handleVoteAnswer(ans.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-semibold transition-all ${
                      hasVoted
                        ? "bg-primary text-white border-primary shadow-sm"
                        : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? "fill-white" : ""}`} />
                    <span>{ans.upvotes_count}</span>
                    <span className="hidden sm:inline text-[10px]">Upvotes</span>
                  </button>

                  {/* Mark Accepted Button (Author privileges) */}
                  <button
                    type="button"
                    onClick={() => handleAcceptAnswer(ans.id)}
                    className={`px-3 py-1.5 rounded-xl font-semibold border flex items-center gap-1.5 transition-colors ${
                      ans.is_accepted
                        ? "bg-gold-champagne/15 text-gold-champagne border-gold-champagne"
                        : "border-surface-border text-foreground-secondary hover:text-gold-champagne hover:border-gold-champagne/50"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{ans.is_accepted ? "Accepted" : "Mark as Accepted"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Submit Your Answer Box */}
        <form onSubmit={handleSubmitAnswer} className="glass-panel rounded-3xl p-6 border border-surface-border shadow-sm space-y-3">
          <h3 className="font-heading font-bold text-sm text-foreground">
            Your Answer
          </h3>
          <p className="text-xs text-foreground-secondary">
            Share step-by-step solutions, code patterns, or campus advice.
          </p>
          <textarea
            rows={4}
            value={newAnswerBody}
            onChange={(e) => setNewAnswerBody(e.target.value)}
            placeholder="Write your answer clearly... Markdown and code blocks supported."
            required
            className="w-full p-3 rounded-2xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs sm:text-sm"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Post Your Answer</span>
            </button>
          </div>
        </form>
      </div>

      {/* Report Dialog */}
      <ReportDialog
        isOpen={!!reportingTitle}
        onClose={() => setReportingTitle(null)}
        contentType="question"
        contentTitle={reportingTitle || ""}
      />
    </div>
  );
}
