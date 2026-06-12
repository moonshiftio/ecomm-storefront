// The Hearth & Pine product tile: a layered gradient that stands in for
// product photography. Server-safe (no client JS). The glow, grain lines,
// and serif monogram are the template's recurring visual motif.

import { cn } from "@/lib/utils";
import { resolveTone } from "@/lib/store/tones";

type ProductArtProps = {
  name: string;
  tone: string;
  className?: string;
  /** Show the product name caption inside the tile (default true). */
  caption?: boolean;
  /** Monogram size utility, e.g. "text-6xl". */
  monogramClassName?: string;
  /** Shifts the glow so gallery thumbnails of one product read differently. */
  variant?: 0 | 1 | 2 | 3;
};

const GLOW_POSITIONS = ["78% 18%", "20% 24%", "82% 80%", "28% 78%"] as const;

function monogramOf(name: string): string {
  const words = name.split(" ").filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2);
  return `${words[0][0]}${words[1][0]}`;
}

export function ProductArt({
  name,
  tone,
  className,
  caption = true,
  monogramClassName = "text-6xl",
  variant = 0,
}: ProductArtProps) {
  const t = resolveTone(tone);
  const glowAt = GLOW_POSITIONS[variant];

  return (
    <div
      aria-hidden="true"
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{
        backgroundImage: [
          `radial-gradient(120% 90% at ${glowAt}, ${t.glow}55 0%, transparent 55%)`,
          `linear-gradient(160deg, ${t.from} 0%, ${t.to} 100%)`,
        ].join(", "),
      }}
    >
      {/* Grain lines: a faint woven texture so the tile reads as material, not flat color. */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.9) 0px, rgba(255,255,255,0.9) 1px, transparent 1px, transparent 7px)",
        }}
      />
      <span
        className={cn("select-none font-display italic leading-none tracking-tight", monogramClassName)}
        style={{ color: t.ink, opacity: 0.92 }}
      >
        {monogramOf(name)}
      </span>
      {caption ? (
        <span
          className="absolute bottom-3 left-4 right-4 truncate text-[0.65rem] font-medium uppercase tracking-[0.22em]"
          style={{ color: t.inkSoft }}
        >
          {name}
        </span>
      ) : null}
    </div>
  );
}
