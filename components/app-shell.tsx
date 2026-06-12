"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { signOut } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";
import type { SessionContext } from "@/lib/server/auth-utils";

/**
 * Generic /app chrome — sidebar nav, header, sign-out.
 *
 * The agent OVERWRITES navItems / brand for their domain in this file
 * OR creates a sibling component. Either way the layout.tsx server
 * component stays untouched so the auth guard keeps firing.
 *
 * If you want a different chrome (e.g. top nav, command palette),
 * replace this file. The layout passes session.user.id + .email so
 * you can show the signed-in user's identity.
 */
const DEFAULT_NAV: Array<{ href: string; label: string }> = [
  { href: "/app", label: "Dashboard" },
];

export function AppShell({
  children,
  session,
  navItems = DEFAULT_NAV,
  brand = "App",
}: {
  children: ReactNode;
  session: SessionContext;
  navItems?: Array<{ href: string; label: string }>;
  brand?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function onSignOut() {
    setSigningOut(true);
    await signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card md:flex">
        <div className="flex h-14 items-center border-b border-border px-5">
          <span className="font-display text-base font-semibold text-foreground">{brand}</span>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/app" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-3 space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="truncate" title={session.email}>{session.email}</span>
            <ThemeToggle variant="icon" />
          </div>
          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            className="w-full rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-60"
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background px-4 md:px-6">
          <div className="flex items-center gap-3 md:hidden">
            <span className="font-display text-base font-semibold">{brand}</span>
          </div>
          <nav className="flex items-center gap-1 md:hidden">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/app" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium",
                    active ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle variant="icon" />
            <button
              type="button"
              onClick={onSignOut}
              disabled={signingOut}
              className="md:hidden rounded-md border border-border px-3 py-1 text-xs text-foreground"
            >
              {signingOut ? "…" : "Sign out"}
            </button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
