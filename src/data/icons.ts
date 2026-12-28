export interface VectorIconDef {
  id: string;
  name: string;
  category: string;
  tags: string[];
  /** SVG inner markup designed for a 0 0 100 100 viewBox using currentColor */
  svgContent: string;
}

export const VECTOR_ICONS: VectorIconDef[] = [
  // Technology & Geometric
  {
    id: "prism-forge",
    name: "Prism Cube",
    category: "Technology",
    tags: ["tech", "cube", "3d", "saas", "geometry"],
    svgContent: `
      <polygon points="50,8 88,29 88,71 50,92 12,71 12,29" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="50,8 88,29 50,50 12,29" fill="currentColor" opacity="0.9"/>
      <line x1="50" y1="50" x2="50" y2="92" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: "nexus-nodes",
    name: "Nexus Orbit",
    category: "Technology",
    tags: ["ai", "network", "nodes", "data", "cloud"],
    svgContent: `
      <circle cx="50" cy="50" r="14" fill="currentColor"/>
      <circle cx="50" cy="14" r="8" fill="currentColor"/>
      <circle cx="82" cy="68" r="8" fill="currentColor"/>
      <circle cx="18" cy="68" r="8" fill="currentColor"/>
      <line x1="50" y1="22" x2="50" y2="36" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
      <line x1="62" y1="57" x2="75" y2="64" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
      <line x1="38" y1="57" x2="25" y2="64" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
    `,
  },
  {
    id: "quantum-spark",
    name: "Quantum Spark",
    category: "Technology",
    tags: ["ai", "spark", "star", "innovation", "magic"],
    svgContent: `
      <path d="M50 6 C54 34, 66 46, 94 50 C66 54, 54 66, 50 94 C46 66, 34 54, 6 50 C34 46, 46 34, 50 6 Z" fill="currentColor"/>
      <circle cx="80" cy="20" r="6" fill="currentColor" opacity="0.7"/>
    `,
  },
  {
    id: "code-brackets",
    name: "Code Core",
    category: "Technology",
    tags: ["dev", "software", "code", "terminal"],
    svgContent: `
      <rect x="8" y="14" width="84" height="72" rx="16" fill="none" stroke="currentColor" stroke-width="7"/>
      <polyline points="36,36 22,50 36,64" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="64,36 78,50 64,64" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="55" y1="32" x2="45" y2="68" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: "circuit-chip",
    name: "Silicon Core",
    category: "Technology",
    tags: ["hardware", "ai", "chip", "processor"],
    svgContent: `
      <rect x="26" y="26" width="48" height="48" rx="10" fill="currentColor"/>
      <rect x="38" y="38" width="24" height="24" rx="4" fill="#ffffff" opacity="0.25"/>
      <path d="M38 10 V24 M62 10 V24 M38 76 V90 M62 76 V90 M10 38 H24 M10 62 H24 M76 38 H90 M76 62 H90" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: "wave-signal",
    name: "Pulse Wave",
    category: "Technology",
    tags: ["audio", "signal", "stream", "media"],
    svgContent: `
      <rect x="12" y="38" width="10" height="24" rx="5" fill="currentColor"/>
      <rect x="29" y="22" width="10" height="56" rx="5" fill="currentColor"/>
      <rect x="46" y="10" width="10" height="80" rx="5" fill="currentColor"/>
      <rect x="63" y="26" width="10" height="48" rx="5" fill="currentColor"/>
      <rect x="80" y="40" width="10" height="20" rx="5" fill="currentColor"/>
    `,
  },

  // Abstract & Geometry
  {
    id: "infinity-loop",
    name: "Mobius Loop",
    category: "Abstract",
    tags: ["loop", "infinity", "flow", "modern"],
    svgContent: `
      <path d="M28 68 C14 68 8 58 8 50 C8 42 14 32 28 32 C42 32 58 68 72 68 C86 68 92 58 92 50 C92 42 86 32 72 32 C58 32 42 68 28 68 Z" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: "layered-wings",
    name: "Aero Layers",
    category: "Abstract",
    tags: ["wings", "layers", "stack", "growth"],
    svgContent: `
      <path d="M12 28 L50 12 L88 28 L50 44 Z" fill="currentColor"/>
      <path d="M12 50 L50 66 L88 50" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M12 72 L50 88 L88 72" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>
    `,
  },
  {
    id: "spiral-vortex",
    name: "Vortex Mark",
    category: "Abstract",
    tags: ["swirl", "motion", "studio", "creative"],
    svgContent: `
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="8" stroke-dasharray="60 22" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" stroke-width="8" stroke-dasharray="42 18" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="8" fill="currentColor"/>
    `,
  },
  {
    id: "split-monolith",
    name: "Split Monolith",
    category: "Abstract",
    tags: ["minimal", "arch", "monolith", "design"],
    svgContent: `
      <path d="M20 84 V44 C20 26 32 14 48 14 V84 Z" fill="currentColor"/>
      <path d="M56 14 C72 14 82 26 82 44 V84 H56 Z" fill="currentColor" opacity="0.45"/>
    `,
  },
  {
    id: "orbital-ring",
    name: "Orbital Ring",
    category: "Abstract",
    tags: ["planet", "orbit", "space", "future"],
    svgContent: `
      <circle cx="50" cy="50" r="22" fill="currentColor"/>
      <ellipse cx="50" cy="50" rx="44" ry="15" transform="rotate(-28 50 50)" fill="none" stroke="currentColor" stroke-width="6"/>
    `,
  },

  // Business & Finance
  {
    id: "apex-mountain",
    name: "Apex Peak",
    category: "Business",
    tags: ["summit", "peak", "growth", "consulting"],
    svgContent: `
      <polygon points="8,82 42,20 62,56 72,40 92,82" fill="currentColor"/>
      <polygon points="42,20 53,40 42,46 31,40" fill="#ffffff" opacity="0.35"/>
    `,
  },
  {
    id: "growth-bars",
    name: "Ascend Chart",
    category: "Finance",
    tags: ["finance", "analytics", "bars", "growth"],
    svgContent: `
      <rect x="14" y="54" width="16" height="32" rx="4" fill="currentColor" opacity="0.5"/>
      <rect x="42" y="36" width="16" height="50" rx="4" fill="currentColor" opacity="0.75"/>
      <rect x="70" y="14" width="16" height="72" rx="4" fill="currentColor"/>
    `,
  },
  {
    id: "shield-vault",
    name: "Aegis Shield",
    category: "Finance",
    tags: ["security", "trust", "shield", "bank"],
    svgContent: `
      <path d="M50 8 L84 22 V48 C84 70 68 84 50 92 C32 84 16 70 16 48 V22 Z" fill="currentColor"/>
      <polyline points="36,50 46,60 66,38" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: "pillar-columns",
    name: "Ionic Pillars",
    category: "Business",
    tags: ["law", "corporate", "bank", "heritage"],
    svgContent: `
      <polygon points="50,10 88,28 12,28" fill="currentColor"/>
      <rect x="20" y="34" width="12" height="40" rx="2" fill="currentColor"/>
      <rect x="44" y="34" width="12" height="40" rx="2" fill="currentColor"/>
      <rect x="68" y="34" width="12" height="40" rx="2" fill="currentColor"/>
      <rect x="12" y="80" width="76" height="8" rx="3" fill="currentColor"/>
    `,
  },
  {
    id: "compass-north",
    name: "True Compass",
    category: "Business",
    tags: ["strategy", "navigation", "travel", "direction"],
    svgContent: `
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="6"/>
      <polygon points="50,18 62,50 50,44 38,50" fill="currentColor"/>
      <polygon points="50,82 62,50 50,56 38,50" fill="currentColor" opacity="0.4"/>
    `,
  },

  // Fashion, Luxury & Beauty
  {
    id: "crown-atelier",
    name: "Royal Crown",
    category: "Luxury",
    tags: ["crown", "luxury", "fashion", "boutique"],
    svgContent: `
      <path d="M14 74 L22 30 L40 50 L50 22 L60 50 L78 30 L86 74 Z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
      <rect x="16" y="80" width="68" height="8" rx="4" fill="currentColor"/>
    `,
  },
  {
    id: "diamond-facet",
    name: "Cut Diamond",
    category: "Luxury",
    tags: ["gem", "jewelry", "luxury", "beauty"],
    svgContent: `
      <polygon points="26,18 74,18 92,40 50,86 8,40" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
      <line x1="8" y1="40" x2="92" y2="40" stroke="currentColor" stroke-width="5"/>
      <polyline points="26,18 38,40 50,86 62,40 74,18" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
    `,
  },
  {
    id: "lotus-bloom",
    name: "Lotus Petal",
    category: "Beauty",
    tags: ["spa", "wellness", "beauty", "floral"],
    svgContent: `
      <path d="M50 14 C62 32, 62 58, 50 76 C38 58, 38 32, 50 14 Z" fill="currentColor"/>
      <path d="M50 76 C28 68, 16 48, 22 28 C36 36, 46 54, 50 76 Z" fill="currentColor" opacity="0.72"/>
      <path d="M50 76 C72 68, 84 48, 78 28 C64 36, 54 54, 50 76 Z" fill="currentColor" opacity="0.72"/>
      <path d="M12 68 Q50 92 88 68" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: "hanger-studio",
    name: "Atelier Hanger",
    category: "Fashion",
    tags: ["apparel", "clothing", "fashion", "tailor"],
    svgContent: `
      <path d="M50 26 C50 18 58 14 62 20 C65 25 58 30 50 34 L12 64 C8 67 10 74 16 74 H84 C90 74 92 67 88 64 Z" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: "mirror-frame",
    name: "Maison Crest",
    category: "Fashion",
    tags: ["crest", "maison", "elegant", "monogram"],
    svgContent: `
      <rect x="24" y="14" width="52" height="72" rx="26" fill="none" stroke="currentColor" stroke-width="6"/>
      <rect x="34" y="24" width="32" height="52" rx="16" fill="none" stroke="currentColor" stroke-width="3" opacity="0.6"/>
    `,
  },

  // Food & Restaurants
  {
    id: "coffee-roast",
    name: "Roast Cup",
    category: "Food",
    tags: ["coffee", "cafe", "espresso", "bistro"],
    svgContent: `
      <path d="M22 42 H70 V62 C70 76 59 86 46 86 C33 86 22 76 22 62 Z" fill="currentColor"/>
      <path d="M70 48 H78 C84 48 88 52 88 58 C88 64 84 68 78 68 H70" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
      <path d="M36 28 C34 22 40 18 38 12 M48 28 C46 22 52 18 50 12 M60 28 C58 22 64 18 62 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: "culinary-cloche",
    name: "Bistro Cloche",
    category: "Food",
    tags: ["restaurant", "dining", "chef", "kitchen"],
    svgContent: `
      <circle cx="50" cy="24" r="6" fill="currentColor"/>
      <path d="M16 68 C16 44 31 30 50 30 C69 30 84 44 84 68 Z" fill="currentColor"/>
      <rect x="10" y="74" width="80" height="8" rx="4" fill="currentColor"/>
    `,
  },
  {
    id: "leaf-organic",
    name: "Botanic Leaf",
    category: "Food",
    tags: ["organic", "vegan", "fresh", "nature", "eco"],
    svgContent: `
      <path d="M20 78 C20 36 46 14 84 16 C86 54 64 80 20 78 Z" fill="currentColor"/>
      <path d="M18 82 L64 36" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: "flame-hearth",
    name: "Hearth Flame",
    category: "Food",
    tags: ["grill", "bakery", "energy", "fire"],
    svgContent: `
      <path d="M52 10 C68 28 80 44 76 64 C73 80 62 90 50 90 C34 90 22 76 24 58 C26 42 38 34 44 26 C46 36 52 38 56 32 C54 24 52 18 52 10 Z" fill="currentColor"/>
    `,
  },

  // Gaming & Esports
  {
    id: "cyber-falcon",
    name: "Cyber Falcon",
    category: "Gaming",
    tags: ["esports", "bird", "wings", "team"],
    svgContent: `
      <polygon points="10,24 44,36 50,18 56,36 90,24 68,54 82,74 50,62 18,74 32,54" fill="currentColor"/>
    `,
  },
  {
    id: "gamepad-pro",
    name: "Arcade Pad",
    category: "Gaming",
    tags: ["controller", "gaming", "stream", "play"],
    svgContent: `
      <path d="M26 32 H74 C86 32 92 44 90 60 C88 72 80 76 74 70 L64 58 H36 L26 70 C20 76 12 72 10 60 C8 44 14 32 26 32 Z" fill="currentColor"/>
      <path d="M28 48 H40 M34 42 V54" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="66" cy="45" r="4" fill="#ffffff"/>
      <circle cx="74" cy="53" r="4" fill="#ffffff"/>
    `,
  },
  {
    id: "lightning-bolt",
    name: "Volt Strike",
    category: "Gaming",
    tags: ["power", "fast", "electric", "energy"],
    svgContent: `
      <polygon points="56,8 20,54 46,54 40,92 80,44 54,44" fill="currentColor"/>
    `,
  },

  // Education & Knowledge
  {
    id: "open-book",
    name: "Scholar Book",
    category: "Education",
    tags: ["academy", "learning", "library", "school"],
    svgContent: `
      <path d="M12 24 C28 20 42 24 50 32 C58 24 72 20 88 24 V74 C72 70 58 74 50 82 C42 74 28 70 12 74 Z" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
      <line x1="50" y1="32" x2="50" y2="82" stroke="currentColor" stroke-width="6"/>
    `,
  },
  {
    id: "mortar-cap",
    name: "Academy Cap",
    category: "Education",
    tags: ["university", "degree", "edtech", "study"],
    svgContent: `
      <polygon points="50,18 92,38 50,58 8,38" fill="currentColor"/>
      <path d="M26 48 V68 C26 76 38 82 50 82 C62 82 74 76 74 68 V48" fill="none" stroke="currentColor" stroke-width="6"/>
      <line x1="86" y1="42" x2="86" y2="70" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: "lightbulb-idea",
    name: "Bright Idea",
    category: "Education",
    tags: ["creative", "think", "mind", "workshop"],
    svgContent: `
      <path d="M50 12 C32 12 22 24 22 40 C22 52 30 58 34 68 H66 C70 58 78 52 78 40 C78 24 68 12 50 12 Z" fill="currentColor"/>
      <rect x="38" y="74" width="24" height="6" rx="3" fill="currentColor"/>
      <rect x="42" y="84" width="16" height="6" rx="3" fill="currentColor"/>
    `,
  },

  // Healthcare & Fitness
  {
    id: "medical-pulse",
    name: "Vital Heart",
    category: "Healthcare",
    tags: ["health", "clinic", "care", "medical"],
    svgContent: `
      <path d="M50 84 C50 84 12 60 12 34 C12 20 23 12 34 12 C42 12 47 17 50 22 C53 17 58 12 66 12 C77 12 88 20 88 34 C88 60 50 84 50 84 Z" fill="currentColor"/>
      <polyline points="26,46 38,46 44,34 52,58 58,46 74,46" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: "cross-care",
    name: "Med Cross",
    category: "Healthcare",
    tags: ["pharmacy", "hospital", "care", "plus"],
    svgContent: `
      <rect x="36" y="14" width="28" height="72" rx="8" fill="currentColor"/>
      <rect x="14" y="36" width="72" height="28" rx="8" fill="currentColor"/>
    `,
  },
  {
    id: "dumbbell-fit",
    name: "Iron Pulse",
    category: "Fitness",
    tags: ["gym", "sports", "training", "strength"],
    svgContent: `
      <rect x="10" y="32" width="12" height="36" rx="4" fill="currentColor"/>
      <rect x="25" y="24" width="12" height="52" rx="4" fill="currentColor"/>
      <rect x="37" y="44" width="26" height="12" fill="currentColor"/>
      <rect x="63" y="24" width="12" height="52" rx="4" fill="currentColor"/>
      <rect x="78" y="32" width="12" height="36" rx="4" fill="currentColor"/>
    `,
  },
  {
    id: "sprint-wing",
    name: "Stride Wing",
    category: "Sports",
    tags: ["run", "athletic", "speed", "sport"],
    svgContent: `
      <path d="M12 66 L54 22 L88 22 L48 66 Z" fill="currentColor"/>
      <path d="M26 78 L60 44 L86 44 L54 78 Z" fill="currentColor" opacity="0.6"/>
    `,
  },

  // Real Estate, Travel & Photography
  {
    id: "arch-home",
    name: "Modern Roof",
    category: "Real Estate",
    tags: ["architecture", "property", "home", "build"],
    svgContent: `
      <polygon points="50,14 90,48 78,48 78,84 22,84 22,48 10,48" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>
      <rect x="42" y="56" width="16" height="28" rx="2" fill="currentColor"/>
    `,
  },
  {
    id: "skyline-towers",
    name: "Metro Skyline",
    category: "Real Estate",
    tags: ["city", "urban", "condo", "commercial"],
    svgContent: `
      <rect x="14" y="42" width="20" height="44" rx="2" fill="currentColor" opacity="0.7"/>
      <rect x="38" y="16" width="24" height="70" rx="2" fill="currentColor"/>
      <rect x="66" y="32" width="20" height="54" rx="2" fill="currentColor" opacity="0.85"/>
    `,
  },
  {
    id: "camera-aperture",
    name: "Lens Aperture",
    category: "Photography",
    tags: ["camera", "photo", "film", "studio"],
    svgContent: `
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="6"/>
      <circle cx="50" cy="50" r="14" fill="none" stroke="currentColor" stroke-width="5"/>
      <path d="M50 12 L64 42 M88 50 L58 64 M50 88 L36 58 M12 50 L42 36" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: "viewfinder-frame",
    name: "Frame Focus",
    category: "Photography",
    tags: ["focus", "video", "cinema", "lens"],
    svgContent: `
      <path d="M16 34 V16 H34 M66 16 H84 V34 M84 66 V84 H66 M34 84 H16 V66" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="50" cy="50" r="16" fill="currentColor"/>
    `,
  },
  {
    id: "aero-plane",
    name: "Horizon Jet",
    category: "Travel",
    tags: ["flight", "travel", "airline", "global"],
    svgContent: `
      <path d="M88 14 L12 46 L42 56 L52 86 L88 14 Z" fill="currentColor"/>
      <line x1="42" y1="56" x2="88" y2="14" stroke="#ffffff" stroke-width="4"/>
    `,
  },
  {
    id: "globe-meridian",
    name: "Global Grid",
    category: "Travel",
    tags: ["world", "earth", "international", "logistics"],
    svgContent: `
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="6"/>
      <ellipse cx="50" cy="50" rx="18" ry="38" fill="none" stroke="currentColor" stroke-width="5"/>
      <line x1="12" y1="50" x2="88" y2="50" stroke="currentColor" stroke-width="5"/>
      <line x1="18" y1="32" x2="82" y2="32" stroke="currentColor" stroke-width="4"/>
      <line x1="18" y1="68" x2="82" y2="68" stroke="currentColor" stroke-width="4"/>
    `,
  },
  {
    id: "signature-quill",
    name: "Creator Nib",
    category: "Personal branding",
    tags: ["writer", "design", "pen", "creative"],
    svgContent: `
      <path d="M50 10 L76 46 L62 84 H38 L24 46 Z" fill="currentColor"/>
      <line x1="50" y1="10" x2="50" y2="50" stroke="#ffffff" stroke-width="5"/>
      <circle cx="50" cy="52" r="6" fill="#ffffff"/>
    `,
  },
];

export const ICON_CATEGORIES = [
  "All",
  ...Array.from(new Set(VECTOR_ICONS.map((i) => i.category))),
];

export function getIconById(id: string): VectorIconDef | undefined {
  return VECTOR_ICONS.find((icon) => icon.id === id);
}
