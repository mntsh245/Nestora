import "server-only";
import nodemailer from "nodemailer";
import type { OtpPurpose } from "./otp";

const PURPOSE_TEXT: Record<OtpPurpose, { subject: string; line: string }> = {
    login: {
        subject: "Your NESTORA sign-in code",
        line: "Use this 6-digit code to finish signing in to NESTORA.",
    },
    signup: {
        subject: "Verify your college email for NESTORA",
        line: "Use this 6-digit code to verify your college student account.",
    },
    reset: {
        subject: "Your NESTORA password reset code",
        line: "Use this 6-digit code to reset your password.",
    },
};

export function isMailerConfigured(): boolean {
    return Boolean(
        process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
    );
}

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter() {
    if (!transporter) {
        const port = Number(process.env.SMTP_PORT || 587);
        transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port,
            secure: port === 465,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
    }
    return transporter;
}

export async function sendOtpEmail(
    to: string,
    code: string,
    purpose: OtpPurpose,
    ttlMin: number
) {
    const { subject, line } = PURPOSE_TEXT[purpose];
    const from = process.env.MAIL_FROM || `NESTORA <${process.env.SMTP_USER}>`;
    const spaced = code.split("").join(" ");

    const html = `
  <div style="background:#fbfcfe;padding:32px 12px;font-family:Segoe UI,Arial,sans-serif;color:#14183a">
    <div style="max-width:440px;margin:0 auto;background:#fff;border:2px solid #14183a;border-radius:14px;padding:28px;box-shadow:6px 6px 0 #14183a">
      <div style="font-weight:800;font-size:20px;letter-spacing:-0.02em">NESTORA</div>
      <div style="font-size:12px;color:#6b6f8a;margin-bottom:22px">Verified Student Platform</div>
      <p style="margin:0 0 16px;font-size:15px;line-height:1.5">${line}</p>
      <div style="font-family:Consolas,Menlo,monospace;font-size:32px;font-weight:700;letter-spacing:4px;text-align:center;background:#ffe14d;border-radius:10px;padding:14px 0;margin:0 0 16px">${spaced}</div>
      <p style="margin:0;font-size:13px;color:#6b6f8a;line-height:1.5">
        This code expires in ${ttlMin} minutes. If you did not request it, ignore this email.
      </p>
    </div>
  </div>`;

    await getTransporter().sendMail({
        from,
        to,
        subject: `${code} is ${subject.toLowerCase()}`,
        text: `${line}\n\nYour code: ${code}\n\nExpires in ${ttlMin} minutes.`,
        html,
    });
}