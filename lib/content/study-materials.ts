/**
 * NESTORA study materials. Only the owner edits this file.
 *
 * HOW TO ADD A NOTE (30 seconds):
 * 1. In Google Drive: right click the file or folder -> Share -> General access -> "Anyone with the link" (Viewer).
 *    If you skip this, students will see "You need access".
 * 2. Right click -> Copy link.
 * 3. Add one object to MATERIALS below and paste the link in `drive`.
 *    You can paste the full link or just the file ID. Folder links work too.
 * 4. Save, then: git add . && git commit -m "add notes" && git push
 *
 * type: "notes" | "pyq" | "lab" | "cheat_sheet"
 * year: only for PYQs, the year the exam was held.
 * added: "YYYY-MM-DD". Items added in the last 14 days get a "New" tag.
 */

export type MaterialType = "notes" | "pyq" | "lab" | "cheat_sheet";

export interface Material {
    id: string;
    title: string;
    course: string; // must match an entry in COURSES
    semester: number; // 1 to 8
    subject: string;
    type: MaterialType;
    drive: string; // Drive link or file ID
    year?: number;
    author?: string;
    added: string;
}

export const COURSES = [
    "B.Tech CSE",
    "B.Tech IT",
    "B.Tech ECE",
    "B.Tech ME",
    "B.Tech CE",
];

export const TYPE_LABEL: Record<MaterialType, string> = {
    notes: "Notes",
    pyq: "Previous year paper",
    lab: "Lab guide",
    cheat_sheet: "Cheat sheet",
};

export const MATERIALS: Material[] = [
    // ---- SAMPLES. Delete these and add your real files. ----
    {
        id: "cse-7-sample-notes",
        title: "Sample: Unit 1 to 5 handwritten notes",
        course: "B.Tech CSE",
        semester: 7,
        subject: "Sample Subject",
        type: "notes",
        drive: "PASTE_DRIVE_LINK_HERE",
        author: "NESTORA Team",
        added: "2026-12-01",
    },
    {
        id: "cse-7-sample-folder",
        title: "Sample: Complete 7th semester folder",
        course: "B.Tech CSE",
        semester: 7,
        subject: "All subjects",
        type: "notes",
        drive: "PASTE_DRIVE_FOLDER_LINK_HERE",
        added: "2026-12-01",
    },
    {
        id: "cse-7-sample-pyq-2025",
        title: "Sample: End-semester paper 2025",
        course: "B.Tech CSE",
        semester: 7,
        subject: "Sample Subject",
        type: "pyq",
        year: 2025,
        drive: "PASTE_DRIVE_LINK_HERE",
        added: "2026-12-01",
    },
    {
        id: "cse-7-sample-pyq-2024",
        title: "Sample: End-semester paper 2024",
        course: "B.Tech CSE",
        semester: 7,
        subject: "Sample Subject",
        type: "pyq",
        year: 2024,
        drive: "PASTE_DRIVE_LINK_HERE",
        added: "2026-12-01",
    },
];

/* ------------------------------------------------------------------ */
/* Drive helpers                                                       */
/* ------------------------------------------------------------------ */

export function parseDrive(input: string): { id: string; kind: "file" | "folder" } | null {
    const folder = input.match(/\/folders\/([\w-]{10,})/);
    if (folder) return { id: folder[1], kind: "folder" };
    const file = input.match(/\/d\/([\w-]{10,})/) ?? input.match(/[?&]id=([\w-]{10,})/);
    if (file) return { id: file[1], kind: "file" };
    if (/^[\w-]{20,}$/.test(input.trim())) return { id: input.trim(), kind: "file" };
    return null; // placeholder or invalid
}

export function driveLinks(input: string) {
    const p = parseDrive(input);
    if (!p) return null;
    return p.kind === "folder"
        ? { view: `https://drive.google.com/drive/folders/${p.id}`, download: null, isFolder: true }
        : {
            view: `https://drive.google.com/file/d/${p.id}/view`,
            download: `https://drive.google.com/uc?export=download&id=${p.id}`,
            isFolder: false,
        };
}