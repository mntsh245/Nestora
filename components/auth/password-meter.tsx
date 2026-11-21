"use client";

import React from "react";
import { Check, X } from "lucide-react";

interface PasswordMeterProps {
  pass: string;
}

export function PasswordMeter({ pass }: PasswordMeterProps) {
  if (!pass) return null;

  const hasLength = pass.length >= 8;
  const hasUpper = /[A-Z]/.test(pass);
  const hasNumber = /[0-9]/.test(pass);
  const hasSpecial = /[^A-Za-z0-9]/.test(pass);

  const score = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

  const getLabel = () => {
    switch (score) {
      case 1:
        return { label: "Weak", color: "bg-red-500", text: "text-red-500" };
      case 2:
        return { label: "Fair", color: "bg-amber-500", text: "text-amber-500" };
      case 3:
        return { label: "Good", color: "bg-indigo-500", text: "text-indigo-500" };
      case 4:
        return { label: "Strong", color: "bg-emerald-500", text: "text-emerald-500" };
      default:
        return { label: "Very Weak", color: "bg-slate-300", text: "text-slate-400" };
    }
  };

  const current = getLabel();

  return (
    <div className="space-y-2 mt-1.5">
      {/* Progress Bars */}
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-all duration-200 ${
              step <= score ? current.color : "bg-surface-subtle"
            }`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px]">
        <span className="text-foreground-secondary">Password strength:</span>
        <span className={`font-bold ${current.text}`}>{current.label}</span>
      </div>

      {/* Rules Checklist */}
      <div className="grid grid-cols-2 gap-1 text-[10px] text-foreground-secondary pt-1">
        <span className={`flex items-center gap-1 ${hasLength ? "text-emerald-600 dark:text-emerald-400 font-semibold" : ""}`}>
          {hasLength ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />} 8+ characters
        </span>
        <span className={`flex items-center gap-1 ${hasUpper ? "text-emerald-600 dark:text-emerald-400 font-semibold" : ""}`}>
          {hasUpper ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />} 1 uppercase
        </span>
        <span className={`flex items-center gap-1 ${hasNumber ? "text-emerald-600 dark:text-emerald-400 font-semibold" : ""}`}>
          {hasNumber ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />} 1 number
        </span>
        <span className={`flex items-center gap-1 ${hasSpecial ? "text-emerald-600 dark:text-emerald-400 font-semibold" : ""}`}>
          {hasSpecial ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />} 1 special char
        </span>
      </div>
    </div>
  );
}

