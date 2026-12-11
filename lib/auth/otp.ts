import "server-only";
import crypto from "crypto";

export type OtpPurpose = "login" | "signup" | "reset";
export const OTP_PURPOSES: OtpPurpose[] = ["login", "signup", "reset"];

export const OTP_LENGTH = 6;
export const OTP_TTL_SEC = 10 * 60; // 10 minutes
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_RESEND_COOLDOWN_SEC = 30;
export const VERIFIED_TTL_SEC = 30 * 60;

export const DEMO_DOMAIN = "demo.nestora.dev";

export const otpCookieName = (purpose: OtpPurpose) => `ns_otp_${purpose}`;
export const VERIFIED_COOKIE = "ns_email_verified";

function secret(): string {
    const s = process.env.OTP_SECRET;
    if (s && s.length >= 32) return s;
    if (process.env.NODE_ENV === "production") {
        throw new Error("OTP_SECRET must be set (32+ chars) in production.");
    }
    return "dev-only-otp-secret-change-me-please-0123456789";
}

const b64url = (buf: Buffer | string) => Buffer.from(buf).toString("base64url");

function hmac(data: string): string {
    return crypto.createHmac("sha256", secret()).update(data).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
    const ab = Buffer.from(a);
    const bb = Buffer.from(b);
    return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

export function normalizeEmail(email: unknown): string {
    return typeof email === "string" ? email.trim().toLowerCase() : "";
}

export function isDemoEmail(email: string): boolean {
    return email.endsWith(`@${DEMO_DOMAIN}`);
}

export function generateOtp(): string {
    return crypto
        .randomInt(0, 10 ** OTP_LENGTH)
        .toString()
        .padStart(OTP_LENGTH, "0");
}

export function hashOtp(email: string, purpose: OtpPurpose, code: string): string {
    return hmac(`otp|${email}|${purpose}|${code}`);
}

export function codeMatches(
    expectedHash: string,
    email: string,
    purpose: OtpPurpose,
    code: string
): boolean {
    return safeEqual(expectedHash, hashOtp(email, purpose, code));
}

export function signToken(payload: object): string {
    const body = b64url(JSON.stringify(payload));
    return `${body}.${hmac(body)}`;
}

export function readToken<T>(token: string | undefined | null): T | null {
    if (!token) return null;
    const [body, sig] = token.split(".");
    if (!body || !sig || !safeEqual(sig, hmac(body))) return null;
    try {
        return JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T;
    } catch {
        return null;
    }
}

export type OtpRecord = {
    e: string;
    p: OtpPurpose;
    h: string;
    exp: number;
    a: number;
    s: number;
};