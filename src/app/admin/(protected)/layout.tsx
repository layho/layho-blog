import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token");
  if (!token) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-full">
      {/* Admin Sidebar */}
      <aside
        className="w-56 shrink-0 flex flex-col min-h-full border-r"
        style={{
          backgroundColor: "var(--content-bg-secondary)",
          borderColor: "var(--content-border)",
        }}
      >
        <div className="p-4 border-b" style={{ borderColor: "var(--content-border)" }}>
          <Link
            href="/admin"
            className="font-semibold text-sm no-underline"
            style={{ color: "var(--content-text)" }}
          >
            Dashboard
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <Link
            href="/admin"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm no-underline transition-colors hover:bg-black/5 dark:hover:bg-white/5"
            style={{ color: "var(--content-text)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm0 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zm-.5 3h1v3.5H12v1H7.5V4.5z" />
            </svg>
            Overview
          </Link>
          <Link
            href="/admin/posts"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm no-underline transition-colors hover:bg-black/5 dark:hover:bg-white/5"
            style={{ color: "var(--content-text)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M2 2h5l2 2h5v10H2V2zm1 1v9h10V5H8.83L7.24 3H3z" />
            </svg>
            Posts
          </Link>
          <Link
            href="/admin/posts/new"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm no-underline transition-colors hover:bg-black/5 dark:hover:bg-white/5"
            style={{ color: "var(--content-text)" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 2a.75.75 0 01.75.75v4.5h4.5a.75.75 0 010 1.5h-4.5v4.5a.75.75 0 01-1.5 0v-4.5h-4.5a.75.75 0 010-1.5h4.5v-4.5A.75.75 0 018 2z" />
            </svg>
            New Post
          </Link>
        </nav>

        <div className="p-3 border-t" style={{ borderColor: "var(--content-border)" }}>
          <LogoutButton />
        </div>
      </aside>

      {/* Admin Content */}
      <div className="flex-1 min-h-full p-8" style={{ backgroundColor: "var(--content-bg)" }}>
        {children}
      </div>
    </div>
  );
}
