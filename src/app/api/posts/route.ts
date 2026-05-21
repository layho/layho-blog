import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { verifyAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const publishedOnly = searchParams.get("published") !== "false";

  const posts = publishedOnly
    ? db.prepare(
        "SELECT id, title, slug, excerpt, tags, published, created_at, updated_at FROM posts WHERE published = 1 ORDER BY created_at DESC"
      ).all()
    : db.prepare(
        "SELECT id, title, slug, excerpt, tags, published, created_at, updated_at FROM posts ORDER BY created_at DESC"
      ).all();

  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const username = await verifyAuth();
  if (!username) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { title, slug, content, excerpt, tags, published } = body;

    if (!title || !slug) {
      return NextResponse.json(
        { error: "Title and slug are required" },
        { status: 400 }
      );
    }

    // Check slug uniqueness
    const existing = db.prepare("SELECT id FROM posts WHERE slug = ?").get(slug);
    if (existing) {
      return NextResponse.json(
        { error: "Slug already exists" },
        { status: 409 }
      );
    }

    const result = db.prepare(
      `INSERT INTO posts (title, slug, content, excerpt, tags, published)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(title, slug, content || "", excerpt || "", tags || "", published ? 1 : 0);

    const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(result.lastInsertRowid);

    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
