"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import "./profile.css";

export interface ProfileLink { label: string; url: string }
export interface ProfileProject { title: string; url: string; desc: string; tech: string[] }
export interface ProfileData {
    headline: string;
    bio: string;
    skills: string[];
    interests: string[];
    links: ProfileLink[];
    projects: ProfileProject[];
}

const SKILL_IDEAS = ["React", "Python", "C++", "Java", "DSA", "Node.js", "SQL", "Docker", "AWS", "Linux", "Figma", "AI/ML"];
const LINK_SLOTS: { label: string; host?: string; placeholder: string }[] = [
    { label: "GitHub", host: "github.com", placeholder: "https://github.com/yourname" },
    { label: "LinkedIn", host: "linkedin.com", placeholder: "https://linkedin.com/in/yourname" },
    { label: "Portfolio", placeholder: "https://yourname.dev" },
    { label: "Coding profile", placeholder: "LeetCode, Codeforces, CodeChef link" },
];

/** Returns a clean https URL, or null if it is invalid or on the wrong site. */
function cleanUrl(input: string, host?: string): string | null {
    try {
        const u = new URL(/^https?:\/\//i.test(input.trim()) ? input.trim() : `https://${input.trim()}`);
        if (u.protocol !== "https:") return null;
        const h = u.hostname.replace(/^www\./, "").toLowerCase();
        if (host && h !== host && !h.endsWith(`.${host}`)) return null;
        return u.href;
    } catch {
        return null;
    }
}

function ChipInput({ label, id, value, onChange, max, ideas }: {
    label: string; id: string; value: string[]; onChange: (v: string[]) => void; max: number; ideas?: string[];
}) {
    const [text, setText] = useState("");
    const add = (raw: string) => {
        const t = raw.trim().slice(0, 30);
        if (!t || value.some((v) => v.toLowerCase() === t.toLowerCase()) || value.length >= max) return;
        onChange([...value, t]);
        setText("");
    };
    return (
        <div>
            <label className="pf-label" htmlFor={id}>{label} <span className="pf-soft">({value.length}/{max})</span></label>
            <div className="mt-2 flex flex-wrap gap-2">
                {value.map((v) => (
                    <span key={v} className="pf-chip">
                        {v} <button type="button" className="pf-x" aria-label={`Remove ${v}`} onClick={() => onChange(value.filter((x) => x !== v))}>x</button>
                    </span>
                ))}
            </div>
            <div className="mt-2 flex gap-2">
                <input id={id} className="pf-field" style={{ marginTop: 0 }} value={text} onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(text); } }} placeholder="Type and press Enter" />
                <button type="button" className="pf-btn" onClick={() => add(text)}>Add</button>
            </div>
            {ideas && (
                <div className="mt-2 flex flex-wrap gap-2">
                    {ideas.filter((i) => !value.includes(i)).slice(0, 8).map((i) => (
                        <button key={i} type="button" className="pf-chip alt" onClick={() => add(i)}>+ {i}</button>
                    ))}
                </div>
            )}
        </div>
    );
}

export function EditProfileDialog({ initial, onClose, onSave }: {
    initial: ProfileData; onClose: () => void; onSave: (d: ProfileData) => Promise<string | null>;
}) {
    const [headline, setHeadline] = useState(initial.headline);
    const [bio, setBio] = useState(initial.bio);
    const [skills, setSkills] = useState(initial.skills);
    const [interests, setInterests] = useState(initial.interests);
    const [links, setLinks] = useState<string[]>(LINK_SLOTS.map((s) => initial.links.find((l) => l.label === s.label)?.url ?? ""));
    const [projects, setProjects] = useState<{ title: string; url: string; desc: string; tech: string }[]>(
        initial.projects.map((p) => ({ ...p, tech: p.tech.join(", ") }))
    );
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        const f = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", f);
        return () => document.removeEventListener("keydown", f);
    }, [onClose]);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const outLinks: ProfileLink[] = [];
        for (let i = 0; i < LINK_SLOTS.length; i++) {
            if (!links[i].trim()) continue;
            const url = cleanUrl(links[i], LINK_SLOTS[i].host);
            if (!url) return setError(`${LINK_SLOTS[i].label}: enter a valid https link${LINK_SLOTS[i].host ? ` on ${LINK_SLOTS[i].host}` : ""}.`);
            outLinks.push({ label: LINK_SLOTS[i].label, url });
        }

        const outProjects: ProfileProject[] = [];
        for (const p of projects) {
            if (!p.title.trim()) continue;
            let url = "";
            if (p.url.trim()) {
                const c = cleanUrl(p.url);
                if (!c) return setError(`Project "${p.title}": enter a valid https link or leave it empty.`);
                url = c;
            }
            outProjects.push({ title: p.title.trim().slice(0, 60), url, desc: p.desc.trim().slice(0, 160), tech: p.tech.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 6) });
        }

        setBusy(true);
        const err = await onSave({ headline: headline.trim(), bio: bio.trim(), skills, interests, links: outLinks, projects: outProjects });
        setBusy(false);
        if (err) setError(err);
    };

    return (
        <div className="pf-overlay" onClick={onClose}>
            <form className="pf-dialog" role="dialog" aria-modal="true" aria-labelledby="pf-edit" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
                <div className="flex items-start justify-between gap-3">
                    <h2 id="pf-edit">Edit profile</h2>
                    <button type="button" className="pf-btn" style={{ height: 36, padding: "0 10px" }} onClick={onClose} aria-label="Close"><X className="h-4 w-4" /></button>
                </div>
                <p className="pf-soft mt-1">Your name, college, branch and year come from your verified signup and cannot be changed here.</p>

                <label className="pf-label" htmlFor="pf-headline">Headline</label>
                <input id="pf-headline" className="pf-field" maxLength={80} value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="e.g. Full-stack developer | Open source | Preparing for SWE internships" />

                <label className="pf-label" htmlFor="pf-bio">About you <span className="pf-soft">({bio.length}/300)</span></label>
                <textarea id="pf-bio" className="pf-field" rows={4} maxLength={300} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="What do you build, learn or care about?" />

                <ChipInput id="pf-skills" label="Skills" value={skills} onChange={setSkills} max={15} ideas={SKILL_IDEAS} />
                <ChipInput id="pf-interests" label="Interests" value={interests} onChange={setInterests} max={10} />

                <p className="pf-label">Links</p>
                {LINK_SLOTS.map((s, i) => (
                    <div key={s.label} className="mt-2">
                        <label className="pf-soft" htmlFor={`pf-l${i}`}>{s.label}</label>
                        <input id={`pf-l${i}`} className="pf-field" style={{ marginTop: 2 }} value={links[i]} placeholder={s.placeholder}
                            onChange={(e) => setLinks(links.map((v, j) => (j === i ? e.target.value : v)))} />
                    </div>
                ))}

                <p className="pf-label">Projects <span className="pf-soft">(up to 3)</span></p>
                {projects.map((p, i) => (
                    <div key={i} className="mt-2 rounded-xl border border-[#e3e7f1] p-3">
                        <input className="pf-field" style={{ marginTop: 0 }} placeholder="Project name" maxLength={60} value={p.title}
                            onChange={(e) => setProjects(projects.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} aria-label={`Project ${i + 1} name`} />
                        <input className="pf-field" placeholder="Link (GitHub or live demo)" value={p.url}
                            onChange={(e) => setProjects(projects.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} aria-label={`Project ${i + 1} link`} />
                        <input className="pf-field" placeholder="One line about it" maxLength={160} value={p.desc}
                            onChange={(e) => setProjects(projects.map((x, j) => (j === i ? { ...x, desc: e.target.value } : x)))} aria-label={`Project ${i + 1} description`} />
                        <input className="pf-field" placeholder="Tech used, separated by commas" value={p.tech}
                            onChange={(e) => setProjects(projects.map((x, j) => (j === i ? { ...x, tech: e.target.value } : x)))} aria-label={`Project ${i + 1} tech`} />
                        <button type="button" className="pf-x mt-2" onClick={() => setProjects(projects.filter((_, j) => j !== i))}>Remove this project</button>
                    </div>
                ))}
                {projects.length < 3 && (
                    <button type="button" className="pf-btn mt-2" onClick={() => setProjects([...projects, { title: "", url: "", desc: "", tech: "" }])}>+ Add a project</button>
                )}

                {error && <p role="alert" className="pf-error">{error}</p>}
                <div className="mt-5 flex gap-2">
                    <button type="submit" className="pf-btn pf-btn-primary" disabled={busy}>{busy ? "Saving..." : "Save profile"}</button>
                    <button type="button" className="pf-btn" onClick={onClose}>Cancel</button>
                </div>
            </form>
        </div>
    );
}