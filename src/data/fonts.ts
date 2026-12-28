export interface FontOption {
  name: string;
  family: string;
  category: "Sans" | "Serif" | "Display" | "Mono";
  weights: number[];
}

export const LOGO_FONTS: FontOption[] = [
  {
    name: "Plus Jakarta Sans",
    family: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    category: "Sans",
    weights: [400, 500, 600, 700, 800],
  },
  {
    name: "Inter",
    family: "'Inter', system-ui, sans-serif",
    category: "Sans",
    weights: [300, 400, 500, 600, 700, 800],
  },
  {
    name: "Space Grotesk",
    family: "'Space Grotesk', system-ui, sans-serif",
    category: "Display",
    weights: [400, 500, 600, 700],
  },
  {
    name: "Playfair Display",
    family: "'Playfair Display', Georgia, serif",
    category: "Serif",
    weights: [400, 500, 600, 700, 800],
  },
  {
    name: "Cormorant Garamond",
    family: "'Cormorant Garamond', Georgia, serif",
    category: "Serif",
    weights: [400, 500, 600, 700],
  },
  {
    name: "Montserrat",
    family: "'Montserrat', system-ui, sans-serif",
    category: "Sans",
    weights: [400, 500, 600, 700, 800],
  },
  {
    name: "Outfit",
    family: "'Outfit', system-ui, sans-serif",
    category: "Display",
    weights: [400, 500, 600, 700, 800],
  },
  {
    name: "Syne",
    family: "'Syne', system-ui, sans-serif",
    category: "Display",
    weights: [500, 600, 700, 800],
  },
  {
    name: "DM Sans",
    family: "'DM Sans', system-ui, sans-serif",
    category: "Sans",
    weights: [400, 500, 700],
  },
  {
    name: "JetBrains Mono",
    family: "'JetBrains Mono', monospace",
    category: "Mono",
    weights: [400, 500, 700],
  },
];
