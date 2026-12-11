import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
    generateOtp,
    hashOtp,
    isDemoEmail,
    normalizeEmail,
    otpCookieName,
    OTP_PURPOSES,
    OTP_RESEND_COOLDOWN_SEC,
    OTP_TTL_SEC,
    readToken,
    signToken,
    type OtpPurpose,
    type OtpRecord,
} from "@/lib/auth/otp";
import { isMailerConfigured, sendOtpEmail } from "@/lib/auth/mailer";
import { isAllowedCollegeEmail } from "@/lib/constants/colleges";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const email = normalizeEmail(body?.email);
        const purpose = body?.purpose as OtpPurpose;

        if (!email || !OTP_PURPOSES.includes(purpose)) {
            return NextResponse.json(
                { error: "Valid email and OTP purpose are required." },
                { status: 400 }
            );
        }

        const { isAllowed } = isAllowedCollegeEmail(email);
        if (!isAllowed) {
            return NextResponse.json(
                { error: "Only allow-listed institutional college emails are permitted." },
                { status: 403 }
            );
        }

        const cookieStore = await cookies();
        const existingToken = cookieStore.get(otpCookieName(purpose))?.value;
        const existing = readToken<OtpRecord>(existingToken);

        if (
            existing &&
            existing.e === email &&
            Date.now() - existing.s < OTP_RESEND_COOLDOWN_SEC * 1000
        ) {
            const waitSec = Math.ceil(
                (OTP_RESEND_COOLDOWN_SEC * 1000 - (Date.now() - existing.s)) / 1000
            );
            return NextResponse.json(
                { error: `Please wait ${waitSec}s before requesting a new code.` },
                { status: 429 }
            );
        }

        const code = generateOtp();
        const record: OtpRecord = {
            e: email,
            p: purpose,
            h: hashOtp(email, purpose, code),
            exp: Date.now() + OTP_TTL_SEC * 1000,
            a: 0,
            s: Date.now(),
        };

        // Send real email if SMTP is configured and it's not a demo.nestora.dev address
        if (!isDemoEmail(email) && isMailerConfigured()) {
            await sendOtpEmail(email, code, purpose, OTP_TTL_SEC / 60);
        }

        const res = NextResponse.json({
            ok: true,
            message: isDemoEmail(email)
                ? `Demo mode: use code ${code}`
                : isMailerConfigured()
                    ? `6-digit verification code sent to ${email}`
                    : `SMTP not configured in .env.local. Dev code: ${code}`,
            devCode: isDemoEmail(email) || !isMailerConfigured() ? code : undefined,
        });

        res.cookies.set(otpCookieName(purpose), signToken(record), {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: OTP_TTL_SEC,
            path: "/",
        });

        return res;
    } catch (err) {
        console.error("send-otp error:", err);
        return NextResponse.json(
            { error: "Failed to send verification code. Check SMTP settings." },
            { status: 500 }
        );
    }
}