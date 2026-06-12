// Auto-discovered nav for the /app shell. A pipeline post-processor
// (`discover-app-nav`) scans `app/app/**/page.tsx` after the frontend
// agent finishes and overwrites this file with the actual list of
// pages the agent created. The scaffold ships a one-item default so
// the layout works even before discovery runs.

export type NavItem = { href: string; label: string };

export const NAV_ITEMS: NavItem[] = [
  { href: "/app", label: "Your orders" },
];

export const BRAND = "Hearth & Pine";
