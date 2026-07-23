import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * On-demand revalidation — used by the CMS webhook after content edits.
 * POST with `secret` (query param or JSON body) matching
 * process.env.REVALIDATE_SECRET (default "fenix-dev-secret").
 */
export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET ?? "fenix-dev-secret";

  let secret = new URL(request.url).searchParams.get("secret");
  if (!secret) {
    try {
      const body = (await request.json()) as { secret?: string };
      secret = body.secret ?? null;
    } catch {
      secret = null;
    }
  }

  if (secret !== expected) {
    return NextResponse.json({ error: "Secreto inválido" }, { status: 401 });
  }

  revalidatePath("/", "layout");
  revalidateTag("products");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
