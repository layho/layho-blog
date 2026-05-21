import db from "@/lib/db";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  const post = db
    .prepare("SELECT * FROM posts WHERE slug = ? AND published = 1")
    .get(slug) as any;

  if (!post) {
    notFound();
  }

  const tags: string[] = post.tags ? JSON.parse(post.tags) : [];

  return (
    <div style={{ backgroundColor: "var(--content-bg-secondary)", minHeight: "100%" }}>
      <div className="max-w-3xl mx-auto px-6 py-10">
        <article
          className="p-8 rounded-lg border"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--card-border)",
          }}
        >
          <header className="mb-8 border-b pb-6" style={{ borderColor: "var(--content-border)" }}>
            <h1
              className="text-3xl font-bold mb-3"
              style={{ color: "var(--content-text)" }}
            >
              {post.title}
            </h1>

            <div
              className="flex items-center gap-4 text-sm"
              style={{ color: "var(--content-text-secondary)" }}
            >
              <time dateTime={post.created_at}>
                {new Date(post.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>

              {tags.length > 0 && (
                <div className="flex gap-1.5">
                  {tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: "var(--tag-bg)",
                        color: "var(--tag-text)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </header>

          <div className="markdown-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </article>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = db
    .prepare("SELECT title, excerpt FROM posts WHERE slug = ? AND published = 1")
    .get(slug) as any;

  if (!post) {
    return { title: "Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt || undefined,
  };
}
