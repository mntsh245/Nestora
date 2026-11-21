"use client";

import React, { useState, useMemo } from "react";
import { Search, Plus, HelpCircle, CheckCircle2, Sparkles, Filter } from "lucide-react";
import { INITIAL_QUESTIONS } from "@/lib/mock-data";
import { Question, QuestionCategory } from "@/types/database.types";
import { QuestionCard } from "@/components/helpdesk/question-card";
import { AskQuestionModal } from "@/components/helpdesk/ask-question-modal";
import { ReportDialog } from "@/components/shared/report-dialog";
import { useSound } from "@/hooks/use-sound";

const CATEGORIES: (QuestionCategory | "all")[] = ["all", "Academics", "Tech", "Projects", "Campus Info", "Placements"];

export function HelpDeskFeed() {
  const { playPop } = useSound();

  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | "all">("all");
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [reportingQuestion, setReportingQuestion] = useState<Question | null>(null);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matches = q.title.toLowerCase().includes(query) || q.body.toLowerCase().includes(query);
        if (!matches) return false;
      }
      if (selectedCategory !== "all" && q.category !== selectedCategory) {
        return false;
      }
      return true;
    });
  }, [questions, searchQuery, selectedCategory]);

  const handleSuccessAsk = (newQ: Question) => {
    setQuestions([newQ, ...questions]);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-violet-accent/15 text-violet-accent mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Peer Knowledge Base</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
            Campus HelpDesk (Q&A)
          </h1>
          <p className="text-xs sm:text-sm text-foreground-secondary mt-1">
            Real questions answered by verified classmates, seniors, and campus organizers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playPop();
            setIsAskModalOpen(true);
          }}
          className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 shrink-0 transform hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" />
          <span>Ask a Question</span>
        </button>
      </div>

      {/* Search & Category Filter Toolbar */}
      <div className="glass-panel p-4 sm:p-5 rounded-3xl border border-surface-border shadow-sm space-y-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search past questions before asking (e.g. Wi-Fi proxy, SIH tech stack, lab assignments)..."
            className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-2xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playPop();
                setSelectedCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                selectedCategory === cat
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
              }`}
            >
              {cat === "all" ? "All Categories" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="p-12 rounded-3xl bg-surface border border-surface-border text-center space-y-3">
          <HelpCircle className="w-12 h-12 text-foreground-secondary/40 mx-auto" />
          <h3 className="font-heading font-bold text-base text-foreground">No Questions Found</h3>
          <p className="text-xs text-foreground-secondary max-w-sm mx-auto">
            Nobody has asked about this yet. Be the first to start a conversation!
          </p>
          <button
            type="button"
            onClick={() => setIsAskModalOpen(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary-hover shadow-md inline-flex items-center gap-1.5 mt-2"
          >
            <Plus className="w-4 h-4" />
            <span>Ask Your Question</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredQuestions.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              onReport={(question) => setReportingQuestion(question)}
            />
          ))}
        </div>
      )}

      {/* Ask Question Modal */}
      <AskQuestionModal
        isOpen={isAskModalOpen}
        onClose={() => setIsAskModalOpen(false)}
        onSuccess={handleSuccessAsk}
      />

      {/* Report Dialog */}
      <ReportDialog
        isOpen={!!reportingQuestion}
        onClose={() => setReportingQuestion(null)}
        contentType="question"
        contentTitle={reportingQuestion?.title}
      />
    </div>
  );
}

export default function HelpDeskPage() {
  return <HelpDeskFeed />;
}
