"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface PostEditorProps {
  post?: {
    id?: number;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    tags: string;
    published: number;
  };
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function PostEditor({ post: existing }: PostEditorProps) {
  const router = useRouter();
  const isNew = !existing?.id;

  const [title, setTitle] = useState(existing?.title || "");
  const [slug, setSlug] = useState(existing?.slug || "");
  const [content, setContent] = useState(existing?.content || "");
  const [excerpt, setExcerpt] = useState(existing?.excerpt || "");
  const [tags, setTags] = useState(existing?.tags || "");
  const [published, setPublished] = useState(existing?.published === 1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Auto-generate slug from title for new posts
  useEffect(() => {
    if (isNew && title) {
      setSlug(generateSlug(title));
    }
  }, [title, isNew]);

  async function handleSave(publish: boolean) {
    setError("");
    setSaving(true);

    const postData = {
      title: title.trim(),
      slug: slug.trim(),
      content,
      excerpt: excerpt.trim(),
      tags: tags.trim(),
      published: publish ? 1 : 0,
    };

    try {
      const url = isNew
        ? "/api/posts"
        : `/api/posts/${existing!.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      if (res.ok) {
        router.push("/admin/posts");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || "Failed to save");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold" style={{ color: "var(--content-text)" }}>
          {isNew ? "New Post" : "Edit Post"}
        </h1>
        <div className="flex gap-3">
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="px-4 py-2 rounded-md text-sm font-medium border transition-colors disabled:opacity-60"
            style={{
              borderColor: "var(--content-border)",
              color: "var(--content-text)",
              backgroundColor: "var(--card-bg)",
            }}
          >
            Save Draft
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="px-4 py-2 rounded-md text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-text)",
            }}
          >
            {saving ? "Saving..." : "Publish"}
          </button>
        </div>
      </div>

      {error && (
        <div
          className="p-3 mb-4 rounded-md text-sm border"
          style={{
            backgroundColor: "#fff1f0",
            borderColor: "#ffc2bc",
            color: "#cf222e",
          }}
        >
          {error}
        </div>
      )}

      <div className="space-y-5 max-w-3xl">
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--content-text)" }}
          >
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            className="w-full px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
            style={{
              backgroundColor: "var(--content-bg)",
              borderColor: "var(--content-border)",
              color: "var(--content-text)",
              "--tw-ring-color": "var(--link-color)",
            } as React.CSSProperties}
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--content-text)" }}
          >
            Slug
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="post-url-slug"
            className="w-full px-3 py-2 rounded-md border text-sm font-mono outline-none focus:ring-2"
            style={{
              backgroundColor: "var(--content-bg)",
              borderColor: "var(--content-border)",
              color: "var(--content-text)",
              "--tw-ring-color": "var(--link-color)",
            } as React.CSSProperties}
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--content-text)" }}
          >
            Excerpt
          </label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Brief summary..."
            rows={2}
            className="w-full px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 resize-none"
            style={{
              backgroundColor: "var(--content-bg)",
              borderColor: "var(--content-border)",
              color: "var(--content-text)",
              "--tw-ring-color": "var(--link-color)",
            } as React.CSSProperties}
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--content-text)" }}
          >
            Tags (comma-separated)
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="javascript, react, tutorial"
            className="w-full px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
            style={{
              backgroundColor: "var(--content-bg)",
              borderColor: "var(--content-border)",
              color: "var(--content-text)",
              "--tw-ring-color": "var(--link-color)",
            } as React.CSSProperties}
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--content-text)" }}
          >
            Content (Markdown)
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="# Markdown content..."
            rows={20}
            className="w-full px-3 py-2 rounded-md border text-sm font-mono outline-none focus:ring-2 resize-y"
            style={{
              backgroundColor: "var(--content-bg)",
              borderColor: "var(--content-border)",
              color: "var(--content-text)",
              "--tw-ring-color": "var(--link-color)",
            } as React.CSSProperties}
          />
        </div>
      </div>
    </div>
  );
}
