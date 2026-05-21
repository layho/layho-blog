"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  slug: string;
  published: number;
  created_at: string;
  updated_at: string;
}

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch("/api/posts?published=false");
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== id));
      }
    } catch {
      alert("Failed to delete post");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold" style={{ color: "var(--content-text)" }}>
          Posts
        </h1>
        <Link
          href="/admin/posts/new"
          className="px-4 py-2 rounded-md text-sm font-medium no-underline transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--btn-primary-bg)",
            color: "var(--btn-primary-text)",
          }}
        >
          + New Post
        </Link>
      </div>

      {loading ? (
        <p style={{ color: "var(--content-text-secondary)" }}>Loading...</p>
      ) : posts.length === 0 ? (
        <div
          className="text-center py-16 rounded-lg border"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--card-border)",
          }}
        >
          <p className="text-lg" style={{ color: "var(--content-text-secondary)" }}>
            No posts yet
          </p>
          <Link
            href="/admin/posts/new"
            className="mt-2 inline-block text-sm no-underline"
            style={{ color: "var(--link-color)" }}
          >
            Create your first post
          </Link>
        </div>
      ) : (
        <div
          className="rounded-lg border overflow-hidden"
          style={{ borderColor: "var(--card-border)" }}
        >
          <table className="w-full text-sm">
            <thead style={{ backgroundColor: "var(--content-bg-secondary)" }}>
              <tr>
                <th className="text-left px-4 py-3 font-medium" style={{ color: "var(--content-text)" }}>
                  Title
                </th>
                <th className="text-center px-4 py-3 font-medium" style={{ color: "var(--content-text)" }}>
                  Status
                </th>
                <th className="text-right px-4 py-3 font-medium" style={{ color: "var(--content-text)" }}>
                  Updated
                </th>
                <th className="text-right px-4 py-3 font-medium" style={{ color: "var(--content-text)" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-t"
                  style={{ borderColor: "var(--content-border)" }}
                >
                  <td className="px-4 py-3">
                    <a
                      href={`/posts/${post.slug}`}
                      target="_blank"
                      className="no-underline"
                      style={{ color: "var(--link-color)" }}
                    >
                      {post.title}
                    </a>
                    <div className="text-xs mt-0.5" style={{ color: "var(--content-text-secondary)" }}>
                      /{post.slug}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: post.published ? "#dafbe1" : "#fff8c5",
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
                    {new Date(post.updated_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/posts/${post.id}/edit`}
                      className="text-sm mr-3 no-underline"
                      style={{ color: "var(--link-color)" }}
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(post.id)}
                      className="text-sm font-medium"
                      style={{ color: "var(--btn-danger-bg)" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
