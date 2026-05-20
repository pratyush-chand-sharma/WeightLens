export const Colors = {
  // Background system
  bg: {
    primary:   "#0A0A0F",     // Deep dark
    secondary: "#13131A",     // Card background
    tertiary:  "#1C1C27",     // Elevated surface
    overlay:   "rgba(0,0,0,0.7)",
  },
  // Accent colors (each property has a color)
  weight: {
    primary:   "#6C63FF",     // Purple — weight
    secondary: "#8B83FF",
    glow:      "rgba(108,99,255,0.3)",
    light:     "rgba(108,99,255,0.12)",
  },
  volume: {
    primary:   "#00D4AA",     // Teal — volume
    secondary: "#26E0BC",
    glow:      "rgba(0,212,170,0.3)",
    light:     "rgba(0,212,170,0.12)",
  },
  density: {
    primary:   "#FF6B6B",     // Coral — density
    secondary: "#FF8E8E",
    glow:      "rgba(255,107,107,0.3)",
    light:     "rgba(255,107,107,0.12)",
  },
  // Text
  text: {
    primary:   "#F0F0FF",
    secondary: "#9B9BAA",
    tertiary:  "#5A5A6E",
    inverse:   "#0A0A0F",
  },
  // Status
  success:  "#00D4AA",
  warning:  "#FFB347",
  error:    "#FF6B6B",
  info:     "#6C63FF",
  // Borders
  border: {
    subtle:  "rgba(255,255,255,0.06)",
    medium:  "rgba(255,255,255,0.12)",
    strong:  "rgba(255,255,255,0.20)",
  },
};

export const Gradients = {
  weight:  ["#6C63FF", "#4A43CC"] as const,
  volume:  ["#00D4AA", "#00A882"] as const,
  density: ["#FF6B6B", "#CC4444"] as const,
  card:    ["#13131A", "#1C1C27"] as const,
  dark:    ["#0A0A0F", "#13131A"] as const,
};
