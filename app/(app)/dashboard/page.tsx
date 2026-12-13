"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Eye, Download, FolderOpen } from "lucide-react";
import { Deadline } from "@/types/database.types";
import { DEMO_USERS } from "@/lib/constants/demo-users";
import { INITIAL_COMMUNITIES } from "@/lib/mock-data";
import { MATERIALS, driveLinks } from "@/lib/content/study-materials";
import { browserClient, categoryOf, Question } from "@/lib/helpdesk/client";
import { useHackathons } from "@/hooks/use-hackathons";
import { useRegistrations } from "@/hooks/use-registrations";
import { useSound } from "@/hooks/use-sound";
import "@/components/dashboard/blackboard.css";

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const DEADLINES_KEY = "nestora_custom_deadlines";
// NOTE: use the same key your Communities page saves joined circles under.
const JOINED_KEY = "nestora_joined_communities";

type Profile = { id?: string; name: string; branch: string; year: number; domain: string } | null;

async function loadProfile(): Promise<Profile> {
  try {
    const { data } = await browserClient().auth.getUser();
    const u = data.user;
    if (u) {
      const m = u.user_metadata ?? {};
      return {
        id: u.id,
        name: m.full_name || u.email?.split("@")[0] || "Student",
        branch: m.branch ?? "",
        year: Number(m.year_of_study) || 0,
        domain: u.email?.split("@")[1] ?? "",
      };
    }
  } catch {
    /* not configured or not signed in */
  }
  const email = localStorage.getItem("nestora_active_email"); // demo accounts
  if (email) {
    const demo = (DEMO_USERS as any[]).find((d) => d.email === email || d.profile?.email === email);
    const p = demo?.profile;
    return {
      name: p?.full_name ?? email.split("@")[0],
      branch: p?.branch ?? "",
      year: Number(p?.year_of_study) || 0,
      domain: email.split("@")[1] ?? "",
    };
  }
  return null;
}

// Odd semester runs July to December, even semester January to June.
function currentSemester(year: number) {
  const odd = new Date().getMonth() >= 6;
  return Math.min(8, Math.max(1, year * 2 - (odd ? 1 : 0)));
}

function branchToCourse(branch: string) {
  const b = branch.toLowerCase();
  if (b.includes("computer")) return "B.Tech CSE";
  if (b.includes("information")) return "B.Tech IT";
  if (b.includes("electronic")) return "B.Tech ECE";
  if (b.includes("mechanical")) return "B.Tech ME";
  if (b.includes("civil")) return "B.Tech CE";
  return null;
}

function dayDiff(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const a = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const b = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((a - b) / 86_400_000);
}

function countdown(iso: string): { text: string; tone: "hot" | "late" | "calm" } {
  const n = dayDiff(iso);
  if (n < 0) return { text: `Overdue ${-n}d`, tone: "late" };
  if (n === 0) return { text: "Due today", tone: "hot" };
  if (n === 1) return { text: "Due tomorrow", tone: "hot" };
  return { text: `Due in ${n} days`, tone: n <= 3 ? "hot" : "calm" };
}

const short = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

function readDeadlines(): Deadline[] {
  try {
    return JSON.parse(localStorage.getItem(DEADLINES_KEY) || "[]");
  } catch {
    return [];
  }
}

/** A piece of text that is written onto the board by chalk. `d` is the delay in seconds. */
function Chalk({
  as: Tag = "span", d = 0, className = "", children,
}: { as?: React.ElementType; d?: number; className?: string; children: React.ReactNode }) {
  return (
    <Tag className={`cw ${className}`} style={{ ["--d" as string]: `${d}s` }}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
  const { playSuccess, playPop } = useSound();
  const { hackathons, isLoading: hackLoading } = useHackathons();
  const { regs } = useRegistrations();

  const [profile, setProfile] = useState<Profile>(null);
  const [greeting, setGreeting] = useState("Hello");
  const [today, setToday] = useState("");
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [justDone, setJustDone] = useState<Set<string>>(new Set());
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [joined, setJoined] = useState<string[]>([]);

  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Assignment");
  const [formErr, setFormErr] = useState("");

  const [round, setRound] = useState(0); // changing this re-mounts the board so the chalk writes again
  const [wiping, setWiping] = useState(false);

  const loadQuestions = useCallback(async () => {
    try {
      const { data, error } = await browserClient()
        .from("helpdesk_questions_public")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(30);
      if (error) throw error;
      setQuestions((data ?? []) as Question[]);
    } catch {
      setQuestions([]);
    }
  }, []);

  const refresh = useCallback(() => {
    loadProfile().then(setProfile);
    setDeadlines(readDeadlines());
    loadQuestions();
    try {
      setJoined(JSON.parse(localStorage.getItem(JOINED_KEY) || "[]"));
    } catch {
      setJoined([]);
    }
  }, [loadQuestions]);

  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening");
    setToday(new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
    refresh();
  }, [refresh]);

  /* ---- Duster: wipe the board, refresh data, write everything again ---- */
  const wipe = () => {
    if (wiping) return;
    playPop();
    refresh();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setRound((r) => r + 1);
    setWiping(true);
    setTimeout(() => {
      setRound((r) => r + 1);
      setWiping(false);
    }, 1900);
  };

  /* ---- Deadlines ---- */
  const saveDeadlines = (next: Deadline[]) => {
    setDeadlines(next);
    localStorage.setItem(DEADLINES_KEY, JSON.stringify(next));
  };

  const toggleDone = (id: string) => {
    const target = deadlines.find((d) => d.id === id);
    if (!target) return;
    const done = !target.is_completed;
    saveDeadlines(deadlines.map((d) => (d.id === id ? { ...d, is_completed: done } : d)));
    if (done) {
      playSuccess();
      setJustDone((s) => new Set(s).add(id));
      setTimeout(() => setJustDone((s) => { const n = new Set(s); n.delete(id); return n; }), 1400);
    } else playPop();
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3 || !date) return setFormErr("Write a short title and pick a date.");
    const entry = {
      id: `dead-${Date.now()}`,
      user_id: profile?.id ?? "local",
      title: title.trim(),
      due_date: new Date(`${date}T23:59:00`).toISOString(),
      priority: "Medium",
      category,
      is_completed: false,
      created_at: new Date().toISOString(),
    } as unknown as Deadline;
    saveDeadlines([entry, ...readDeadlines()]);
    playSuccess();
    setTitle(""); setDate(""); setFormErr(""); setAdding(false);
  };

  const upcoming = useMemo(
    () =>
      deadlines
        .filter((d) => !d.is_completed || justDone.has(d.id))
        .sort((a, b) => +new Date(a.due_date) - +new Date(b.due_date))
        .slice(0, 5),
    [deadlines, justDone]
  );
  const pendingCount = deadlines.filter((d) => !d.is_completed).length;

  /* ---- Hackathons: registered ones first, then the soonest deadlines ---- */
  const hackList = useMemo(
    () =>
      hackathons
        .filter((h) => new Date(h.deadline).getTime() >= Date.now())
        .sort((a, b) => Number(!!regs[b.id]) - Number(!!regs[a.id]) || +new Date(a.deadline) - +new Date(b.deadline))
        .slice(0, 3),
    [hackathons, regs]
  );
  const registeredCount = Object.values(regs).filter((r) => r.status === "registered").length;

  /* ---- Study material for the student's course and current semester ---- */
  const course = profile ? branchToCourse(profile.branch) : null;
  const sem = profile?.year ? currentSemester(profile.year) : null;
  const { resources, resHeading } = useMemo(() => {
    const mine = course ? MATERIALS.filter((m) => m.course === course) : MATERIALS;
    const exact = sem ? mine.filter((m) => m.semester === sem) : [];
    const pool = exact.length ? exact : mine.length ? mine : MATERIALS;
    return {
      resources: [...pool].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 4),
      resHeading: exact.length ? `Semester ${sem} material` : course ? `Latest for ${course}` : "Latest study material",
    };
  }, [course, sem]);
  const newNotes = MATERIALS.filter((m) => Date.now() - new Date(m.added).getTime() < 14 * 86_400_000).length;

  /* ---- Doubts: unanswered ones first so they get help ---- */
  const doubts = useMemo(() => {
    if (!questions) return [];
    const open = questions.filter((q) => q.answer_count === 0);
    const solved = questions.filter((q) => q.answer_count > 0);
    return [...open.slice(0, 2), ...solved.slice(0, 3 - Math.min(2, open.length))].slice(0, 3);
  }, [questions]);

  /* ---- Circles: joined first ---- */
  const circles = useMemo(
    () => [...INITIAL_COMMUNITIES].sort((a, b) => Number(joined.includes(b.id)) - Number(joined.includes(a.id))).slice(0, 4),
    [joined]
  );

  /* Chalk writing delays: each new line starts a little after the previous one */
  let t = 0.2;
  const next = (s = 0.22) => (t += s);

  return (
    <div className="bb-wrap">
      <div className="bb-frame">
        <section className="bb" aria-label="Your NESTORA dashboard">
          <span aria-hidden className="bb-doodle" style={{ right: "3%", top: 10, fontSize: "2.6rem", transform: "rotate(5deg)" }}>E = mc²</span>
          <span aria-hidden className="bb-doodle" style={{ left: "46%", top: "34%", fontSize: "2rem", transform: "rotate(-4deg)" }}>F = ma</span>
          <span aria-hidden className="bb-doodle" style={{ right: "6%", bottom: 80, fontSize: "1.8rem", transform: "rotate(-3deg)" }}>a² + b² = c²</span>
          <div className="bb-haze" data-wiping={wiping} />

          <div key={round} className="bb-content" data-wiping={wiping}>
            {/* Header */}
            <header className="bb-head">
              <div>
                <Chalk as="h1" className="bb-h1" d={next(0)}>
                  {greeting}, <span className="bb-wavy">{profile?.name ?? "friend"}</span>
                </Chalk>
                <div>
                  <Chalk className="bb-sub" d={next(0.5)}>
                    {profile
                      ? [profile.branch, profile.year ? `Year ${profile.year}` : "", sem ? `Semester ${sem}` : "", profile.domain ? `Verified: ${profile.domain}` : ""]
                        .filter(Boolean).join(" · ")
                      : "Sign in with your college email to see your own board."}
                  </Chalk>
                </div>
              </div>
              <Chalk className="bb-date" d={next(0.2)}>{today}</Chalk>
            </header>
            <Chalk className="bb-hint" d={next(0.3)}>Tip: tap the duster at the bottom to wipe the board and rewrite it fresh.</Chalk>

            {/* Tally */}
            <div className="bb-stats">
              <Chalk className="bb-stat" d={next(0.3)}><b style={{ color: "var(--yellow)" }}>{pendingCount}</b>tasks pending</Chalk>
              <Chalk className="bb-stat" d={next(0.2)}><b style={{ color: "var(--green)" }}>{registeredCount}</b>hackathons registered</Chalk>
              <Chalk className="bb-stat" d={next(0.2)}><b style={{ color: "var(--blue)" }}>{newNotes}</b>new notes this fortnight</Chalk>
            </div>

            <div className="bb-grid">
              {/* ---------------- Homework: deadlines ---------------- */}
              <section className="bb-sec bb-7" aria-label="Upcoming deadlines">
                <Chalk as="h2" className="bb-h2" d={next(0.4)}><span style={{ color: "var(--yellow)" }}>Homework &amp; deadlines</span></Chalk>
                <ul className="bb-list">
                  {upcoming.length === 0 && (
                    <li><Chalk className="bb-small" d={next()}>Nothing pending. Add a task or register for a hackathon.</Chalk></li>
                  )}
                  {upcoming.map((d) => {
                    const c = countdown(d.due_date);
                    return (
                      <li key={d.id} className="bb-row cw cw-block" style={{ ["--d" as string]: `${next()}s` }}>
                        <button type="button" role="checkbox" aria-checked={!!d.is_completed} aria-label={`Mark "${d.title}" as done`}
                          className="bb-check" onClick={() => toggleDone(d.id)}>
                          {d.is_completed ? "✓" : ""}
                        </button>
                        <div className="bb-main">
                          <span className={`bb-trunc ${d.is_completed ? "bb-done" : ""}`} title={d.title}>{d.title}</span>
                          <span className="bb-small">{d.category} · {short(d.due_date)}</span>
                        </div>
                        <span className={`bb-pill ${d.is_completed ? "done" : c.tone}`}>{d.is_completed ? "Done" : c.text}</span>
                      </li>
                    );
                  })}
                </ul>

                {adding ? (
                  <form onSubmit={addTask} className="bb-form">
                    <input className="bb-input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80}
                      placeholder="e.g. DBMS lab file" aria-label="Task title" style={{ flex: "1 1 160px" }} />
                    <input className="bb-input" type="date" value={date} onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().slice(0, 10)} aria-label="Due date" />
                    <select className="bb-input" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
                      <option>Assignment</option><option>Exam</option><option>Lab</option><option>Other</option>
                    </select>
                    <button type="submit" className="bb-btn">Write it up</button>
                    <button type="button" className="bb-btn soft" onClick={() => { setAdding(false); setFormErr(""); }}>Cancel</button>
                    {formErr && <p role="alert" className="bb-err" style={{ flexBasis: "100%" }}>{formErr}</p>}
                  </form>
                ) : (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className="bb-btn soft" onClick={() => setAdding(true)}><Plus className="h-4 w-4" /> Add a sessional or lab task</button>
                    <Link href="/deadlines" className="bb-btn soft">See all deadlines</Link>
                  </div>
                )}
              </section>

              {/* ---------------- Hackathons ---------------- */}
              <section className="bb-sec bb-5" aria-label="Hackathons">
                <Chalk as="h2" className="bb-h2" d={next(0.3)}><span style={{ color: "var(--pink)" }}>Hackathons closing soon</span></Chalk>
                <ul className="bb-list">
                  {hackLoading && <li><Chalk className="bb-small" d={next()}>Checking the notice board...</Chalk></li>}
                  {!hackLoading && hackList.length === 0 && <li><Chalk className="bb-small" d={next()}>No open hackathons right now.</Chalk></li>}
                  {hackList.map((h) => {
                    const r = regs[h.id];
                    const left = dayDiff(h.deadline);
                    return (
                      <li key={h.id} className="bb-row cw cw-block" style={{ ["--d" as string]: `${next()}s` }}>
                        <div className="bb-main">
                          <Link href={`/hackathons/${h.id}`} className="bb-trunc" title={h.title}>{h.title}</Link>
                          <span className="bb-small">{h.prize_pool} · closes {short(h.deadline)} ({left <= 0 ? "today" : `${left}d`})</span>
                        </div>
                        {r?.status === "registered" ? <span className="bb-pill done">✓ Registered</span>
                          : r ? <Link href="/hackathons" className="bb-pill hot">In progress</Link>
                            : <Link href="/hackathons" className="bb-btn">Register</Link>}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-3"><Link href="/hackathons" className="bb-btn soft">Open the hackathon board</Link></div>
              </section>

              {/* ---------------- Study material ---------------- */}
              <section className="bb-sec bb-7" aria-label="Study material">
                <Chalk as="h2" className="bb-h2" d={next(0.3)}><span style={{ color: "var(--blue)" }}>{resHeading}</span></Chalk>
                <ul className="bb-list">
                  {resources.map((m) => {
                    const l = driveLinks(m.drive);
                    const badge = m.type === "pyq" ? "PYQ" : l?.isFolder ? "Folder" : "Drive";
                    return (
                      <li key={m.id} className="bb-row cw cw-block" style={{ ["--d" as string]: `${next()}s` }}>
                        <div className="bb-main">
                          <span className="bb-trunc" title={m.title}>
                            <span className="bb-pill calm" style={{ marginRight: 8, fontSize: "0.72rem" }}>{badge}</span>{m.title}
                          </span>
                          <span className="bb-small">{m.subject} · Sem {m.semester}{m.year ? ` · ${m.year}` : ""}</span>
                        </div>
                        {l ? (
                          <div className="bb-actions">
                            <a href={l.view} target="_blank" rel="noopener noreferrer" className="bb-btn">
                              {l.isFolder ? <FolderOpen className="h-4 w-4" /> : <Eye className="h-4 w-4" />}{l.isFolder ? "Open" : "View"}
                            </a>
                            {l.download && (
                              <a href={l.download} target="_blank" rel="noopener noreferrer" className="bb-btn" aria-label={`Download ${m.title}`}>
                                <Download className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        ) : <span className="bb-small">Link soon</span>}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-3"><Link href="/resources" className="bb-btn soft">Open the full library</Link></div>
              </section>

              {/* ---------------- Doubts ---------------- */}
              <section className="bb-sec bb-5" aria-label="Doubt wall">
                <Chalk as="h2" className="bb-h2" d={next(0.3)}><span style={{ color: "var(--green)" }}>Doubts on the wall</span></Chalk>
                <ul className="bb-list">
                  {questions === null && <li><Chalk className="bb-small" d={next()}>Reading the wall...</Chalk></li>}
                  {questions !== null && doubts.length === 0 && (
                    <li><Chalk className="bb-small" d={next()}>No doubts to show. Sign in, or be the first to pin one.</Chalk></li>
                  )}
                  {doubts.map((q) => (
                    <li key={q.id} className="bb-row cw cw-block" style={{ ["--d" as string]: `${next()}s` }}>
                      <div className="bb-main">
                        <span className={`bb-small t-${q.category}`}>{categoryOf(q.category).label}</span>
                        <Link href={`/helpdesk/${q.id}`} className="bb-clamp" title={q.title}>{q.title}</Link>
                      </div>
                      {q.answer_count === 0 ? <span className="bb-pill late">Needs answer</span>
                        : q.accepted_answer_id ? <span className="bb-pill done">Solved</span>
                          : <span className="bb-pill calm">{q.answer_count} answers</span>}
                    </li>
                  ))}
                </ul>
                <div className="mt-3"><Link href="/helpdesk" className="bb-btn soft">Go to the Doubt Wall</Link></div>
              </section>

              {/* ---------------- Circles ---------------- */}
              <section className="bb-sec" aria-label="Discussion circles">
                <Chalk as="h2" className="bb-h2" d={next(0.3)}><span style={{ color: "var(--yellow)" }}>Your discussion circles</span></Chalk>
                <ul className="bb-list" style={{ display: "grid", gap: "4px 28px", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
                  {circles.map((c) => {
                    const isIn = joined.includes(c.id);
                    return (
                      <li key={c.id} className="bb-row cw cw-block" style={{ ["--d" as string]: `${next(0.15)}s` }}>
                        <div className="bb-main">
                          <span className="bb-trunc" title={c.name}>{c.name}</span>
                          <span className="bb-small">{c.members_count} students</span>
                        </div>
                        <Link href={`/communities/${c.slug}`} className={`bb-btn ${isIn ? "" : "soft"}`}>{isIn ? "Open circle" : "Join"}</Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>
          </div>
        </section>
      </div>

      {/* Chalk tray with chalk pieces and the duster */}
      <div className="bb-ledge" />
      <div className="bb-chalks" aria-hidden>
        <i style={{ background: "#f4f1e6" }} /><i style={{ background: "#ffe27a" }} /><i style={{ background: "#ffb3c7" }} />
      </div>
      <button type="button" className="bb-duster" data-wiping={wiping} onClick={wipe}
        aria-label="Wipe the board and rewrite it with fresh data" title="Wipe and rewrite">
        <svg viewBox="0 0 112 46" aria-hidden>
          <rect x="4" y="26" width="104" height="17" rx="4" fill="#b27a3e" />
          <rect x="2" y="4" width="108" height="26" rx="5" fill="#3a3f4a" />
          <path d="M10 12h92M10 18h92M10 24h92" stroke="#555b68" strokeWidth="1.6" />
          <ellipse cx="40" cy="14" rx="26" ry="5" fill="#fff" opacity=".28" />
          <ellipse cx="82" cy="20" rx="16" ry="4" fill="#fff" opacity=".18" />
        </svg>
      </button>
    </div>
  );
}