// Product art tones. Each product stores a tone key; the ProductArt tile
// renders a layered CSS gradient from it. Fixed hex values on purpose: the
// tiles behave like product photography and stay identical in light and
// dark themes.

export type ToneKey = "ember" | "clay" | "moss" | "pine" | "oat" | "dusk";

export type Tone = {
  /** Gradient start (top-left). */
  from: string;
  /** Gradient end (bottom-right). */
  to: string;
  /** Radial glow color. */
  glow: string;
  /** Foreground ink for text set on the tile. */
  ink: string;
  /** Softer ink for secondary text on the tile. */
  inkSoft: string;
};

export const TONES: Record<ToneKey, Tone> = {
  ember: {
    from: "#b4543a",
    to: "#6e2a1a",
    glow: "#e8956a",
    ink: "#fdf3e7",
    inkSoft: "rgba(253, 243, 231, 0.72)",
  },
  clay: {
    from: "#c08055",
    to: "#7c4a32",
    glow: "#ecc39a",
    ink: "#fdf6ec",
    inkSoft: "rgba(253, 246, 236, 0.72)",
  },
  moss: {
    from: "#71815c",
    to: "#3e4c33",
    glow: "#b3c194",
    ink: "#f4f6ea",
    inkSoft: "rgba(244, 246, 234, 0.72)",
  },
  pine: {
    from: "#3f5d50",
    to: "#1f342b",
    glow: "#86ab97",
    ink: "#eef5ef",
    inkSoft: "rgba(238, 245, 239, 0.72)",
  },
  oat: {
    from: "#e0d0b2",
    to: "#b09467",
    glow: "#f6ecd8",
    ink: "#3d2f1c",
    inkSoft: "rgba(61, 47, 28, 0.7)",
  },
  dusk: {
    from: "#7c687f",
    to: "#453650",
    glow: "#bda4bd",
    ink: "#f6f0f6",
    inkSoft: "rgba(246, 240, 246, 0.72)",
  },
};

export function resolveTone(key: string): Tone {
  return TONES[(key as ToneKey) in TONES ? (key as ToneKey) : "pine"];
}
