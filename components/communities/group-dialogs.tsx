"use client";

import React, { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { checkContent } from "@/lib/helpdesk/safety";
import { browserClient } from "@/lib/helpdesk/client";
import { GROUP_CATEGORIES, GroupCategory, PLATFORMS, parseGroupLink } from "@/lib/community/links";
import "./board.css";

function useEscape(onClose: () => void) {
    useEffect(() => {
        const f = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", f);
        return () => document.removeEventListener("keydown", f);
    }, [onClose]);
}

/* ------------------------------------------------------------------ */
/* Share a group                                                       */
/* ------------------------------------------------------------------ */

export function ShareGroupDialog({ onClose, onShared }: { onClose: () => void; onShared: () => void }) {
    useEscape(onClose);
    const [link, setLink] = useState("");
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState<GroupCategory>("college");
    const [collegeOnly, setCollegeOnly] = useState(true);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    // Live check, so students see straight away if the link is the right kind.
    const parsed = useMemo(() => (link.trim() ? parseGroupLink(link) : null), [link]);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!parsed || "error" in parsed) return setError(parsed && "error" in parsed ? parsed.error : "Paste the group invite link.");
        const verdict = checkContent(`${name}\n${description}`, { allowPlatformNames: true });
        if (!verdict.ok) return setError(verdict.message!);

        setBusy(true);
        const res = await fetch("/api/community/groups", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ link, name, description, category, openToAll: !collegeOnly }),
        });
        const data = await res.json().catch(() => ({}));
        setBusy(false);
        if (!res.ok) return setError(data.error ?? "Something went wrong. Try again.");
        onShared();
        onClose();
    };

    return (
        <div className="nb-overlay" onClick={onClose}>
            <form className="nb-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
                <div className="flex items-start justify-between gap-3">
                    <h2 id="share-title">Pin a group on the wall</h2>
                    <button type="button" className="nb-btn" style={{ height: 36, padding: "0 10px" }} onClick={onClose} aria-label="Close"><X className="h-4 w-4" /></button>
                </div>
                <p className="nb-soft mt-1">Share a WhatsApp, Telegram or Discord group so classmates can join. Only group invite links are accepted, never a personal number.</p>

                <label className="nb-label" htmlFor="g-link">Group invite link</label>
                <input id="g-link" className="nb-field" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://chat.whatsapp.com/..." autoComplete="off" />
                {parsed && "platform" in parsed && <p className="nb-ok">{PLATFORMS[parsed.platform].label} group link detected.</p>}
                {parsed && "error" in parsed && <p className="nb-error">{parsed.error}</p>}
                {!parsed && (
                    <p className="nb-soft mt-1">
                        {(Object.keys(PLATFORMS) as (keyof typeof PLATFORMS)[]).map((p) => `${PLATFORMS[p].label}: ${PLATFORMS[p].how}`).join(". ")}.
                    </p>
                )}

                <label className="nb-label" htmlFor="g-name">Group name</label>
                <input id="g-name" className="nb-field" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} placeholder="e.g. BBDITM CSE 2023 Batch" />

                <label className="nb-label" htmlFor="g-desc">What is this group for?</label>
                <textarea id="g-desc" className="nb-field" rows={3} value={description} maxLength={400} onChange={(e) => setDescription(e.target.value)}
                    placeholder="Who should join, and what will be discussed? Do not write phone numbers here." />

                <label className="nb-label" htmlFor="g-cat">Category</label>
                <select id="g-cat" className="nb-field" value={category} onChange={(e) => setCategory(e.target.value as GroupCategory)}>
                    {GROUP_CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>

                <label className="nb-check">
                    <input type="checkbox" checked={collegeOnly} onChange={(e) => setCollegeOnly(e.target.checked)} />
                    <span><b>Only students of my college can see this.</b> Untick it to let students from other colleges find it too.</span>
                </label>

                <p className="nb-soft mt-3">Your name is shown with the group. Scam, adult or abusive groups are removed and the person who shared them can lose access.</p>
                {error && <p role="alert" className="nb-error">{error}</p>}

                <div className="mt-4 flex gap-2">
                    <button type="submit" className="nb-btn nb-btn-primary" disabled={busy}>{busy ? "Pinning..." : "Pin it"}</button>
                    <button type="button" className="nb-btn" onClick={onClose}>Cancel</button>
                </div>
            </form>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Report a group                                                      */
/* ------------------------------------------------------------------ */

const REASONS = [
    { value: "scam", label: "Scam, fake offer or asks for money" },
    { value: "adult", label: "Adult or inappropriate content" },
    { value: "harassment", label: "Harassment or abuse" },
    { value: "spam", label: "Spam or advertising" },
    { value: "dead", label: "Link is expired or not working" },
    { value: "other", label: "Something else" },
];

export function ReportGroupDialog({ groupId, onClose }: { groupId: string; onClose: () => void }) {
    useEscape(onClose);
    const [reason, setReason] = useState("scam");
    const [details, setDetails] = useState("");
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const sb = browserClient();
        const { data } = await sb.auth.getUser();
        if (!data.user) return setError("Please sign in to report.");
        const { error: err } = await sb.from("community_group_reports").insert({
            group_id: groupId, reporter_id: data.user.id, reason, details: details.trim() || null,
        });
        if (err && err.code !== "23505") return setError("Could not send the report. Try again."); // 23505 = already reported
        setDone(true);
    };

    return (
        <div className="nb-overlay" onClick={onClose}>
            <form className="nb-dialog" role="dialog" aria-modal="true" aria-labelledby="grep-title" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
                <h2 id="grep-title">Report this group</h2>
                {done ? (
                    <>
                        <p className="mt-3 text-sm">Thank you. Our team reviews every report, and the group may be hidden while we check.</p>
                        <button type="button" className="nb-btn nb-btn-primary mt-4" onClick={onClose}>Close</button>
                    </>
                ) : (
                    <>
                        {REASONS.map((r) => (
                            <label key={r.value} className="nb-check">
                                <input type="radio" name="reason" value={r.value} checked={reason === r.value} onChange={() => setReason(r.value)} />
                                <span>{r.label}</span>
                            </label>
                        ))}
                        <label className="nb-label" htmlFor="grep-details">Anything we should know? (optional)</label>
                        <textarea id="grep-details" className="nb-field" rows={3} maxLength={500} value={details} onChange={(e) => setDetails(e.target.value)} />
                        {error && <p role="alert" className="nb-error">{error}</p>}
                        <div className="mt-4 flex gap-2">
                            <button type="submit" className="nb-btn nb-btn-primary">Send report</button>
                            <button type="button" className="nb-btn" onClick={onClose}>Cancel</button>
                        </div>
                    </>
                )}
            </form>
        </div>
    );
}