"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, CalendarPlus, Check } from "lucide-react";
import { Hackathon } from "@/types/database.types";
import { Registration } from "@/hooks/use-registrations";
import { formatDate } from "@/lib/utils";
import "./hackathons.css";

interface Props {
    hackathon: Hackathon;
    registration?: Registration;
    onRegister: (h: Hackathon) => void;
    onAddToDeadlines: (h: Hackathon) => void;
    onBookmark: (id: string) => void;
    isBookmarked: boolean;
    isAddedToDeadlines: boolean;
}

export function EventCard({
    hackathon: h,
    registration,
    onRegister,
    onAddToDeadlines,
    onBookmark,
    isBookmarked,
    isAddedToDeadlines,
}: Props) {
    const days = Math.max(0, Math.ceil((new Date(h.deadline).getTime() - Date.now()) / 86_400_000));
    const source = (h as unknown as { source?: string }).source;

    const cta =
        registration?.status === "registered" ? "View registration" : registration ? "Continue registration" : "Register";

    return (
        <article className="hz-card">
            <div className="hz-row">
                <span className="hz-tag">{h.mode}</span>
                <span className="hz-badge" data-urgent={days <= 3}>
                    {days === 0 ? "Closes today" : `${days} day${days === 1 ? "" : "s"} left`}
                </span>
            </div>

            <h3 className="hz-title">
                <Link href={`/hackathons/${h.id}`}>{h.title}</Link>
            </h3>
            <p className="hz-soft">
                by {h.organizer_name}
                {source ? ` · via ${source}` : ""}
            </p>

            <p className="text-sm">
                <b>Prize pool:</b> {h.prize_pool}
            </p>
            <p className="hz-soft">Register by {formatDate(h.deadline)}</p>

            {h.tags?.length > 0 && (
                <div className="hz-tags">
                    {h.tags.slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                    ))}
                </div>
            )}

            {registration && (
                <p className="hz-status" data-s={registration.status}>
                    {registration.status === "registered" ? "✓ You are registered" : "Registration in progress"}
                </p>
            )}

            <div className="hz-actions">
                <button type="button" className="hz-btn hz-btn-primary" onClick={() => onRegister(h)}>
                    {cta}
                </button>
                <button
                    type="button"
                    className="hz-icon"
                    aria-label={isAddedToDeadlines ? "Added to deadlines" : "Add to deadlines"}
                    disabled={isAddedToDeadlines}
                    onClick={() => onAddToDeadlines(h)}
                >
                    {isAddedToDeadlines ? <Check className="h-4 w-4" /> : <CalendarPlus className="h-4 w-4" />}
                </button>
                <button
                    type="button"
                    className="hz-icon"
                    aria-pressed={isBookmarked}
                    aria-label={isBookmarked ? "Remove bookmark" : "Bookmark"}
                    onClick={() => onBookmark(h.id)}
                >
                    {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
            </div>
        </article>
    );
}