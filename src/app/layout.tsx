import type { Metadata } from "next";
import Link from "next/link";
import SidebarNav from "@/components/SidebarNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Layho Blog",
  description: "A personal blog about technology and life",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex">
        {/* Sidebar */}
        <aside
          className="w-60 shrink-0 flex flex-col min-h-full"
          style={{ backgroundColor: "var(--sidebar-bg)" }}
        >
          <div className="p-4 border-b" style={{ borderColor: "var(--sidebar-border)" }}>
            <Link
              href="/"
              className="flex items-center gap-2 no-underline"
              style={{ color: "var(--sidebar-text-active)" }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="font-semibold text-base">Layho Blog</span>
            </Link>
          </div>

          <SidebarNav />
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-full overflow-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
