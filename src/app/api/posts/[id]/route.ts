import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { verifyAuth } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as any;

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const username = await verifyAuth();
  if (!username) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const { title, slug, content, excerpt, tags, published } = body;

    // Check slug uniqueness if changed
    if (slug) {
      const existing = db
        .prepare("SELECT id FROM posts WHERE slug = ? AND id != ?")
        .get(slug, id);
      if (existing) {
        return NextResponse.json(
          { error: "Slug already exists" },
          { status: 409 }
        );
      }
    }

    const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as any;
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    db.prepare(
      `UPDATE posts SET
        title = coalesce(?, title),
        slug = coalesce(?, slug),
        content = coalesce(?, content),
        excerpt = coalesce(?, excerpt),
        tags = coalesce(?, tags),
        published = coalesce(?, published),
        updated_at = datetime('now')
       WHERE id = ?`
    ).run(
      title ?? post.title,
      slug ?? post.slug,
      content ?? post.content,
      excerpt ?? post.excerpt,
      tags ?? post.tags,
      published !== undefined ? (published ? 1 : 0) : post.published,
      id
    );

    const updated = db.prepare("SELECT * FROM posts WHERE id = ?").get(id);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const username = await verifyAuth();
  if (!username) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(id);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  db.prepare("DELETE FROM posts WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
