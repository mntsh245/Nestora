"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2, Pencil, CalendarPlus } from "lucide-react";
import { Deadline } from "@/types/database.types";
import { useSound } from "@/hooks/use-sound";
import "@/components/deadlines/planner.css";

/* Same storage the Dashboard and the Hackathon registration flow use. */
const KEY = "nestora_custom_deadlines";
const PRIORITIES = ["Urgent", "High", "Medium", "Low"] as const;
const CATEGORIES = ["Assignment", "Exam", "Lab", "Project", "Hackathon", "Other"];
type Filter = "all" | (typeof PRIORITIES)[number];

const read = (): Deadline[] => {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
};
const write = (list: Deadline[]) => localStorage.setItem(KEY, JSON.stringify(list));

const pad = (n: number) => String(n).padStart(2, "0");
const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const keyOf = (iso: string) => toKey(new Date(iso));
const prio = (d: Deadline) => String(d.priority || "Medium");
const short = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function dayDiff(iso: string) {
  const d = new Date(iso), n = new Date();
  return Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime()) / 86_400_000);
}
function countdown(iso: string): { text: string; tone: "late" | "hot" | "calm" } {
  const n = dayDiff(iso);
  if (n < 0) return { text: `Overdue by ${-n} day${n === -1 ? "" : "s"}`, tone: "late" };
  if (n === 0) return { text: "Due today", tone: "hot" };
  if (n === 1) return { text: "Due tomorrow", tone: "hot" };
  return { text: `Due in ${n} days`, tone: "calm" };
}
function gcalUrl(d: Deadline) {
  const s = new Date(d.due_date);
  const start = new Date(s.getFullYear(), s.getMonth(), s.getDate());
  const end = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1);
  const f = (x: Date) => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}`;
  const p = new URLSearchParams({ action: "TEMPLATE", text: d.title, dates: `${f(start)}/${f(end)}`, details: "Added from NESTORA" });
  return `https://calendar.google.com/calendar/render?${p}`;
}

type Form = { id?: string; title: string; date: string; category: string; priority: string };

export default function DeadlinesPage() {
  const { playSuccess, playPop } = useSound();
  const [items, setItems] = useState<Deadline[]>([]);
  const [month, setMonth] = useState<Date | null>(null); // set after mount so server and browser agree
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [showDone, setShowDone] = useState(false);
  const [form, setForm] = useState<Form | null>(null);
  const [formErr, setFormErr] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const reload = useCallback(() => setItems(read()), []);

  useEffect(() => {
    const n = new Date();
    setMonth(new Date(n.getFullYear(), n.getMonth(), 1));
    reload();
    window.addEventListener("focus", reload);
    window.addEventListener("storage", reload);
    return () => { window.removeEventListener("focus", reload); window.removeEventListener("storage", reload); };
  }, [reload]);

  useEffect(() => {
    if (!form) return;
    const f = (e: KeyboardEvent) => e.key === "Escape" && setForm(null);
    document.addEventListener("keydown", f);
    return () => document.removeEventListener("keydown", f);
  }, [form]);

  const commit = (list: Deadline[]) => { write(list); setItems(list); };

  const sorted = useMemo(() => [...items].sort((a, b) => +new Date(a.due_date) - +new Date(b.due_date)), [items]);
  const filtered = useMemo(() => sorted.filter((d) => filter === "all" || prio(d) === filter), [sorted, filter]);
  const pending = filtered.filter((d) => !d.is_completed);

  // Calendar markers: pending deadlines grouped by day
  const byDay = useMemo(() => {
    const m = new Map<string, Deadline[]>();
    pending.forEach((d) => { const k = keyOf(d.due_date); m.set(k, [...(m.get(k) ?? []), d]); });
    return m;
  }, [pending]);

  const stats = useMemo(() => {
    const open = items.filter((d) => !d.is_completed);
    const next = [...open].sort((a, b) => +new Date(a.due_date) - +new Date(b.due_date)).find((d) => dayDiff(d.due_date) >= 0);
    return { open: open.length, overdue: open.filter((d) => dayDiff(d.due_date) < 0).length, next };
  }, [items]);

  const groups = useMemo(() => {
    if (selected) return [{ title: new Date(`${selected}T00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }), tone: "", list: filtered.filter((d) => keyOf(d.due_date) === selected) }];
    const open = pending;
    const g = [
      { title: "Overdue", tone: "late", list: open.filter((d) => dayDiff(d.due_date) < 0) },
      { title: "Today", tone: "", list: open.filter((d) => dayDiff(d.due_date) === 0) },
      { title: "This week", tone: "", list: open.filter((d) => dayDiff(d.due_date) > 0 && dayDiff(d.due_date) <= 7) },
      { title: "Later", tone: "", list: open.filter((d) => dayDiff(d.due_date) > 7) },
    ];
    if (showDone) g.push({ title: "Done", tone: "", list: filtered.filter((d) => d.is_completed).reverse() });
    return g.filter((x) => x.list.length > 0);
  }, [selected, filtered, pending, showDone]);

  const toggle = (id: string) => {
    const list = items.map((d) => (d.id === id ? { ...d, is_completed: !d.is_completed } : d));
    list.find((d) => d.id === id)?.is_completed ? playSuccess() : playPop();
    commit(list);
  };
  const remove = (id: string) => { commit(items.filter((d) => d.id !== id)); setConfirmId(null); playPop(); };

  const openAdd = () =>
    setForm({ title: "", date: selected ?? toKey(new Date()), category: "Assignment", priority: "Medium" });
  const openEdit = (d: Deadline) =>
    setForm({ id: d.id, title: d.title, date: keyOf(d.due_date), category: String(d.category), priority: prio(d) });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    if (form.title.trim().length < 3 || !form.date) return setFormErr("Write a short title and pick a date.");
    const due = new Date(`${form.date}T23:59:00`).toISOString();
    if (form.id) {
      commit(items.map((d) => (d.id === form.id ? ({ ...d, title: form.title.trim(), due_date: due, category: form.category, priority: form.priority } as unknown as Deadline) : d)));
    } else {
      const entry = { id: `dead-${Date.now()}`, user_id: "local", title: form.title.trim(), due_date: due, priority: form.priority, category: form.category, is_completed: false, created_at: new Date().toISOString() } as unknown as Deadline;
      commit([entry, ...items]);
    }
    playSuccess();
    setForm(null);
    setFormErr("");
  };

  if (!month) return <div className="pl"><p className="pl-soft">Loading your planner...</p></div>;

  const y = month.getFullYear(), m = month.getMonth();
  const lead = new Date(y, m, 1).getDay();
  const dim = new Date(y, m + 1, 0).getDate();
  const todayKey = toKey(new Date());
  const monthLabel = month.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  return (
    <div className="pl">
      <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="pl-hand text-lg">Plan it, circle it, finish it.</p>
          <h1 className="text-3xl sm:text-4xl">Deadlines</h1>
          <p className="pl-soft mt-1">
            {stats.open} pending
            {stats.overdue > 0 && <> · <b style={{ color: "#b4141f" }}>{stats.overdue} overdue</b></>}
            {stats.next && <> · next: {stats.next.title} ({countdown(stats.next.due_date).text.toLowerCase()})</>}
          </p>
        </div>
        <button type="button" className="pl-btn pl-btn-primary" onClick={openAdd}><Plus className="h-4 w-4" /> Add deadline</button>
      </header>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {(["all", ...PRIORITIES] as Filter[]).map((p) => (
          <button key={p} type="button" className="pl-chip" aria-pressed={filter === p} onClick={() => setFilter(p)}>{p === "all" ? "All priorities" : p}</button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} /> Show completed
        </label>
      </div>

      <div className="pl-layout">
        {/* ---------------- Wall calendar ---------------- */}
        <section aria-label="Calendar" className="pl-cal">
          <div className="pl-rings" aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>
          <div className="pl-head">
            <button type="button" className="pl-nav" aria-label="Previous month" onClick={() => setMonth(new Date(y, m - 1, 1))}><ChevronLeft className="h-5 w-5" /></button>
            <h2>{monthLabel}</h2>
            <button type="button" className="pl-nav" aria-label="Next month" onClick={() => setMonth(new Date(y, m + 1, 1))}><ChevronRight className="h-5 w-5" /></button>
          </div>

          <div className="pl-grid">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} className="pl-wd">{d}</div>)}
            {Array.from({ length: lead }, (_, i) => <div key={`b${i}`} />)}
            {Array.from({ length: dim }, (_, i) => {
              const day = i + 1;
              const key = `${y}-${pad(m + 1)}-${pad(day)}`;
              const list = byDay.get(key) ?? [];
              return (
                <button key={key} type="button" className="pl-day" data-today={key === todayKey} data-has={list.length > 0}
                  aria-pressed={selected === key}
                  aria-label={`${day} ${monthLabel}${list.length ? `, ${list.length} deadline${list.length > 1 ? "s" : ""}` : ""}`}
                  onClick={() => setSelected(selected === key ? null : key)}>
                  <span className="pl-num">{day}</span>
                  <span className="pl-dots">{list.slice(0, 3).map((d) => <i key={d.id} className={`dot-${prio(d).toLowerCase()}`} />)}</span>
                </button>
              );
            })}
          </div>

          <div className="pl-legend">
            {PRIORITIES.map((p) => <span key={p}><i className={`dot-${p.toLowerCase()}`} />{p}</span>)}
            <button type="button" className="font-bold underline" onClick={() => { const n = new Date(); setMonth(new Date(n.getFullYear(), n.getMonth(), 1)); setSelected(null); }}>Jump to today</button>
          </div>
        </section>

        {/* ---------------- Legal pad ---------------- */}
        <section aria-label="Deadline list" className="pl-pad">
          <div className="pl-pad-top" />
          <h2>{selected ? "That day" : "To do"}</h2>
          {selected && <button type="button" className="pl-soft underline" onClick={() => setSelected(null)}>Show everything</button>}

          {groups.length === 0 ? (
            <p className="pl-empty">{selected ? "Nothing due on this day." : "Nothing pending. Tap Add deadline, or register for a hackathon and it appears here."}</p>
          ) : (
            groups.map((g) => (
              <div key={g.title} className="pl-group">
                <h3 className={g.tone}>{g.title}</h3>
                <ul className="pl-list">
                  {g.list.map((d) => {
                    const c = countdown(d.due_date);
                    const p = prio(d);
                    return (
                      <li key={d.id} className="pl-row" data-done={!!d.is_completed}>
                        <button type="button" role="checkbox" aria-checked={!!d.is_completed} aria-label={`Mark "${d.title}" as done`} className="pl-check" onClick={() => toggle(d.id)}>
                          {d.is_completed ? "✓" : ""}
                        </button>
                        <div>
                          <p className="pl-title">{d.title}</p>
                          <p className="pl-meta">{String(d.category)} · {short(d.due_date)}{(d as unknown as { source_hackathon_id?: string }).source_hackathon_id ? " · from Hackathons" : ""}</p>
                          <div className="pl-tags">
                            <span className={`pl-tag p-${p.toLowerCase()}`}>{p}</span>
                            {!d.is_completed && <span className={`pl-pill ${c.tone}`}>{c.text}</span>}
                          </div>
                        </div>
                        <div className="pl-acts">
                          {confirmId === d.id ? (
                            <span className="pl-sure">Delete? <button type="button" onClick={() => remove(d.id)}>Yes</button><button type="button" onClick={() => setConfirmId(null)}>No</button></span>
                          ) : (
                            <>
                              <a className="pl-icon" href={gcalUrl(d)} target="_blank" rel="noopener noreferrer" aria-label={`Add "${d.title}" to Google Calendar`} title="Add to Google Calendar"><CalendarPlus className="h-4 w-4" /></a>
                              <button type="button" className="pl-icon" aria-label={`Edit "${d.title}"`} onClick={() => openEdit(d)}><Pencil className="h-4 w-4" /></button>
                              <button type="button" className="pl-icon" aria-label={`Delete "${d.title}"`} onClick={() => setConfirmId(d.id)}><Trash2 className="h-4 w-4" /></button>
                            </>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </section>
      </div>

      {/* ---------------- Add / edit dialog ---------------- */}
      {form && (
        <div className="pl-overlay" onClick={() => setForm(null)}>
          <form className="pl-dialog" role="dialog" aria-modal="true" aria-labelledby="dl-title" onClick={(e) => e.stopPropagation()} onSubmit={save}>
            <h2 id="dl-title">{form.id ? "Edit deadline" : "Add a deadline"}</h2>

            <label className="pl-label" htmlFor="dl-t">What is due?</label>
            <input id="dl-t" className="pl-field" autoFocus maxLength={100} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. DBMS lab file submission" />

            <label className="pl-label" htmlFor="dl-d">Date</label>
            <input id="dl-d" type="date" className="pl-field" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="pl-label" htmlFor="dl-c">Category</label>
                <select id="dl-c" className="pl-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="pl-label" htmlFor="dl-p">Priority</label>
                <select id="dl-p" className="pl-field" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                  {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
            </div>

            {formErr && <p role="alert" className="pl-error">{formErr}</p>}
            <div className="mt-5 flex gap-2">
              <button type="submit" className="pl-btn pl-btn-primary">{form.id ? "Save changes" : "Add to planner"}</button>
              <button type="button" className="pl-btn" onClick={() => { setForm(null); setFormErr(""); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}