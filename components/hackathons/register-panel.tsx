"use client";

import React, { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { ExternalLink, X } from "lucide-react";
import { Hackathon } from "@/types/database.types";
import { Registration } from "@/hooks/use-registrations";
import { formatDate } from "@/lib/utils";
import "./hackathons.css";

interface Props {
    hackathon: Hackathon;
    registration?: Registration;
    onOpenOfficial: (h: Hackathon) => void; // opens the official site and marks "started"
    onConfirm: (h: Hackathon, proof?: string) => void;
    onReset: (h: Hackathon) => void;
    onClose: () => void;
}

type Details = { label: string; value: string }[];

function useMyDetails(): Details {
    const [details, setDetails] = useState<Details>([]);

    useEffect(() => {
        const fallbackEmail = localStorage.getItem("nestora_active_email") ?? "";
        const build = (m: Record<string, any> = {}, email = fallbackEmail): Details =>
            [
                { label: "Full name", value: m.full_name ?? "" },
                { label: "College email", value: email },
                { label: "Branch", value: m.branch ?? "" },
                { label: "Year of study", value: m.year_of_study ? String(m.year_of_study) : "" },
                { label: "Skills", value: Array.isArray(m.skills) ? m.skills.join(", ") : "" },
            ].filter((d) => d.value);

        try {
            const sb = createBrowserClient(
                process.env.NEXT_PUBLIC_SUPABASE_URL!,
                process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
            );
            sb.auth
                .getUser()
                .then(({ data }) => setDetails(build(data.user?.user_metadata, data.user?.email ?? fallbackEmail)))
                .catch(() => setDetails(build()));
        } catch {
            setDetails(build());
        }
    }, []);

    return details;
}

function CopyRow({ label, value }: { label: string; value: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <div className="hz-copy">
            <span>
                <span className="hz-soft">{label}: </span>
                {value}
            </span>
            <button
                type="button"
                onClick={async () => {
                    try {
                        await navigator.clipboard.writeText(value);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1500);
                    } catch {
                        /* clipboard blocked */
                    }
                }}
            >
                {copied ? "Copied" : "Copy"}
            </button>
        </div>
    );
}

export function RegisterPanel({ hackathon: h, registration, onOpenOfficial, onConfirm, onReset, onClose }: Props) {
    const details = useMyDetails();
    const [proof, setProof] = useState("");
    const status = registration?.status;

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [onClose]);

    return (
        <div className="hz-overlay" onClick={onClose}>
            <div
                className="hz-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="reg-title"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <p className="hz-soft">Registration closes {formatDate(h.deadline)}</p>
                        <h2 id="reg-title">{h.title}</h2>
                        <p className="hz-soft">by {h.organizer_name}</p>
                    </div>
                    <button type="button" onClick={onClose} aria-label="Close" className="hz-icon" style={{ flex: "0 0 36px", height: 36 }}>
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <ol>
                    <li>
                        <span className="hz-num" data-done="true">1</span>
                        <div>
                            <b>Check you are eligible</b>
                            <p className="hz-soft">{h.eligibility}</p>
                        </div>
                    </li>

                    <li>
                        <span className="hz-num" data-done={!!status}>2</span>
                        <div>
                            <b>Keep your details ready</b>
                            <p className="hz-soft">Most forms ask for these. Copy and paste them on the official site.</p>
                            {details.length === 0 ? (
                                <p className="hz-note">Complete your profile to see your details here.</p>
                            ) : (
                                details.map((d) => <CopyRow key={d.label} {...d} />)
                            )}
                        </div>
                    </li>

                    <li>
                        <span className="hz-num" data-done={!!status}>3</span>
                        <div>
                            <b>Register on the official website</b>
                            <p className="hz-soft">
                                The registration happens on the organizer&apos;s site, not on NESTORA. It opens in a new tab.
                            </p>
                            <button
                                type="button"
                                className="hz-btn hz-btn-primary mt-2"
                                style={{ width: "100%", flex: "none" }}
                                onClick={() => onOpenOfficial(h)}
                            >
                                {status ? "Open official site again" : "Open official site"}
                                <ExternalLink className="h-4 w-4" />
                            </button>
                            <p className="hz-note">NESTORA never sees your passwords or what you type on that site.</p>
                        </div>
                    </li>

                    <li>
                        <span className="hz-num" data-done={status === "registered"}>4</span>
                        <div>
                            <b>Come back and confirm</b>
                            {status === "registered" ? (
                                <>
                                    <p className="hz-status mt-1" data-s="registered">✓ Marked as registered. The deadline is in your Deadline Manager.</p>
                                    {registration?.proof && <p className="hz-note">Your note: {registration.proof}</p>}
                                    <button type="button" className="hz-note underline" onClick={() => onReset(h)}>
                                        Not registered after all? Reset
                                    </button>
                                </>
                            ) : status === "started" ? (
                                <>
                                    <p className="hz-soft">Did you finish the form on the official site?</p>
                                    <label htmlFor="proof" className="hz-note">Confirmation ID or email subject (optional)</label>
                                    <input id="proof" type="text" value={proof} onChange={(e) => setProof(e.target.value)} placeholder="e.g. Registration #48213" />
                                    <div className="mt-3 flex gap-2">
                                        <button type="button" className="hz-btn hz-btn-primary" onClick={() => onConfirm(h, proof)}>
                                            Yes, I registered
                                        </button>
                                        <button type="button" className="hz-btn" onClick={onClose}>Not yet</button>
                                    </div>
                                    <p className="hz-note">
                                        This is your own confirmation. Always check the organizer&apos;s email to be sure you are in.
                                    </p>
                                </>
                            ) : (
                                <p className="hz-soft">After you open the official site, this step unlocks.</p>
                            )}
                        </div>
                    </li>
                </ol>
            </div>
        </div>
    );
}