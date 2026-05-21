import db from "@/lib/db";

export default function AdminDashboard() {
  const totalPosts = (
    db.prepare("SELECT COUNT(*) as count FROM posts").get() as any
  ).count;
  const publishedPosts = (
    db.prepare("SELECT COUNT(*) as count FROM posts WHERE published = 1").get() as any
  ).count;
  const draftPosts = totalPosts - publishedPosts;

  const recentPosts = db
    .prepare(
      "SELECT id, title, slug, published, created_at FROM posts ORDER BY created_at DESC LIMIT 5"
    )
    .all() as any[];

  const stats = [
    { label: "Total Posts", value: totalPosts, color: "#0969da" },
    { label: "Published", value: publishedPosts, color: "#1a7f37" },
    { label: "Drafts", value: draftPosts, color: "#9a6700" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6" style={{ color: "var(--content-text)" }}>
        Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-lg border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <p className="text-sm mb-1" style={{ color: "var(--content-text-secondary)" }}>
              {stat.label}
            </p>
            <p className="text-3xl font-bold" style={{ color: stat.color }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div>
        <h2
          className="text-lg font-semibold mb-4"
          style={{ color: "var(--content-text)" }}
        >
          Recent Posts
        </h2>

        {recentPosts.length === 0 ? (
          <p style={{ color: "var(--content-text-secondary)" }}>No posts yet.</p>
        ) : (
          <div
            className="rounded-lg border overflow-hidden"
            style={{ borderColor: "var(--card-border)" }}
          >
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: "var(--content-bg-secondary)" }}>
                <tr>
                  <th
                    className="text-left px-4 py-3 font-medium"
                    style={{ color: "var(--content-text)" }}
                  >
                    Title
                  </th>
                  <th
                    className="text-center px-4 py-3 font-medium"
                    style={{ color: "var(--content-text)" }}
                  >
                    Status
                  </th>
                  <th
                    className="text-right px-4 py-3 font-medium"
                    style={{ color: "var(--content-text)" }}
                  >
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="border-t"
                    style={{ borderColor: "var(--content-border)" }}
                  >
                    <td className="px-4 py-3">
                      <a
                        href={`/admin/posts/${post.id}/edit`}
                        className="no-underline"
                        style={{ color: "var(--link-color)" }}
                      >
                        {post.title}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: post.published
                            ? "#dafbe1"
                            : "#fff8c5",
                          color: post.published ? "#1a7f37" : "#9a6700",
                        }}
                      >
                        {post.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td
                      className="px-4 py-3 text-right"
                      style={{ color: "var(--content-text-secondary)" }}
                    >
                      {new Date(post.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
