"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { checkContent } from "@/lib/helpdesk/safety";
import { CATEGORIES, CategoryKey, Question, browserClient } from "@/lib/helpdesk/client";
import "./helpdesk.css";

function useEscape(onClose: () => void) {
    useEffect(() => {
        const f = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", f);
        return () => document.removeEventListener("keydown", f);
    }, [onClose]);
}

/* ------------------------------------------------------------------ */
/* Ask a question                                                      */
/* ------------------------------------------------------------------ */

export function AskDialog({
    onClose, onPosted, questions,
}: { onClose: () => void; onPosted: () => void; questions: Question[] }) {
    useEscape(onClose);
    const [category, setCategory] = useState<CategoryKey>("academics");
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [mentorsOnly, setMentorsOnly] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    // Search before asking: show similar questions while the student types the title.
    const similar = useMemo(() => {
        const words = title.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
        if (words.length === 0) return [];
        return questions
            .map((q) => ({ q, score: words.filter((w) => q.title.toLowerCase().includes(w)).length }))
            .filter((x) => x.score >= Math.min(2, words.length))
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map((x) => x.q);
    }, [title, questions]);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const verdict = checkContent(`${title}\n${body}`);
        if (!verdict.ok) return setError(verdict.message!);

        setBusy(true);
        const res = await fetch("/api/helpdesk/post", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ kind: "question", category, title, body, isAnonymous, mentorsOnly }),
        });
        const data = await res.json().catch(() => ({}));
        setBusy(false);
        if (!res.ok) return setError(data.error ?? "Something went wrong. Try again.");
        onPosted();
        onClose();
    };

    return (
        <div className="dw-overlay" onClick={onClose}>
            <form className="dw-dialog" role="dialog" aria-modal="true" aria-labelledby="ask-title" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
                <div className="flex items-start justify-between gap-3">
                    <h2 id="ask-title">Pin your doubt</h2>
                    <button type="button" className="dw-btn" style={{ height: 36, padding: "0 10px" }} onClick={onClose} aria-label="Close"><X className="h-4 w-4" /></button>
                </div>

                <label className="dw-label" htmlFor="q-cat">Category</label>
                <select id="q-cat" className="dw-field" value={category} onChange={(e) => setCategory(e.target.value as CategoryKey)}>
                    {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>

                <label className="dw-label" htmlFor="q-title">Your question in one line</label>
                <input id="q-title" className="dw-field" value={title} maxLength={150} required minLength={10}
                    onChange={(e) => setTitle(e.target.value)} placeholder="e.g. How do I prepare Compiler Design in 5 days?" />

                {similar.length > 0 && (
                    <div className="dw-similar">
                        <b>Already asked?</b>
                        <ul className="mt-1 list-disc pl-5">
                            {similar.map((q) => (
                                <li key={q.id}><Link href={`/helpdesk/${q.id}`} className="dw-link">{q.title}</Link></li>
                            ))}
                        </ul>
                    </div>
                )}

                <label className="dw-label" htmlFor="q-body">Details</label>
                <textarea id="q-body" className="dw-field" rows={5} value={body} maxLength={3000} required minLength={20}
                    onChange={(e) => setBody(e.target.value)} placeholder="What have you tried? What exactly is confusing?" />

                <label className="dw-check">
                    <input type="checkbox" checked={isAnonymous} onChange={(e) => setIsAnonymous(e.target.checked)} />
                    <span><b>Ask anonymously.</b> Other students will not see your name. Answers always show the name of the person answering. If rules are broken, the NESTORA team can still see who posted.</span>
                </label>
                <label className="dw-check">
                    <input type="checkbox" checked={mentorsOnly} onChange={(e) => setMentorsOnly(e.target.checked)} />
                    <span><b>Only 3rd and 4th year students can answer.</b> Useful for sensitive or personal questions.</span>
                </label>

                <p className="dw-soft mt-3">Do not share phone numbers or social handles. Keep it about studies and campus life.</p>
                {error && <p role="alert" className="dw-error">{error}</p>}

                <div className="mt-4 flex gap-2">
                    <button type="submit" className="dw-btn dw-btn-primary" disabled={busy}>{busy ? "Posting..." : "Post to the wall"}</button>
                    <button type="button" className="dw-btn" onClick={onClose}>Cancel</button>
                </div>
            </form>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Report a question or answer                                         */
/* ------------------------------------------------------------------ */

const REASONS = [
    { value: "harassment", label: "Harassment or unwanted contact" },
    { value: "sexual", label: "Sexual or inappropriate content" },
    { value: "abuse", label: "Abusive or hateful language" },
    { value: "harmful", label: "Wrong or harmful advice" },
    { value: "spam", label: "Spam or advertising" },
    { value: "other", label: "Something else" },
];

export function ReportDialog({
    targetType, targetId, onClose,
}: { targetType: "question" | "answer"; targetId: string; onClose: () => void }) {
    useEscape(onClose);
    const [reason, setReason] = useState("harassment");
    const [details, setDetails] = useState("");
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const sb = browserClient();
        const { data } = await sb.auth.getUser();
        if (!data.user) return setError("Please sign in to report.");
        const { error: err } = await sb.from("helpdesk_reports").insert({
            target_type: targetType, target_id: targetId, reporter_id: data.user.id, reason, details: details.trim() || null,
        });
        // 23505 = you already reported this one. Treat it as done.
        if (err && err.code !== "23505") return setError("Could not send the report. Try again.");
        setDone(true);
    };

    return (
        <div className="dw-overlay" onClick={onClose}>
            <form className="dw-dialog" role="dialog" aria-modal="true" aria-labelledby="rep-title" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
                <h2 id="rep-title">Report this {targetType}</h2>
                {done ? (
                    <>
                        <p className="mt-3 text-sm">Thank you. Our team reviews every report, and it may be hidden while we check. You do not need to do anything else.</p>
                        <SafetyNote />
                        <button type="button" className="dw-btn dw-btn-primary mt-4" onClick={onClose}>Close</button>
                    </>
                ) : (
                    <>
                        {REASONS.map((r) => (
                            <label key={r.value} className="dw-check">
                                <input type="radio" name="reason" value={r.value} checked={reason === r.value} onChange={() => setReason(r.value)} />
                                <span>{r.label}</span>
                            </label>
                        ))}
                        <label className="dw-label" htmlFor="rep-details">Anything we should know? (optional)</label>
                        <textarea id="rep-details" className="dw-field" rows={3} maxLength={500} value={details} onChange={(e) => setDetails(e.target.value)} />
                        {error && <p role="alert" className="dw-error">{error}</p>}
                        <div className="mt-4 flex gap-2">
                            <button type="submit" className="dw-btn dw-btn-primary">Send report</button>
                            <button type="button" className="dw-btn" onClick={onClose}>Cancel</button>
                        </div>
                    </>
                )}
            </form>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Where to get help if something serious happens                      */
/* ------------------------------------------------------------------ */

export function SafetyNote() {
    return (
        <div className="dw-panel mt-4 text-sm">
            <b>Feeling unsafe or harassed?</b>
            <p className="mt-1">
                Report it here, and also tell your college&apos;s Internal Complaints Committee (anti-harassment cell). In an emergency
                call <b>112</b>. Women helpline: <b>1091</b>. For online harassment you can file a complaint at{" "}
                <a className="dw-link" href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a>.
            </p>
        </div>
    );
}