import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { isAllowedCollegeEmail } from "@/lib/constants/colleges";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/** Reads the signed-in student from the session cookie. Returns null if not signed in. */
export async function getSessionUser() {
    const store = cookies();
    const sb = createServerClient(URL, ANON, {
        cookies: { getAll: () => store.getAll(), setAll: () => { } },
    });
    const { data } = await sb.auth.getUser();
    return data.user ?? null;
}

/** Full-access client. Server only. Never import this in a client component. */
export function serviceClient(): SupabaseClient {
    return createClient(URL, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
}

export function isCollegeUser(email?: string | null) {
    return !!email && isAllowedCollegeEmail(email).isAllowed;
}

export function authorFields(user: { email?: string | null; user_metadata?: Record<string, any> }) {
    const m = user.user_metadata ?? {};
    const year = Number(m.year_of_study);
    return {
        author_name: String(m.full_name || user.email?.split("@")[0] || "Student").slice(0, 60),
        author_year: Number.isFinite(year) && year > 0 ? year : null,
    };
}

/** Returns a message if the student is currently muted or banned, otherwise null. */
export async function sanctionBlock(db: SupabaseClient, userId: string): Promise<string | null> {
    const { data } = await db.from("helpdesk_sanctions").select("*").eq("user_id", userId).maybeSingle();
    if (!data) return null;
    if (data.banned) return "Your HelpDesk access is paused while our team reviews your account.";
    if (data.muted_until && new Date(data.muted_until) > new Date()) {
        return `You are muted until ${new Date(data.muted_until).toLocaleString("en-IN")} because of earlier rule violations.`;
    }
    return null;
}

/** Adds a strike. 1 = warning, 2 = muted 24 hours, 3 = muted 7 days, 4+ = paused for review. */
export async function addStrike(db: SupabaseClient, userId: string): Promise<string> {
    const { data } = await db.from("helpdesk_sanctions").select("*").eq("user_id", userId).maybeSingle();
    const strikes = (data?.strikes ?? 0) + 1;
    const day = 86_400_000;
    const muted_until =
        strikes === 2 ? new Date(Date.now() + day).toISOString()
            : strikes === 3 ? new Date(Date.now() + 7 * day).toISOString()
                : data?.muted_until ?? null;

    await db.from("helpdesk_sanctions").upsert({
        user_id: userId,
        strikes,
        muted_until,
        banned: strikes >= 4,
        updated_at: new Date().toISOString(),
    });

    if (strikes === 1) return "This is your first warning. Repeated violations lead to muting and removal.";
    if (strikes === 2) return "You are muted for 24 hours.";
    if (strikes === 3) return "You are muted for 7 days.";
    return "Your HelpDesk access is paused for review.";
}

export async function recentCount(db: SupabaseClient, table: string, userId: string, minutes = 60) {
    const since = new Date(Date.now() - minutes * 60_000).toISOString();
    const { count } = await db
        .from(table)
        .select("id", { count: "exact", head: true })
        .eq("author_id", userId)
        .gte("created_at", since);
    return count ?? 0;
}