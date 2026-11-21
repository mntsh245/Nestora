"use client";

import React, { useState } from "react";
import { X, Download, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, FileText, Sparkles } from "lucide-react";
import { Resource } from "@/types/database.types";
import { formatFileSize } from "@/lib/utils";
import { useSound } from "@/hooks/use-sound";

interface PdfPreviewModalProps {
  resource: Resource | null;
  onClose: () => void;
  onDownload: (res: Resource) => void;
}

export function PdfPreviewModal({ resource, onClose, onDownload }: PdfPreviewModalProps) {
  const { playPop } = useSound();
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);
  const totalPages = 14;

  if (!resource) return null;

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      playPop();
      setCurrentPage((p) => p + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      playPop();
      setCurrentPage((p) => p - 1);
    }
  };

  const handleZoomIn = () => {
    playPop();
    setZoomLevel((z) => Math.min(z + 20, 160));
  };

  const handleZoomOut = () => {
    playPop();
    setZoomLevel((z) => Math.max(z - 20, 80));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[90vh] flex flex-col rounded-3xl bg-surface border border-surface-border shadow-2xl overflow-hidden">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-surface-border bg-surface/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-heading font-bold text-sm text-foreground truncate max-w-md">
                {resource.title}
              </h3>
              <p className="text-[11px] text-foreground-secondary truncate">
                {resource.subject} • {resource.branch} • Sem {resource.semester} • {formatFileSize(resource.file_size)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Download Button */}
            <button
              type="button"
              onClick={() => onDownload(resource)}
              className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-subtle"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Viewer Body */}
        <div className="flex-1 bg-surface-subtle/60 overflow-auto p-4 sm:p-8 flex items-center justify-center">
          <div
            className="w-full max-w-2xl bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 p-8 sm:p-12 transition-all duration-200 select-none min-h-[500px] flex flex-col justify-between"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
          >
            {/* Simulated Watermark Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 text-xs text-slate-500 font-mono">
              <span className="flex items-center gap-1 text-indigo-700 font-bold">
                <Sparkles className="w-3 h-3 text-amber-500" />
                NESTORA VERIFIED ACADEMIC ARCHIVE
              </span>
              <span>PAGE {currentPage} / {totalPages}</span>
            </div>

            {/* Document Content Simulation */}
            <div className="my-6 space-y-4">
              <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                {resource.type.toUpperCase()} • {resource.academic_year}
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {resource.subject} — Module {currentPage}
              </h2>
              <div className="space-y-2 text-xs leading-relaxed text-slate-700">
                <p>
                  <strong>Topic Overview:</strong> Key definitions, circuit/algorithmic proofs, and typical university exam questions compiled by verified students of {resource.branch}.
                </p>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-800 space-y-1">
                  <div>1. Time Complexity: T(n) = 2T(n/2) + O(n) =&gt; O(n log n) by Master Theorem</div>
                  <div>2. Memory Address Resolution: Base_Address + (Index * Element_Size)</div>
                  <div>3. University Frequent Question (AKTU 2023, 2021, 2019 - 10 Marks)</div>
                </div>
                <p>
                  <em>Note from uploader:</em> Highlighted questions have appeared in 3 of the last 4 end-semester question papers. Review solved numericals thoroughly.
                </p>
              </div>
            </div>

            {/* Footer stamp */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400">
              <span>Shared for Educational Use on NESTORA</span>
              <span>Verified Institution: Babu Banarasi Das Institute</span>
            </div>
          </div>
        </div>

        {/* Modal Bottom Controls */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 border-t border-surface-border bg-surface text-xs">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1.5 rounded-lg border border-surface-border hover:bg-surface-subtle"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono text-foreground-secondary">{zoomLevel}%</span>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1.5 rounded-lg border border-surface-border hover:bg-surface-subtle"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-surface-border hover:bg-surface-subtle disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-medium text-foreground-secondary">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-surface-border hover:bg-surface-subtle disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
