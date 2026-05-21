import db from "@/lib/db";

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  tags: string | null;
  published: number;
  created_at: string;
}

function PostCard({ post }: { post: Post }) {
  const tags: string[] = post.tags ? JSON.parse(post.tags) : [];

  return (
    <article
      className="p-5 rounded-lg border transition-colors"
      style={{
        backgroundColor: "var(--card-bg)",
        borderColor: "var(--card-border)",
      }}
    >
      <h2 className="text-lg font-semibold mb-1">
        <a
          href={`/posts/${post.slug}`}
          className="no-underline"
          style={{ color: "var(--link-color)" }}
        >
          {post.title}
        </a>
      </h2>

      <p
        className="text-sm mb-3 line-clamp-2"
        style={{ color: "var(--content-text-secondary)" }}
      >
        {post.excerpt || "No excerpt"}
      </p>

      <div className="flex items-center gap-3 text-xs" style={{ color: "var(--content-text-secondary)" }}>
        <time dateTime={post.created_at}>
          {new Date(post.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </time>

        {tags.length > 0 && (
          <div className="flex gap-1.5">
            {tags.map((tag) => (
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
    </article>
  );
}

export default function HomePage() {
  const posts = db
    .prepare(
      "SELECT id, title, slug, excerpt, tags, created_at FROM posts WHERE published = 1 ORDER BY created_at DESC"
    )
    .all() as Post[];

  return (
    <div style={{ backgroundColor: "var(--content-bg-secondary)", minHeight: "100%" }}>
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold" style={{ color: "var(--content-text)" }}>
            Posts
          </h1>
          <p className="mt-1" style={{ color: "var(--content-text-secondary)" }}>
            {posts.length} {posts.length === 1 ? "article" : "articles"}
          </p>
        </div>

        {posts.length === 0 ? (
          <div
            className="text-center py-16 rounded-lg border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <svg
              className="mx-auto mb-4"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ color: "var(--content-text-secondary)" }}
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <p className="text-lg" style={{ color: "var(--content-text-secondary)" }}>
              No articles yet
            </p>
            <p className="text-sm mt-1" style={{ color: "var(--content-text-secondary)" }}>
              Check back later or{" "}
              <a href="/admin/posts/new" style={{ color: "var(--link-color)" }}>
                create one
              </a>
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
