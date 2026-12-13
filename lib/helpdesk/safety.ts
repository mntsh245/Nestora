/**
 * Content checks for HelpDesk posts. The browser runs this for instant feedback,
 * the server runs it again (the server copy is the one that counts).
 *
 * Be honest about limits: a word list never catches everything, and people find
 * spellings it misses. That is why reports, auto-hide and strikes also exist.
 * Add words here whenever moderation shows you something that slipped through.
 */

export type SafetyCode = "contact" | "abuse" | "harassment";

export interface SafetyResult {
    ok: boolean;
    code?: SafetyCode;
    strike?: boolean; // should the server count this as a strike?
    message?: string;
}

const MESSAGES: Record<SafetyCode, string> = {
    contact:
        "For everyone's safety, please don't share phone numbers, emails or social handles, and don't ask people to DM you. Keep the conversation here on NESTORA.",
    abuse: "Please remove the abusive language. NESTORA is a respectful space for all students.",
    harassment:
        "This reads as unwanted personal attention. Questions and answers here must stay about studies and campus life.",
};

const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", $: "s", "!": "i" };

function normalize(text: string) {
    return text
        .toLowerCase()
        .replace(/[\u200b-\u200d\ufeff]/g, "")
        .replace(/[013457@$!]/g, (c) => LEET[c] ?? c)
        .replace(/(.)\1{2,}/g, "$1$1"); // "fuuuck" -> "fuuck"
}

/* ---- Contact details and "take it off the platform" requests ---- */
const CONTACT_PATTERNS: RegExp[] = [
    /[\w.+-]+@[\w-]+\.[\w.]+/i, // email
    /(?:^|\s)@[a-z0-9_.]{3,}/i, // @handle
    /\b(?:wa\.me|whatsapp\.com|t\.me|telegram\.(?:me|org)|discord\.gg|discord\.com|instagram\.com|snapchat\.com|facebook\.com)\b/i,
    /\b(whats?\s?app|watsapp|telegram|insta(?:gram)?|snap(?:chat)?)\b/i,
    /\b(dm|inbox|pm|ping|text|call)\s+(me|karo|kar)\b/i,
    /\bmy\s+(number|no|id|insta)\b/i,
];

function hasPhoneNumber(text: string) {
    const compact = text.replace(/[\s.\-()]/g, "");
    return /(?<!\d)(?:\+?91)?[6-9]\d{9}(?!\d)/.test(compact);
}

/* ---- Abusive language (English + Hinglish). Long words are matched even when spaced out. ---- */
const ABUSE_LONG = [
    "madarchod", "bhenchod", "behenchod", "chutiya", "gandu", "harami",
    "fuck", "bitch", "slut", "whore", "bastard", "nudes",
];
const ABUSE_WORD = /\b(bc|mc|bkl|bsdk|randi|lund|chut|gaand|kutti)\b/;

/* ---- Unwanted personal attention toward other students ---- */
const HARASSMENT_PATTERNS: RegExp[] = [
    /\b(send|share|show)\s+(me\s+)?(your\s+|ur\s+)?(pic|pics|photo|photos|snap|selfie|nude|nudes)\b/,
    /\b(hot|sexy|cute|beautiful|pretty)\s+(girl|girls|ladki|ladkiyan|female|junior|juniors)\b/,
    /\b(maal|patakha)\b/,
    /\b(gf|girlfriend|bf|boyfriend)\s+(ban|banegi|banogi|banoge|bnegi|bnogi)\b/,
    /\b(date|dating)\s+me\b/,
    /\bi\s+(love|like)\s+(you|u)\b/,
    /\b(girls?|ladki|ladkiyon)\s*(ka|ki|ke)?\s*(number|insta|id)\b/,
];

export function checkContent(text: string, opts: { allowPlatformNames?: boolean } = {}): SafetyResult {
    const norm = normalize(text);
    const compact = norm.replace(/[^a-z]/g, "");

    if (ABUSE_LONG.some((w) => compact.includes(w)) || ABUSE_WORD.test(norm)) {
        return { ok: false, code: "abuse", strike: true, message: MESSAGES.abuse };
    }
    if (HARASSMENT_PATTERNS.some((p) => p.test(norm))) {
        return { ok: false, code: "harassment", strike: true, message: MESSAGES.harassment };
    }
    // Index 3 is the pattern for platform names such as "whatsapp". Group listings may mention them.
    const contactPatterns = opts.allowPlatformNames ? CONTACT_PATTERNS.filter((_, i) => i !== 3) : CONTACT_PATTERNS;
    if (hasPhoneNumber(text) || contactPatterns.some((p) => p.test(text))) {
        return { ok: false, code: "contact", strike: false, message: MESSAGES.contact };
    }
    return { ok: true };
}