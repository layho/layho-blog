"use client";

import Link from "next/link";
import { useState } from "react";

export default function SidebarNav() {
  const [homeHovered, setHomeHovered] = useState(false);
  const [adminHovered, setAdminHovered] = useState(false);

  return (
    <>
      <nav className="flex-1 p-3 space-y-1">
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm no-underline transition-colors"
          style={{
            color: "var(--sidebar-text)",
            backgroundColor: homeHovered ? "var(--sidebar-hover)" : "transparent",
          }}
          onMouseEnter={() => setHomeHovered(true)}
          onMouseLeave={() => setHomeHovered(false)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M6 .278a.768.768 0 01.08.858 1.75 1.75 0 01-.284.396.768.768 0 01.606.95 1.75 1.75 0 01-.354.626.768.768 0 01-.144.777 1.75 1.75 0 01-.146-.062.768.768 0 01-.028-.964 1.75 1.75 0 01-.177-.741.768.768 0 01.447-.656zM12 6.5a.5.5 0 110-1 .5.5 0 010 1zM8 1v1H1V1h7zM8 14v1H1v-1h7zM15 8v1H8V8h7zM15 6v1h-2V6h2zM8 6v1H1V6h7z" />
          </svg>
          Home
        </Link>
      </nav>

      <div
        className="p-3 border-t text-xs"
        style={{
          borderColor: "var(--sidebar-border)",
          color: "var(--sidebar-text)",
        }}
      >
        <Link
          href="/admin"
          className="flex items-center gap-2 px-3 py-2 rounded-md no-underline"
          style={{
            color: "var(--sidebar-text)",
            backgroundColor: adminHovered ? "var(--sidebar-hover)" : "transparent",
          }}
          onMouseEnter={() => setAdminHovered(true)}
          onMouseLeave={() => setAdminHovered(false)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 8a3 3 0 100-6 3 3 0 000 6zm0 1c-2.67 0-8 1.34-8 4v1h16v-1c0-2.66-5.33-4-8-4z" />
          </svg>
          Admin
        </Link>
      </div>
    </>
  );
}
