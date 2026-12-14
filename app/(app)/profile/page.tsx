"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, LogOut, ShieldCheck, Github, Linkedin, Globe, Link2, ExternalLink, Building2 } from "lucide-react";
import { DEMO_USERS } from "@/lib/constants/demo-users";
import { ALLOWED_COLLEGES } from "@/lib/constants/colleges";
import { browserClient } from "@/lib/helpdesk/client";
import { EditProfileDialog, ProfileData } from "@/components/profile/edit-profile-dialog";
import "@/components/profile/profile.css";

/* ------------------------------------------------------------------ */
/* Types and helpers                                                   */
/* ------------------------------------------------------------------ */

interface Identity { id?: string; name: string; email: string; domain: string; college: string; branch: string; year: number }
interface Stats { asked: number; answered: number; helpful: number; accepted: number; groups: number; registered: number; tasksDone: number }
interface Loaded { identity: Identity; profile: ProfileData; stats: Stats; heat: Map<string, number>; readOnly: boolean }

const EMPTY: ProfileData = { headline: "", bio: "", skills: [], interests: [], links: [], projects: [] };
const WEEKS = 20;

const pad = (n: number) => String(n).padStart(2, "0");
const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function currentSemester(year: number) {
  return Math.min(8, Math.max(1, year * 2 - (new Date().getMonth() >= 6 ? 1 : 0)));
}

function readJson<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || "") as T; } catch { return fallback; }
}

async function loadAll(): Promise<Loaded | null> {
  const localRegs = readJson<Record<string, { status: string; at: string }>>("nestora_registrations", {});
  const localTasks = readJson<{ is_completed?: boolean }[]>("nestora_custom_deadlines", []);
  const registered = Object.values(localRegs).filter((r) => r.status === "registered").length;
  const tasksDone = localTasks.filter((t) => t.is_completed).length;

  const sb = browserClient();
  let user = null as Awaited<ReturnType<typeof sb.auth.getUser>>["data"]["user"];
  try { user = (await sb.auth.getUser()).data.user; } catch { /* not configured */ }

  const heat = new Map<string, number>();
  const bump = (iso: string) => { const k = dayKey(new Date(iso)); heat.set(k, (heat.get(k) ?? 0) + 1); };
  Object.values(localRegs).forEach((r) => r.at && bump(r.at));

  // Demo accounts have no real session, so show their sample profile read-only.
  if (!user) {
    const email = localStorage.getItem("nestora_active_email");
    if (!email) return null;
    const demo = (DEMO_USERS as any[]).find((d) => d.email === email || d.profile?.email === email);
    const p = demo?.profile ?? {};
    return {
      identity: { name: p.full_name ?? email.split("@")[0], email, domain: email.split("@")[1] ?? "", college: "Demo college", branch: p.branch ?? "", year: Number(p.year_of_study) || 0 },
      profile: { ...EMPTY, bio: p.bio ?? "", skills: p.skills ?? [], interests: p.interests ?? [] },
      stats: { asked: 0, answered: 0, helpful: 0, accepted: 0, groups: 0, registered, tasksDone },
      heat, readOnly: true,
    };
  }

  const m = user.user_metadata ?? {};
  const domain = (user.email ?? "").split("@")[1] ?? "";
  const college = (ALLOWED_COLLEGES as any[]).find((c) => c.id === m.college_id)?.name ?? domain;

  const [prof, qs, ans, grp] = await Promise.all([
    sb.from("student_profiles").select("*").eq("user_id", user.id).maybeSingle(),
    sb.from("helpdesk_questions").select("created_at").eq("author_id", user.id),
    sb.from("helpdesk_answers").select("id,created_at,helpful_count").eq("author_id", user.id),
    sb.from("community_groups").select("created_at").eq("author_id", user.id).neq("status", "removed"),
  ]);

  const questions = qs.data ?? [], answers = ans.data ?? [], groups = grp.data ?? [];
  [...questions, ...answers, ...groups].forEach((r: { created_at: string }) => bump(r.created_at));

  let accepted = 0;
  if (answers.length) {
    const { data } = await sb.from("helpdesk_questions_public").select("id").in("accepted_answer_id", answers.map((a: { id: string }) => a.id));
    accepted = data?.length ?? 0;
  }

  // First visit: start from what the student entered at signup.
  const row = prof.data;
  const profile: ProfileData = row
    ? { headline: row.headline ?? "", bio: row.bio ?? "", skills: row.skills ?? [], interests: row.interests ?? [], links: row.links ?? [], projects: row.projects ?? [] }
    : { ...EMPTY, bio: String(m.bio ?? "").slice(0, 300), skills: Array.isArray(m.skills) ? m.skills.slice(0, 15) : [], interests: Array.isArray(m.interests) ? m.interests.slice(0, 10) : [] };

  return {
    identity: { id: user.id, name: m.full_name || user.email?.split("@")[0] || "Student", email: user.email ?? "", domain, college, branch: m.branch ?? "", year: Number(m.year_of_study) || 0 },
    profile,
    stats: {
      asked: questions.length, answered: answers.length,
      helpful: answers.reduce((s: number, a: { helpful_count: number }) => s + (a.helpful_count ?? 0), 0),
      accepted, groups: groups.length, registered, tasksDone,
    },
    heat, readOnly: false,
  };
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState<Loaded | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    setData(await loadAll());
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const save = async (next: ProfileData): Promise<string | null> => {
    if (!data?.identity.id) return "Sign in with your college email to edit your profile.";
    const { error } = await browserClient().from("student_profiles").upsert({
      user_id: data.identity.id, ...next, updated_at: new Date().toISOString(),
    });
    if (error) return "Could not save. Make sure student_profiles.sql has been run in Supabase.";
    setData({ ...data, profile: next });
    setEditing(false);
    setToast("Profile saved.");
    setTimeout(() => setToast(""), 3000);
    return null;
  };

  const signOut = async () => {
    try { await browserClient().auth.signOut(); } catch { /* ignore */ }
    localStorage.removeItem("nestora_active_email");
    router.push("/login");
    router.refresh();
  };

  const done = data ? completeness(data.profile) : [];
  const percent = done.length ? Math.round((done.filter((d) => d.ok).length / done.length) * 100) : 0;

  const cells = useMemo(() => {
    if (!data) return [];
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (WEEKS * 7 - 1));
    const out: { key: string; level: number; n: number; empty?: boolean }[] = [];
    for (let i = 0; i < start.getDay(); i++) out.push({ key: `p${i}`, level: 0, n: 0, empty: true });
    for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
      const k = dayKey(d);
      const n = data.heat.get(k) ?? 0;
      out.push({ key: k, n, level: n === 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : n === 3 ? 3 : 4 });
    }
    return out;
  }, [data]);
  const totalActivity = cells.reduce((s, c) => s + c.n, 0);

  if (loading) return <div className="pf"><p className="pf-soft">Loading your profile...</p></div>;

  if (!data) {
    return (
      <div className="pf">
        <div className="pf-card" role="status">
          <h1 className="text-2xl">Sign in to see your profile</h1>
          <p className="pf-soft mt-1">Your profile is built from your verified college account.</p>
          <Link href="/login" className="pf-btn pf-btn-primary mt-4">Go to sign in</Link>
        </div>
      </div>
    );
  }

  const { identity: me, profile, stats } = data;
  const badges = [
    { name: "Verified student", hint: "Signed in with a college email", on: true },
    { name: "First doubt", hint: "Ask 1 question", on: stats.asked >= 1 },
    { name: "Helper", hint: "Answer 5 doubts", on: stats.answered >= 5 },
    { name: "Problem solver", hint: "Get an answer accepted", on: stats.accepted >= 1 },
    { name: "Hackathon hustler", hint: "Register for a hackathon", on: stats.registered >= 1 },
    { name: "Organised", hint: "Finish 5 tasks", on: stats.tasksDone >= 5 },
    { name: "Community builder", hint: "Share a group", on: stats.groups >= 1 },
    { name: "Well known", hint: "Complete your profile", on: percent === 100 },
  ];

  return (
    <div className="pf">
      {toast && <p role="status" className="pf-card mb-4 font-bold" style={{ color: "#15803d" }}>{toast}</p>}

      {/* Header */}
      <section className="pf-card pf-head" aria-label="Profile header">
        <div className="pf-cover" aria-hidden />
        <div className="pf-headbody">
          <div className="flex flex-wrap items-end gap-5">
            <div className="pf-avatar" aria-hidden>
              {me.name.charAt(0).toUpperCase()}
              <i><ShieldCheck className="h-4 w-4" /></i>
            </div>
            <div className="pb-1">
              <h1 className="pf-name">
                {me.name} <span className="pf-verified"><ShieldCheck className="h-3.5 w-3.5" /> Verified student</span>
              </h1>
              {profile.headline && <p className="mt-1 font-medium">{profile.headline}</p>}
              <p className="pf-meta">
                <span className="inline-flex items-center gap-1"><Building2 className="h-4 w-4" /> {me.college}</span>
                {me.branch && <span>{me.branch}</span>}
                {me.year > 0 && <span>Year {me.year} · Semester {currentSemester(me.year)}</span>}
              </p>
            </div>
          </div>
          <div className="pf-actions">
            <button type="button" className="pf-btn pf-btn-primary" disabled={data.readOnly} onClick={() => setEditing(true)}><Pencil className="h-4 w-4" /> Edit profile</button>
            <button type="button" className="pf-btn" onClick={signOut}><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </div>
        {data.readOnly && <p className="pf-soft px-6 pb-4">This is a demo account. Sign in with your real college email to edit and see your own activity.</p>}
      </section>

      {/* Stats */}
      <section className="pf-stats" aria-label="Your activity in numbers">
        <div className="pf-stat"><b>{stats.asked}</b><span>Doubts asked</span></div>
        <div className="pf-stat"><b>{stats.answered}</b><span>Answers given</span></div>
        <div className="pf-stat"><b>{stats.helpful}</b><span>Helpful votes received</span></div>
        <div className="pf-stat"><b>{stats.accepted}</b><span>Answers accepted</span></div>
        <div className="pf-stat"><b>{stats.registered}</b><span>Hackathons registered</span></div>
        <div className="pf-stat"><b>{stats.tasksDone}</b><span>Tasks completed</span></div>
      </section>

      <div className="pf-grid">
        {/* Left column */}
        <div className="pf-col">
          <section className="pf-card" aria-label="About">
            <h2>About</h2>
            {profile.bio ? <p className="leading-relaxed">{profile.bio}</p> : <p className="pf-soft">Add a short bio so classmates know what you are into.</p>}
          </section>

          <section className="pf-card" aria-label="Projects">
            <h2>Projects</h2>
            {profile.projects.length === 0 ? (
              <p className="pf-soft">No projects yet. Add up to 3 to show what you have built.</p>
            ) : profile.projects.map((p) => (
              <article key={p.title} className="pf-proj">
                <h3>{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1">{p.title} <ExternalLink className="h-3.5 w-3.5" /></a> : p.title}</h3>
                {p.desc && <p className="pf-soft mt-1">{p.desc}</p>}
                {p.tech.length > 0 && <div className="pf-chips mt-2">{p.tech.map((t) => <span key={t} className="pf-chip">{t}</span>)}</div>}
              </article>
            ))}
          </section>

          <section className="pf-card" aria-label="Activity">
            <h2>Activity <span className="pf-soft" style={{ fontWeight: 500 }}>{totalActivity} in the last {WEEKS} weeks</span></h2>
            <div className="pf-heat" role="img" aria-label={`${totalActivity} activities in the last ${WEEKS} weeks`}>
              {cells.map((c) => (
                <i key={c.key} data-l={c.level} data-empty={c.empty || undefined} title={c.empty ? undefined : `${c.n} on ${c.key}`} />
              ))}
            </div>
            <p className="pf-soft mt-2">Counts doubts, answers, groups shared and hackathon registrations.</p>
          </section>
        </div>

        {/* Right column */}
        <div className="pf-col">
          {percent < 100 && !data.readOnly && (
            <section className="pf-card" aria-label="Profile completeness">
              <h2>Profile strength <span style={{ color: "#3b2fe0" }}>{percent}%</span></h2>
              <div className="pf-bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${percent}%` }} /></div>
              <ul className="pf-todo">
                {done.map((d) => <li key={d.label} data-done={d.ok}>{d.ok ? "✓" : "○"} {d.label}</li>)}
              </ul>
              <button type="button" className="pf-btn mt-3" onClick={() => setEditing(true)}>Complete profile</button>
            </section>
          )}

          <section className="pf-card" aria-label="Skills">
            <h2>Skills</h2>
            {profile.skills.length ? <div className="pf-chips">{profile.skills.map((s) => <span key={s} className="pf-chip">{s}</span>)}</div> : <p className="pf-soft">No skills added yet.</p>}
          </section>

          <section className="pf-card" aria-label="Interests">
            <h2>Interests</h2>
            {profile.interests.length ? <div className="pf-chips">{profile.interests.map((s) => <span key={s} className="pf-chip alt">{s}</span>)}</div> : <p className="pf-soft">No interests added yet.</p>}
          </section>

          <section className="pf-card" aria-label="Links">
            <h2>Links</h2>
            {profile.links.length ? (
              <div className="pf-links">
                {profile.links.map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="pf-link">
                    {l.label === "GitHub" ? <Github className="h-4 w-4" /> : l.label === "LinkedIn" ? <Linkedin className="h-4 w-4" /> : l.label === "Portfolio" ? <Globe className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                    {l.label}
                  </a>
                ))}
              </div>
            ) : <p className="pf-soft">Add your GitHub, LinkedIn or portfolio.</p>}
          </section>

          <section className="pf-card" aria-label="Achievements">
            <h2>Achievements <span className="pf-soft" style={{ fontWeight: 500 }}>{badges.filter((b) => b.on).length}/{badges.length}</span></h2>
            <div className="pf-badges">
              {badges.map((b) => (
                <div key={b.name} className="pf-badge" data-on={b.on}><b>{b.name}</b>{b.hint}</div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <p className="pf-soft mt-4">Your profile is private to you. Something wrong in your name, branch or year? Write to support@nestora.dev.</p>

      {editing && <EditProfileDialog initial={profile} onClose={() => setEditing(false)} onSave={save} />}
    </div>
  );
}

function completeness(p: ProfileData) {
  return [
    { label: "Add a headline", ok: p.headline.length > 0 },
    { label: "Write a bio (30+ characters)", ok: p.bio.length >= 30 },
    { label: "Add at least 3 skills", ok: p.skills.length >= 3 },
    { label: "Add 2 interests", ok: p.interests.length >= 2 },
    { label: "Add a link (GitHub, LinkedIn)", ok: p.links.length >= 1 },
    { label: "Add a project", ok: p.projects.length >= 1 },
  ];
}