import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret");
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidatePath("/blog/", "page");
  revalidatePath("/sitemap.xml", "page");

  // Also revalidate the specific blog slug if provided
  const body = await req.json().catch(() => ({}));
  if (body?.slug) {
    revalidatePath(`/blog/${body.slug}/`, "page");
  }

  return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}
