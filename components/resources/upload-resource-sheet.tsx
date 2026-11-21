"use client";

import React, { useState } from "react";
import { X, Upload, FileText, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { Resource, ResourceType } from "@/types/database.types";
import { useSound } from "@/hooks/use-sound";

interface UploadResourceSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newResource: Resource) => void;
}

export function UploadResourceSheet({ isOpen, onClose, onSuccess }: UploadResourceSheetProps) {
  const { playSuccess, playError, playPop } = useSound();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [branch, setBranch] = useState("Computer Science & Engineering");
  const [semester, setSemester] = useState<number>(3);
  const [academicYear, setAcademicYear] = useState("2024-25");
  const [type, setType] = useState<ResourceType>("notes");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg("");
    const selected = e.target.files?.[0];
    if (!selected) return;

    // Max 10 MB limit check
    if (selected.size > 10 * 1024 * 1024) {
      playError();
      setErrorMsg("File exceeds 10 MB maximum limit. Please compress or choose a smaller PDF.");
      return;
    }

    playPop();
    setFile(selected);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim() || !subject.trim()) {
      playError();
      setErrorMsg("Please provide a resource title and subject.");
      return;
    }

    if (!file) {
      playError();
      setErrorMsg("Please select a document file (PDF, JPG, or PNG).");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      playSuccess();

      const newRes: Resource = {
        id: `res-${Date.now()}`,
        title,
        description,
        subject,
        semester,
        branch,
        academic_year: academicYear,
        type,
        file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        file_size: file.size,
        file_type: file.type || "application/pdf",
        uploaded_by: "usr-demo-aarav",
        college_id: "col-bbditm",
        upvotes_count: 1,
        downloads_count: 0,
        is_hidden: false,
        created_at: new Date().toISOString(),
      };

      onSuccess(newRes);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-surface border border-surface-border p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-foreground">Upload Study Resource</h3>
              <p className="text-[11px] text-foreground-secondary">
                Share notes, PYQs, or formula sheets with your college batch
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {/* File Upload Drop Zone */}
          <div className="space-y-1.5">
            <label className="font-semibold text-foreground">Document File (PDF / JPG / PNG, max ~10MB)</label>
            <div className="border-2 border-dashed border-surface-border rounded-2xl p-4 text-center hover:border-primary/50 transition-colors bg-surface-subtle/50 cursor-pointer relative">
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center gap-1.5 pointer-events-none">
                <FileText className="w-8 h-8 text-primary" />
                {file ? (
                  <span className="font-bold text-foreground text-xs">{file.name}</span>
                ) : (
                  <>
                    <span className="font-bold text-foreground">Click to browse or drop file here</span>
                    <span className="text-[10px] text-foreground-secondary">PDF, PNG, JPG up to 10MB</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Resource Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Operating Systems Solved PYQs (2019-2024)"
              required
              className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          {/* Subject & Semester */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-foreground">Subject Name</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Operating Systems"
                required
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Semester</label>
              <select
                value={semester}
                onChange={(e) => setSemester(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Branch & Type */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-foreground">Branch</label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                <option value="Computer Science & Engineering">CSE</option>
                <option value="Information Technology">IT</option>
                <option value="Electronics & Communication">ECE</option>
                <option value="Mechanical Engineering">Mechanical</option>
                <option value="Civil Engineering">Civil</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-foreground">Resource Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ResourceType)}
                className="w-full h-10 px-3 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
              >
                <option value="notes">Lecture Notes</option>
                <option value="pyq">Solved PYQ Paper</option>
                <option value="guide">Lab Manual / Guide</option>
                <option value="cheat_sheet">Formula Cheat Sheet</option>
                <option value="syllabus">Syllabus Blueprint</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Brief Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What topics or modules does this cover? Any key exam highlights?"
              className="w-full p-2.5 rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xs"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-10 rounded-xl border border-surface-border text-foreground hover:bg-surface-subtle font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 h-10 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold shadow-md flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Publish to Library</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
