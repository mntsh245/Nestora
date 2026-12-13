import { createBrowserClient } from "@supabase/ssr";

export type CategoryKey = "academics" | "tech" | "projects" | "campus" | "placements" | "wellbeing";

export const CATEGORIES: { key: CategoryKey; label: string; color: string }[] = [
    { key: "academics", label: "Academics", color: "#fff2a8" },
    { key: "tech", label: "Tech", color: "#bfe3ff" },
    { key: "projects", label: "Projects", color: "#dccbff" },
    { key: "campus", label: "Campus info", color: "#c4f0d2" },
    { key: "placements", label: "Placements", color: "#ffd5b0" },
    { key: "wellbeing", label: "Wellbeing", color: "#ffc9dc" },
];

export const categoryOf = (k: string) => CATEGORIES.find((c) => c.key === k) ?? CATEGORIES[0];

export interface Question {
    id: string;
    author_id: string | null;
    author_name: string;
    author_year: number | null;
    is_anonymous: boolean;
    mentors_only: boolean;
    category: CategoryKey;
    title: string;
    body: string;
    accepted_answer_id: string | null;
    created_at: string;
    is_mine: boolean;
    answer_count: number;
}

export interface Answer {
    id: string;
    question_id: string;
    author_id: string;
    author_name: string;
    author_year: number | null;
    body: string;
    helpful_count: number;
    created_at: string;
}

let client: ReturnType<typeof createBrowserClient> | null = null;
export function browserClient() {
    if (!client) {
        client = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    }
    return client;
}

export function timeAgo(iso: string) {
    const s = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (s < 3600) return `${Math.max(1, Math.floor(s / 60))}m ago`;
    if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
    if (s < 86400 * 7) return `${Math.floor(s / 86400)}d ago`;
    return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export const isSenior = (year: number | null) => (year ?? 0) >= 3;