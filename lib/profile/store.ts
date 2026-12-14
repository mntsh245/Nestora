import { DEMO_USERS } from "@/lib/constants/demo-users";
import { ALLOWED_COLLEGES } from "@/lib/constants/colleges";
import { browserClient } from "@/lib/helpdesk/client";

export type Project = { title: string; about: string; link: string };

export type StudentProfile = {
    userId: string | null; // set only for a real signed-in account
    email: string;
    full_name: string;
    branch: string;
    year_of_study: number;
    roll_number: string;
    phone: string;
    bio: string;
    skills: string[];
    interests: string[];
    projects: Project[];
    achievements: string[];
    github: string;
    linkedin: string;
    portfolio: string;
    resume: string;
};

const keyFor = (email: string) => `nestora_profile_${email.toLowerCase()}`;

const blank: StudentProfile = {
    userId: null, email: "", full_name: "", branch: "", year_of_study: 0, roll_number: "", phone: "",
    bio: "", skills: [], interests: [], projects: [], achievements: [],
    github: "", linkedin: "", portfolio: "", resume: "",
};

function readSaved(email: string): Partial<StudentProfile> {
    try {
        return JSON.parse(localStorage.getItem(keyFor(email)) || "{}");
    } catch {
        return {};
    }
}

export function collegeName(email: string) {
    // The demo accounts belong to BBDITM, the same campus the sidebar shows.
    const domain = (email.split("@")[1] ?? "").replace("demo.nestora.dev", "bbditm.ac.in");
    return ALLOWED_COLLEGES.find((c) => c.domain === domain)?.name ?? domain;
}

/** Signed-in Supabase user first, then the demo account, then Aarav (same default as the top bar). */
export async function loadStudentProfile(): Promise<StudentProfile> {
    try {
        const { data } = await browserClient().auth.getUser();
        const u = data.user;
        if (u?.email) {
            const m = u.user_metadata ?? {};
            const saved = readSaved(u.email);
            // Account data wins over this browser's copy, so it follows the student across devices.
            const account: Partial<StudentProfile> = {};
            if (m.full_name) account.full_name = m.full_name;
            if (m.branch) account.branch = m.branch;
            if (m.year_of_study) account.year_of_study = Number(m.year_of_study);
            if (m.roll_number) account.roll_number = m.roll_number;
            if (typeof m.bio === "string") account.bio = m.bio;
            if (Array.isArray(m.skills)) account.skills = m.skills;
            if (Array.isArray(m.interests)) account.interests = m.interests;
            return { ...blank, ...saved, ...account, userId: u.id, email: u.email };
        }
    } catch {
        /* Supabase not configured or not signed in */
    }

    const stored = localStorage.getItem("nestora_active_email");
    const demo = DEMO_USERS.find((d) => d.email === stored) ?? (stored ? undefined : DEMO_USERS[0]);
    const email = demo?.email ?? stored!;
    const p = demo?.profile;
    const base: StudentProfile = {
        ...blank,
        email,
        full_name: p?.full_name ?? email.split("@")[0],
        branch: p?.branch ?? "",
        year_of_study: p?.year_of_study ?? 0,
        roll_number: p?.roll_number ?? "",
        bio: p?.bio ?? "",
        skills: p?.skills ?? [],
        interests: p?.interests ?? [],
    };
    return { ...base, ...readSaved(email), userId: null, email };
}

export async function saveStudentProfile(p: StudentProfile): Promise<{ synced: boolean }> {
    localStorage.setItem(keyFor(p.email), JSON.stringify({ ...p, userId: null }));
    if (!p.userId) return { synced: true };
    // Only the core fields go to the account. Large metadata bloats the login cookie.
    const { error } = await browserClient().auth.updateUser({
        data: {
            full_name: p.full_name, branch: p.branch, year_of_study: p.year_of_study,
            roll_number: p.roll_number, bio: p.bio, skills: p.skills, interests: p.interests,
        },
    });
    return { synced: !error };
}

export type Activity = {
    hackathons: number;
    tasksDone: number;
    tasksPending: number;
    doubtsAsked: number | null; // null = needs sign in
    answersGiven: number | null;
    helpful: number;
};

/** Real counts from what the other pages already save. */
export async function loadActivity(userId: string | null): Promise<Activity> {
    const read = (key: string, fallback: string) => {
        try {
            return JSON.parse(localStorage.getItem(key) || fallback);
        } catch {
            return JSON.parse(fallback);
        }
    };
    const regs = Object.values(read("nestora_registrations", "{}")) as { status: string }[];
    const tasks = read("nestora_custom_deadlines", "[]") as { is_completed?: boolean }[];
    const activity: Activity = {
        hackathons: regs.filter((r) => r.status === "registered").length,
        tasksDone: tasks.filter((t) => t.is_completed).length,
        tasksPending: tasks.filter((t) => !t.is_completed).length,
        doubtsAsked: null,
        answersGiven: null,
        helpful: 0,
    };
    if (!userId) return activity;

    try {
        const sb = browserClient();
        const [asked, answers] = await Promise.all([
            sb.from("helpdesk_questions_public").select("id", { count: "exact", head: true }).eq("is_mine", true),
            sb.from("helpdesk_answers").select("helpful_count").eq("author_id", userId),
        ]);
        if (!asked.error) activity.doubtsAsked = asked.count ?? 0;
        if (!answers.error) {
            const rows = (answers.data ?? []) as { helpful_count: number }[];
            activity.answersGiven = rows.length;
            activity.helpful = rows.reduce((sum, r) => sum + r.helpful_count, 0);
        }
    } catch {
        /* help desk tables not set up yet */
    }
    return activity;
}

/** Only allow web links, so a saved value can never run script when clicked. */
export function safeUrl(value: string) {
    const v = value.trim();
    if (!v) return "";
    try {
        const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch {
        return "";
    }
}
