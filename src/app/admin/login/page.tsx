"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || "Login failed");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="flex items-center justify-center min-h-screen"
      style={{ backgroundColor: "var(--content-bg-secondary)" }}
    >
      <div
        className="w-full max-w-sm p-8 rounded-lg border"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--card-border)",
        }}
      >
        <div className="text-center mb-6">
          <h1
            className="text-xl font-semibold mb-1"
            style={{ color: "var(--content-text)" }}
          >
            Sign in to Blog Admin
          </h1>
          <p style={{ color: "var(--content-text-secondary)" }}>
            Enter your credentials
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium mb-1"
              style={{ color: "var(--content-text)" }}
              htmlFor="username"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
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
              className="block text-sm font-medium mb-1"
              style={{ color: "var(--content-text)" }}
              htmlFor="password"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
              style={{
                backgroundColor: "var(--content-bg)",
                borderColor: "var(--content-border)",
                color: "var(--content-text)",
                "--tw-ring-color": "var(--link-color)",
              } as React.CSSProperties}
            />
          </div>

          {error && (
            <div
              className="p-3 rounded-md text-sm border"
              style={{
                backgroundColor: "#fff1f0",
                borderColor: "#ffc2bc",
                color: "#cf222e",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 rounded-md text-sm font-medium transition-colors disabled:opacity-60"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-text)",
            }}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p
          className="mt-4 text-xs text-center"
          style={{ color: "var(--content-text-secondary)" }}
        >
          Default: admin / admin123
        </p>
      </div>
    </div>
  );
}
