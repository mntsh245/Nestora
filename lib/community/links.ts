/**
 * Only real GROUP INVITE links are accepted. Links that point to one person (a phone number
 * or a username) are rejected on purpose, so this feature cannot be used to chase individuals.
 */

export type Platform = "whatsapp" | "telegram" | "discord";

export const PLATFORMS: Record<Platform, { label: string; color: string; how: string }> = {
    whatsapp: { label: "WhatsApp", color: "#1f9d55", how: "WhatsApp group > Group info > Invite via link > Copy link" },
    telegram: { label: "Telegram", color: "#1d8fd1", how: "Telegram group > Invite link (it looks like t.me/+AbCd...)" },
    discord: { label: "Discord", color: "#5865f2", how: "Discord server > Invite people > Copy link" },
};

export const GROUP_CATEGORIES = [
    { key: "college", label: "Whole college" },
    { key: "branch", label: "Branch / department" },
    { key: "year", label: "Batch / year" },
    { key: "subject", label: "Subject / exam prep" },
    { key: "hostel", label: "Hostel / PG" },
    { key: "club", label: "Club / society" },
    { key: "hackathon", label: "Hackathon teams" },
    { key: "placements", label: "Placements / internships" },
    { key: "other", label: "Other" },
] as const;

export type GroupCategory = (typeof GROUP_CATEGORIES)[number]["key"];
export const categoryLabel = (k: string) => GROUP_CATEGORIES.find((c) => c.key === k)?.label ?? "Other";

export interface CommunityGroup {
    id: string;
    author_id: string;
    author_name: string;
    author_year: number | null;
    platform: Platform;
    invite_url: string;
    name: string;
    description: string;
    category: GroupCategory;
    college_domain: string;
    open_to_all: boolean;
    is_featured: boolean;
    status: string;
    created_at: string;
}

export type ParsedLink = { platform: Platform; url: string } | { error: string };

export function parseGroupLink(input: string): ParsedLink {
    const raw = input.trim();
    if (!raw) return { error: "Paste the group invite link." };

    let u: URL;
    try {
        u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    } catch {
        return { error: "That does not look like a link." };
    }

    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    const path = u.pathname.replace(/\/+$/, "");

    if (host === "chat.whatsapp.com") {
        const m = path.match(/^\/([A-Za-z0-9]{10,32})$/);
        return m
            ? { platform: "whatsapp", url: `https://chat.whatsapp.com/${m[1]}` }
            : { error: "That WhatsApp link is incomplete. Copy the full invite link from Group info." };
    }
    if (["wa.me", "api.whatsapp.com", "web.whatsapp.com", "whatsapp.com"].includes(host)) {
        return { error: "This points to a personal chat or number. Use the group invite link (chat.whatsapp.com/...) from Group info." };
    }

    if (host === "t.me" || host === "telegram.me") {
        const m = path.match(/^\/(?:\+([A-Za-z0-9_-]{8,40})|joinchat\/([A-Za-z0-9_-]{8,40}))$/);
        return m
            ? { platform: "telegram", url: `https://t.me/${m[1] ? `+${m[1]}` : `joinchat/${m[2]}`}` }
            : { error: "Use the invite link from the group's settings (t.me/+...). Plain t.me/name links can point to a person, so they are not accepted." };
    }

    if (host === "discord.gg") {
        const m = path.match(/^\/([A-Za-z0-9-]{2,32})$/);
        if (m) return { platform: "discord", url: `https://discord.gg/${m[1]}` };
    }
    if (host === "discord.com" || host === "discordapp.com") {
        const m = path.match(/^\/invite\/([A-Za-z0-9-]{2,32})$/);
        if (m) return { platform: "discord", url: `https://discord.gg/${m[1]}` };
    }

    return { error: "Only WhatsApp, Telegram and Discord group invite links are allowed." };
}