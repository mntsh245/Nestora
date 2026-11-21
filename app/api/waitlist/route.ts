import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    // In demo / client mode, return success payload
    return NextResponse.json({
      success: true,
      message: "Added to priority waitlist successfully.",
    });
  } catch {
    return NextResponse.json({ error: "Failed to process waitlist request." }, { status: 500 });
  }
}

