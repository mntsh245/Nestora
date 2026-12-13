import { NextResponse } from "next/server";
import { parseGroupLink, GROUP_CATEGORIES } from "@/lib/community/links";
import { checkContent } from "@/lib/helpdesk/safety";
import {
    addStrike, authorFields, getSessionUser, isCollegeUser, recentCount, sanctionBlock, serviceClient,
} from "@/lib/helpdesk/server";

export const dynamic = "force-dynamic";
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
    const user = await getSessionUser();
    if (!user) return fail("Please sign in with your college email first.", 401);
    if (!isCollegeUser(user.email)) return fail("Only verified college accounts can share groups.", 403);

    const body = await req.json().catch(() => null);
    if (!body) return fail("Bad request.", 400);

    const db = serviceClient();

    const blocked = await sanctionBlock(db, user.id);
    if (blocked) return fail(blocked, 403);

    // At most 3 new groups per person per day, to stop link spam.
    if ((await recentCount(db, "community_groups", user.id, 1440)) >= 3) {
        return fail("You have shared 3 groups today. Please come back tomorrow.", 429);
    }

    const link = parseGroupLink(String(body.link ?? ""));
    if ("error" in link) return fail(link.error, 400);

    const name = String(body.name ?? "").trim();
    const description = String(body.description ?? "").trim();
    if (name.length < 4 || name.length > 80) return fail("Group name must be 4 to 80 characters.", 400);
    if (description.length < 10 || description.length > 400) return fail("Description must be 10 to 400 characters.", 400);
    if (!GROUP_CATEGORIES.some((c) => c.key === body.category)) return fail("Pick a category.", 400);

    // Descriptions may say "WhatsApp group", but never contain links, numbers or emails.
    const verdict = checkContent(`${name}\n${description}`, { allowPlatformNames: true });
    if (!verdict.ok) {
        const note = verdict.strike ? ` ${await addStrike(db, user.id)}` : "";
        return fail(`${verdict.message}${note}`, 422);
    }

    const { data, error } = await db
        .from("community_groups")
        .insert({
            ...authorFields(user),
            author_id: user.id,
            platform: link.platform,
            invite_url: link.url,
            name,
            description,
            category: body.category,
            college_domain: (user.email as string).split("@")[1].toLowerCase(),
            open_to_all: !!body.openToAll,
        })
        .select("id")
        .single();

    if (error) {
        return error.code === "23505"
            ? fail("This group is already listed.", 409)
            : fail("Could not save the group. Try again.", 500);
    }
    return NextResponse.json({ id: data.id });
}