import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
    codeMatches,
    normalizeEmail,
    otpCookieName,
    OTP_LENGTH,
    OTP_MAX_ATTEMPTS,
    OTP_PURPOSES,
    readToken,
    signToken,
    VERIFIED_COOKIE,
    VERIFIED_TTL_SEC,
    type OtpPurpose,
    type OtpRecord,
} from "@/lib/auth/otp";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const email = normalizeEmail(body?.email);
        const code = typeof body?.code === "string" ? body.code.trim() : "";
        const purpose = body?.purpose as OtpPurpose;

        if (!email || !OTP_PURPOSES.includes(purpose) || code.length !== OTP_LENGTH) {
            return NextResponse.json(
                { error: "Please enter a valid 6-digit verification code." },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const cookieName = otpCookieName(purpose);
        const record = readToken<OtpRecord>(cookieStore.get(cookieName)?.value);

        if (!record || record.e !== email || record.p !== purpose) {
            return NextResponse.json(
                { error: "No active verification code found. Please request a new one." },
                { status: 400 }
            );
        }

        if (Date.now() > record.exp) {
            const res = NextResponse.json(
                { error: "Code expired. Please request a new 6-digit code." },
                { status: 400 }
            );
            res.cookies.delete(cookieName);
            return res;
        }

        if (!codeMatches(record.h, email, purpose, code)) {
            const nextAttempts = record.a + 1;
            if (nextAttempts >= OTP_MAX_ATTEMPTS) {
                const res = NextResponse.json(
                    { error: "Too many wrong attempts. Please request a new code." },
                    { status: 400 }
                );
                res.cookies.delete(cookieName);
                return res;
            }

            const res = NextResponse.json(
                {
                    error: `Incorrect code. ${OTP_MAX_ATTEMPTS - nextAttempts} attempts remaining.`,
                },
                { status: 400 }
            );
            res.cookies.set(cookieName, signToken({ ...record, a: nextAttempts }), {
                httpOnly: true,
                sameSite: "lax",
                secure: process.env.NODE_ENV === "production",
                maxAge: Math.max(1, Math.floor((record.exp - Date.now()) / 1000)),
                path: "/",
            });
            return res;
        }

        const res = NextResponse.json({ ok: true, email });
        res.cookies.delete(cookieName);
        res.cookies.set(
            VERIFIED_COOKIE,
            signToken({ email, purpose, verifiedAt: Date.now() }),
            {
                httpOnly: true,
                sameSite: "lax",
                secure: process.env.NODE_ENV === "production",
                maxAge: VERIFIED_TTL_SEC,
                path: "/",
            }
        );

        return res;
    } catch (err) {
        console.error("verify-otp error:", err);
        return NextResponse.json(
            { error: "Verification failed. Please try again." },
            { status: 500 }
        );
    }
}