import { NextResponse } from "next/server";
import type { Hackathon } from "@/types/database.types";

export const dynamic = "force-dynamic";

const HOUR = 3600;
const UA = "NestoraStudentPlatform/1.0 (+https://github.com/mntshcoder965/Nestora)";

const strip = (s?: string) => (s ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
const https = (u?: string) => (!u ? undefined : u.startsWith("//") ? `https:${u}` : u);

// Devpost gives dates as text: "Dec 01 - Jan 15, 2027", "Dec 01 - 15, 2026" or "Nov 03, 2026 - Jan 12, 2027"
function parseEnd(range?: string): Date | null {
    if (!range) return null;
    const parts = range.split(/\s[-–]\s/);
    let end = parts[parts.length - 1].trim();
    const month = parts[0].match(/^[A-Za-z]{3}/);
    if (/^\d/.test(end) && month) end = `${month[0]} ${end}`;
    const d = new Date(end);
    return Number.isNaN(d.getTime()) ? null : d;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function fromDevpost(h: any): Hackathon | null {
    const end = parseEnd(h.submission_period_dates);
    if (!end || end.getTime() < Date.now()) return null; // expired: never show

    const location = h.displayed_location?.location ?? "";
    const themes: string[] = (h.themes ?? []).map((t: any) => t.name).filter(Boolean);
    const iso = end.toISOString();

    return {
        id: `dp-${h.id}`,
        title: h.title,
        organizer_name: h.organization_name || "Devpost",
        mode: /online/i.test(location) ? "Online" : "Offline",
        prize_pool: strip(h.prize_amount) || "See official page",
        deadline: iso,
        event_date: iso,
        eligibility: "Open to all. Check the official rules before registering.",
        description: `${h.title} is hosted on Devpost${h.organization_name ? ` by ${h.organization_name}` : ""}. ${themes.length ? `Tracks: ${themes.join(", ")}. ` : ""
            }Open the official page for rules, prizes and judging criteria.`,
        banner_url: https(h.thumbnail_url),
        registration_url: h.url,
        tags: themes.slice(0, 5),
        source: "Devpost",
    } as unknown as Hackathon;
}

async function devpostPage(page: number): Promise<any[]> {
    const url = `https://devpost.com/api/hackathons?status[]=upcoming&status[]=open&order_by=deadline&page=${page}`;
    const res = await fetch(url, {
        headers: { "User-Agent": UA, Accept: "application/json" },
        next: { revalidate: HOUR },
    });
    if (!res.ok) throw new Error(`Devpost ${res.status}`);
    const json = await res.json();
    return json.hackathons ?? [];
}

// Optional second source: your own deployed copy of an aggregator (Devfolio, Unstop, MLH...).
// Field names below are best guesses. Open the URL in your browser and adjust if needed.
async function fromAggregator(): Promise<Hackathon[]> {
    const base = process.env.HACKATHON_AGG_URL;
    if (!base) return [];
    const res = await fetch(`${base}/api/v1/hackathons`, { next: { revalidate: HOUR } });
    if (!res.ok) return [];
    const json = await res.json();
    const list: any[] = json.data ?? json.hackathons ?? [];

    return list
        .map((x, i): Hackathon | null => {
            const end = new Date(x.registration_end ?? x.end_date ?? "");
            if (Number.isNaN(end.getTime()) || end.getTime() < Date.now()) return null;
            const iso = end.toISOString();
            const platform = x.platform ?? x.source ?? "Community";
            return {
                id: `agg-${platform}-${x.id ?? i}`,
                title: x.title ?? x.name,
                organizer_name: x.organizer ?? platform,
                mode: /offline|in-person/i.test(x.mode ?? "") ? "Offline" : /hybrid/i.test(x.mode ?? "") ? "Hybrid" : "Online",
                prize_pool: x.prize ?? x.prize_pool ?? "See official page",
                deadline: iso,
                event_date: x.start_date ? new Date(x.start_date).toISOString() : iso,
                eligibility: "Check the official page.",
                description: `${x.title ?? x.name} on ${platform}. Open the official page for details.`,
                banner_url: https(x.image ?? x.banner ?? x.thumbnail),
                registration_url: x.url,
                tags: Array.isArray(x.tags) ? x.tags.slice(0, 5) : [],
                source: platform,
            } as unknown as Hackathon;
        })
        .filter((h): h is Hackathon => !!h && !!h.title && !!h.registration_url);
}

export async function GET() {
    const [devpost, agg] = await Promise.all([
        Promise.allSettled([1, 2, 3, 4].map(devpostPage)).then((r) =>
            r.flatMap((p) => (p.status === "fulfilled" ? p.value : [])).map(fromDevpost)
        ),
        fromAggregator().catch(() => [] as Hackathon[]),
    ]);

    const seen = new Set<string>();
    const hackathons = [...agg, ...devpost.filter((h): h is Hackathon => !!h)]
        .filter((h) => {
            const key = h.title.toLowerCase().trim();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        })
        .sort((a, b) => +new Date(a.deadline) - +new Date(b.deadline));

    return NextResponse.json({ hackathons, updatedAt: new Date().toISOString() });
}