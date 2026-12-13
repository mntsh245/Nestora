"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Plus, Copy, Flag, Trash2 } from "lucide-react";
import { INITIAL_COMMUNITIES } from "@/lib/mock-data";
import { browserClient, isSenior, timeAgo } from "@/lib/helpdesk/client";
import { CommunityGroup, GROUP_CATEGORIES, PLATFORMS, Platform, categoryLabel } from "@/lib/community/links";
import { ReportGroupDialog, ShareGroupDialog } from "@/components/communities/group-dialogs";
import "@/components/communities/board.css";

export default function CommunitiesPage() {
  const [groups, setGroups] = useState<CommunityGroup[]>([]);
  const [me, setMe] = useState<{ id: string; domain: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [scope, setScope] = useState<"mine" | "all">("mine");
  const [platform, setPlatform] = useState<"all" | Platform>("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [reportId, setReportId] = useState<string | null>(null);
  const [removeId, setRemoveId] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    try {
      const sb = browserClient();
      const { data: auth } = await sb.auth.getUser();
      setMe(auth.user ? { id: auth.user.id, domain: (auth.user.email ?? "").split("@")[1]?.toLowerCase() ?? "" } : null);
      const { data, error: err } = await sb
        .from("community_groups")
        .select("*")
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(200);
      if (err) throw err;
      setGroups((data ?? []) as CommunityGroup[]);
      setError("");
    } catch {
      setError("Could not load the groups. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const say = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter((g) => scope === "all" || !me || g.college_domain === me.domain)
      .filter((g) => platform === "all" || g.platform === platform)
      .filter((g) => category === "all" || g.category === category)
      .filter((g) => !q || g.name.toLowerCase().includes(q) || g.description.toLowerCase().includes(q));
  }, [groups, scope, platform, category, query, me]);

  const copy = async (url: string) => {
    try { await navigator.clipboard.writeText(url); say("Link copied."); } catch { say("Could not copy. Long-press the strip to copy the link."); }
  };

  const remove = async (id: string) => {
    await browserClient().rpc("remove_my_group", { p_id: id });
    setRemoveId(null);
    say("Your group was removed.");
    load();
  };

  return (
    <div className="nb">
      <header className="nb-plate flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="nb-hand text-lg">Find your people. Tear off the strip to join.</p>
          <h1 className="text-3xl sm:text-4xl">Communities &amp; groups</h1>
          <p className="nb-soft mt-1 max-w-xl">
            WhatsApp, Telegram and Discord groups shared by students of your college. Tap the strip at the bottom of a flyer and the app opens.
          </p>
        </div>
        <button type="button" className="nb-btn nb-btn-primary" disabled={!me} onClick={() => setShareOpen(true)}>
          <Plus className="h-4 w-4" /> Share a group
        </button>
      </header>

      {!loading && !me && (
        <p className="nb-panel mt-4 text-sm" role="status">
          Sign in with your college email to see and share groups. <Link href="/login" className="nb-link">Go to sign in</Link>
        </p>
      )}

      <p className="nb-panel mt-4 text-sm">
        <b>Before you join:</b> in WhatsApp and Telegram groups, other members can see your phone number or username. Join only groups you trust,
        never send OTPs, money or personal photos, and press Report if something feels wrong. NESTORA does not run or monitor these groups.
      </p>

      <div className="mt-4 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
          <input type="search" className="nb-input" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search groups (CSE 2023, DSA, hostel, placements...)" aria-label="Search groups" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="nb-chip" aria-pressed={scope === "mine"} onClick={() => setScope("mine")}>My college</button>
          <button type="button" className="nb-chip" aria-pressed={scope === "all"} onClick={() => setScope("all")}>All colleges</button>
          <span aria-hidden className="mx-1 w-px bg-[#14183a]/40" />
          <button type="button" className="nb-chip" aria-pressed={platform === "all"} onClick={() => setPlatform("all")}>Any app</button>
          {(Object.keys(PLATFORMS) as Platform[]).map((p) => (
            <button key={p} type="button" className="nb-chip" aria-pressed={platform === p} onClick={() => setPlatform(p)}>{PLATFORMS[p].label}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="nb-chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>All types</button>
          {GROUP_CATEGORIES.map((c) => (
            <button key={c.key} type="button" className="nb-chip" aria-pressed={category === c.key} onClick={() => setCategory(c.key)}>{c.label}</button>
          ))}
        </div>
      </div>

      {toast && <p role="status" className="nb-ok mt-3">{toast}</p>}

      {loading ? (
        <p className="nb-panel mt-6 text-center text-sm">Loading the wall...</p>
      ) : error ? (
        <p role="alert" className="nb-error mt-6">{error}</p>
      ) : shown.length === 0 ? (
        <div className="nb-panel mt-6 text-center">
          <b>No groups here yet.</b>
          <p className="nb-soft">Be the first to share one, or try another filter.</p>
        </div>
      ) : (
        <div className="nb-grid">
          {shown.map((g) => {
            const P = PLATFORMS[g.platform];
            const mine = me?.id === g.author_id;
            return (
              <article key={g.id} className="nb-flyer">
                <span className="nb-tape" aria-hidden />
                <div className="nb-band" style={{ background: P.color }}>
                  <span>{P.label} · {categoryLabel(g.category)}</span>
                  {g.is_featured && <span className="nb-official">Official</span>}
                </div>
                <div className="nb-body">
                  <h2 className="nb-name">{g.name}</h2>
                  <p className="nb-desc">{g.description}</p>
                  <p className="nb-soft">
                    Shared by {g.author_name}{isSenior(g.author_year) && " (Senior)"} · {timeAgo(g.created_at)}
                    {me && g.college_domain !== me.domain && ` · ${g.college_domain}`}
                  </p>
                </div>

                <div className="nb-tools">
                  <button type="button" className="nb-link inline-flex items-center gap-1" onClick={() => copy(g.invite_url)}><Copy className="h-3.5 w-3.5" /> Copy link</button>
                  {mine ? (
                    removeId === g.id ? (
                      <span className="nb-soft">Remove it? <button type="button" className="nb-link" onClick={() => remove(g.id)}>Yes</button> <button type="button" className="nb-link" onClick={() => setRemoveId(null)}>No</button></span>
                    ) : (
                      <button type="button" className="nb-link inline-flex items-center gap-1" onClick={() => setRemoveId(g.id)}><Trash2 className="h-3.5 w-3.5" /> Remove</button>
                    )
                  ) : (
                    <button type="button" className="nb-link inline-flex items-center gap-1" onClick={() => setReportId(g.id)}><Flag className="h-3.5 w-3.5" /> Report</button>
                  )}
                </div>

                {/* The whole strip is a real link: it opens WhatsApp, Telegram or Discord */}
                <a className="nb-strip" href={g.invite_url} target="_blank" rel="noopener noreferrer nofollow"
                  style={{ ["--tab" as string]: P.color }} aria-label={`Join ${g.name} on ${P.label}`}>
                  {Array.from({ length: 5 }, (_, i) => <span key={i}>Join · {P.label}</span>)}
                </a>
              </article>
            );
          })}
        </div>
      )}

      {/* Existing in-app circles and guilds */}
      <section className="nb-plate mt-8" aria-label="Campus circles and guilds">
        <h2 className="text-2xl">Campus circles &amp; guilds</h2>
        <p className="nb-soft">Discussion feeds that live inside NESTORA.</p>
        <div className="nb-slips">
          {INITIAL_COMMUNITIES.map((c) => (
            <Link key={c.id} href={`/communities/${c.slug}`} className="nb-slip">
              <b className="block">{c.name}</b>
              <span className="nb-soft">{c.members_count} students · open the feed</span>
            </Link>
          ))}
        </div>
      </section>

      {shareOpen && <ShareGroupDialog onClose={() => setShareOpen(false)} onShared={() => { say("Your group is on the wall."); load(); }} />}
      {reportId && <ReportGroupDialog groupId={reportId} onClose={() => setReportId(null)} />}
    </div>
  );
}