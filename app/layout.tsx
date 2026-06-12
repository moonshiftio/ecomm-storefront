import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { FONT_PAIRINGS } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { BuiltWithMoonshift } from "@/components/built-with-moonshift";
import { CartProvider } from "@/components/store/cart-context";

export const metadata: Metadata = {
  title: {
    default: "Hearth & Pine | Home goods for slow evenings",
    template: "%s | Hearth & Pine",
  },
  description:
    "Hand-poured candles, woven throws, and small-batch ceramics from a workshop in the Green Mountains.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Bridge family-specific CSS vars (e.g. --font-inter, --font-space-grotesk)
  // exposed by next/font's className-scope to ROLE-specific vars
  // (--font-display / --font-body / --font-mono) the rest of the app uses
  // through Tailwind's font-display / font-body / font-mono utilities.
  // Hearth & Pine ships the "editorial-warm" pairing: Fraunces display over
  // Inter body. Warm, chiseled, and nothing like a dashboard.
  const fonts = FONT_PAIRINGS["editorial-warm"];
  const roleVars = {
    "--font-display": fonts.displayVar,
    "--font-body": fonts.bodyVar,
    "--font-mono": fonts.monoVar,
  } as CSSProperties;
  return (
    <html lang="en" className={fonts.className} style={roleVars} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-body text-foreground antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
          Skip to content
        </a>
        <ThemeProvider>
          {/* Page owns its own <header>/<main>/<footer> structure.
              Layout used to wrap children in <main id="main"> which created
              a nested-main HTML invariant violation (page.tsx already renders
              one), and browsers silently dropped the page's sibling <header>
              and <footer> elements because they ended up inside layout's
              <main>. Children render directly so the page's semantic regions
              survive the DOM. */}
          <CartProvider>
            {children}
          </CartProvider>
          <BuiltWithMoonshift />
        </ThemeProvider>
      </body>
    </html>
  );
}
