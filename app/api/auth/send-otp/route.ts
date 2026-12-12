// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";
// import {
//     generateOtp,
//     hashOtp,
//     isDemoEmail,
//     normalizeEmail,
//     otpCookieName,
//     OTP_PURPOSES,
//     OTP_RESEND_COOLDOWN_SEC,
//     OTP_TTL_SEC,
//     readToken,
//     signToken,
//     type OtpPurpose,
//     type OtpRecord,
// } from "@/lib/auth/otp";
// import { isMailerConfigured, sendOtpEmail } from "@/lib/auth/mailer";
// import { isAllowedCollegeEmail } from "@/lib/constants/colleges";

// export async function POST(req: Request) {
//     try {
//         const body = await req.json();
//         const email = normalizeEmail(body?.email);
//         const purpose = body?.purpose as OtpPurpose;

//         if (!email || !OTP_PURPOSES.includes(purpose)) {
//             return NextResponse.json(
//                 { error: "Valid email and OTP purpose are required." },
//                 { status: 400 }
//             );
//         }

//         const { isAllowed } = isAllowedCollegeEmail(email);
//         if (!isAllowed) {
//             return NextResponse.json(
//                 { error: "Only allow-listed institutional college emails are permitted." },
//                 { status: 403 }
//             );
//         }

//         const cookieStore = await cookies();
//         const existingToken = cookieStore.get(otpCookieName(purpose))?.value;
//         const existing = readToken<OtpRecord>(existingToken);

//         if (
//             existing &&
//             existing.e === email &&
//             Date.now() - existing.s < OTP_RESEND_COOLDOWN_SEC * 1000
//         ) {
//             const waitSec = Math.ceil(
//                 (OTP_RESEND_COOLDOWN_SEC * 1000 - (Date.now() - existing.s)) / 1000
//             );
//             return NextResponse.json(
//                 { error: `Please wait ${waitSec}s before requesting a new code.` },
//                 { status: 429 }
//             );
//         }

//         const code = generateOtp();
//         const record: OtpRecord = {
//             e: email,
//             p: purpose,
//             h: hashOtp(email, purpose, code),
//             exp: Date.now() + OTP_TTL_SEC * 1000,
//             a: 0,
//             s: Date.now(),
//         };

//         // Send real email if SMTP is configured and it's not a demo.nestora.dev address
//         if (!isDemoEmail(email) && isMailerConfigured()) {
//             await sendOtpEmail(email, code, purpose, OTP_TTL_SEC / 60);
//         }

//         const res = NextResponse.json({
//             ok: true,
//             message: isDemoEmail(email)
//                 ? `Demo mode: use code ${code}`
//                 : isMailerConfigured()
//                     ? `6-digit verification code sent to ${email}`
//                     : `SMTP not configured in .env.local. Dev code: ${code}`,
//             devCode: isDemoEmail(email) || !isMailerConfigured() ? code : undefined,
//         });

//         res.cookies.set(otpCookieName(purpose), signToken(record), {
//             httpOnly: true,
//             sameSite: "lax",
//             secure: process.env.NODE_ENV === "production",
//             maxAge: OTP_TTL_SEC,
//             path: "/",
//         });

//         return res;
//     } catch (err) {
//         console.error("send-otp error:", err);
//         return NextResponse.json(
//             { error: "Failed to send verification code. Check SMTP settings." },
//             { status: 500 }
//         );
//     }
// }

// import { NextResponse } from "next/server";
// import { createClient } from "@supabase/supabase-js";
// import { isAllowedCollegeEmail } from "@/lib/constants/colleges";

// const PROFILE_KEYS = [
//     "full_name", "college_id", "branch", "year_of_study",
//     "roll_number", "skills", "interests", "bio", "dpdp_consent_at",
// ] as const;

// export async function POST(req: Request) {
//     const body = await req.json().catch(() => ({}));
//     const email = String(body.email ?? "").trim().toLowerCase();
//     const mode = body.mode === "signup" ? "signup" : "login";

//     // Domain allow-list is enforced here, on the server.
//     if (!email || !isAllowedCollegeEmail(email).isAllowed) {
//         return NextResponse.json(
//             { error: "Use your college email address (for example rollnumber@bbditm.ac.in)." },
//             { status: 400 }
//         );
//     }

//     // Only copy known profile fields into the new user's metadata.
//     let data: Record<string, unknown> | undefined;
//     if (mode === "signup" && body.profile && typeof body.profile === "object") {
//         data = {};
//         for (const k of PROFILE_KEYS) if (k in body.profile) data[k] = body.profile[k];
//     }

//     const supabase = createClient(
//         process.env.NEXT_PUBLIC_SUPABASE_URL!,
//         process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
//         { auth: { persistSession: false } }
//     );

//     const { error } = await supabase.auth.signInWithOtp({
//         email,
//         options: { shouldCreateUser: mode === "signup", data },
//     });

//     if (error) {
//         const notFound = mode === "login" && /signups? not allowed/i.test(error.message);
//         return NextResponse.json(
//             {
//                 error: notFound
//                     ? "No account found for this email. Create a student account first."
//                     : "Could not send the code. Wait a minute and try again.",
//             },
//             { status: notFound ? 404 : 429 }
//         );
//     }

//     return NextResponse.json({ ok: true });
// }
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const email = normalizeEmail(body?.email);
        const purpose = (body?.purpose || body?.mode) as OtpPurpose;

        if (!email || !EMAIL_REGEX.test(email) || !OTP_PURPOSES.includes(purpose)) {
            return NextResponse.json(
                { error: "Please enter a valid email address." },
                { status: 400 }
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