import { VECTOR_ICONS } from "@/data/icons";
import {
  GeneratedConcept,
  GenerationRequest,
  GenerationResponse,
  LogoElement,
  LogoStyle,
} from "@/types/logo";
import { createId, isDarkColor } from "./utilities";

/**
 * Modular AI Logo Generation Service.
 *
 * Integration point:
 * Set `NEXT_PUBLIC_ENABLE_EXTERNAL_AI=true` and configure `LOGO_AI_API_KEY`
 * in `.env.local` so `/api/generate` calls your external LLM/SVG/image model.
 * When no external API key is configured, the service runs in transparent
 * local demo mode using curated SVG compositions.
 */

interface StylePreset {
  fontFamily: string;
  fontWeight: number;
  letterSpacing: number;
  uppercase: boolean;
  subFontFamily: string;
}

const STYLE_PRESETS: Record<LogoStyle, StylePreset> = {
  Minimalist: {
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: 6,
    uppercase: true,
    subFontFamily: "'Inter', system-ui, sans-serif",
  },
  Modern: {
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    fontWeight: 800,
    letterSpacing: 1,
    uppercase: false,
    subFontFamily: "'Inter', system-ui, sans-serif",
  },
  Luxury: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 600,
    letterSpacing: 8,
    uppercase: true,
    subFontFamily: "'Montserrat', system-ui, sans-serif",
  },
  Vintage: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 700,
    letterSpacing: 4,
    uppercase: true,
    subFontFamily: "'Montserrat', system-ui, sans-serif",
  },
  Geometric: {
    fontFamily: "'Space Grotesk', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: 5,
    uppercase: true,
    subFontFamily: "'Inter', system-ui, sans-serif",
  },
  Abstract: {
    fontFamily: "'Syne', system-ui, sans-serif",
    fontWeight: 800,
    letterSpacing: 3,
    uppercase: true,
    subFontFamily: "'Space Grotesk', system-ui, sans-serif",
  },
  Playful: {
    fontFamily: "'Outfit', system-ui, sans-serif",
    fontWeight: 800,
    letterSpacing: 1,
    uppercase: false,
    subFontFamily: "'DM Sans', system-ui, sans-serif",
  },
  Corporate: {
    fontFamily: "'Montserrat', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: 4,
    uppercase: true,
    subFontFamily: "'Inter', system-ui, sans-serif",
  },
  Elegant: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontWeight: 600,
    letterSpacing: 7,
    uppercase: true,
    subFontFamily: "'Montserrat', system-ui, sans-serif",
  },
  Futuristic: {
    fontFamily: "'Space Grotesk', system-ui, sans-serif",
    fontWeight: 700,
    letterSpacing: 6,
    uppercase: true,
    subFontFamily: "'JetBrains Mono', monospace",
  },
};

function selectMatchingIcons(industry: string, description: string): string[] {
  const query = `${industry} ${description}`.toLowerCase();
  const scored = VECTOR_ICONS.map((icon) => {
    let score = 0;
    if (icon.category.toLowerCase().includes(industry.toLowerCase())) score += 5;
    for (const tag of icon.tags) {
      if (query.includes(tag)) score += 3;
    }
    if (query.includes(icon.name.toLowerCase())) score += 4;
    return { id: icon.id, score };
  })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.id);

  // Ensure diverse fallback icons
  const unique = Array.from(new Set([...scored.slice(0, 6), "prism-forge", "quantum-spark", "apex-mountain", "orbital-ring"]));
  return unique.slice(0, 6);
}

export function buildDemoConcepts(req: GenerationRequest): GenerationResponse {
  const cleanName = req.brandName.trim() || "LOGOFORGE";
  const stylePreset = STYLE_PRESETS[req.style] || STYLE_PRESETS.Modern;
  const formattedName = stylePreset.uppercase ? cleanName.toUpperCase() : cleanName;
  const taglineText = (req.tagline?.trim() || req.industry || "BRAND STUDIO").toUpperCase();
  const icons = selectMatchingIcons(req.industry, req.description);

  const primaryInput = req.preferredColors[0] || "#4F46E5";
  const accentInput = req.preferredColors[1] || "#0F172A";

  const colorSchemes = [
    {
      name: "Studio Light",
      primary: "#0F172A",
      accent: primaryInput,
      background: "#FFFFFF",
    },
    {
      name: "Midnight Contrast",
      primary: "#F8FAFC",
      accent: primaryInput === "#0F172A" ? "#818CF8" : primaryInput,
      background: "#0B1120",
    },
    {
      name: "Primary Focus",
      primary: primaryInput,
      accent: accentInput,
      background: "#F8FAFC",
    },
    {
      name: "Inverted Badge",
      primary: "#FFFFFF",
      accent: "#E2E8F0",
      background: primaryInput,
    },
    {
      name: "Warm Editorial",
      primary: "#1C1917",
      accent: accentInput === "#0F172A" ? "#C2410C" : accentInput,
      background: "#FFFBF7",
    },
    {
      name: "Deep Slate",
      primary: "#F1F5F9",
      accent: "#38BDF8",
      background: "#0F172A",
    },
  ];

  const now = new Date().toISOString();

  const layoutBuilders: Array<{
    title: string;
    rationale: string;
    build: (iconId: string, scheme: (typeof colorSchemes)[number]) => LogoElement[];
  }> = [
    {
      title: "Stacked Emblem Lockup",
      rationale: `${req.style} vertical lockup balancing a framed ${req.industry} mark above bold brand typography.`,
      build: (iconId, scheme) => [
        {
          id: createId("shape"),
          type: "shape",
          name: "Emblem Frame",
          shapeKind: "rounded-rect",
          x: 250,
          y: 180,
          width: 118,
          height: 118,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fill: isDarkColor(scheme.background) ? "#1E293B" : "#F1F5F9",
          stroke: scheme.accent,
          strokeWidth: 3,
          borderRadius: 26,
        },
        {
          id: createId("icon"),
          type: "icon",
          name: "Primary Symbol",
          iconId,
          x: 250,
          y: 180,
          width: 72,
          height: 72,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          color: scheme.accent,
        },
        {
          id: createId("text"),
          type: "text",
          name: "Brand Name",
          text: formattedName,
          x: 250,
          y: 298,
          width: 340,
          height: 48,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fontFamily: stylePreset.fontFamily,
          fontSize: cleanName.length > 12 ? 30 : 38,
          fontWeight: stylePreset.fontWeight,
          letterSpacing: stylePreset.letterSpacing,
          color: scheme.primary,
          textAlign: "center",
        },
        {
          id: createId("text"),
          type: "text",
          name: "Tagline",
          text: taglineText,
          x: 250,
          y: 340,
          width: 280,
          height: 20,
          rotation: 0,
          opacity: 0.78,
          visible: true,
          locked: false,
          fontFamily: stylePreset.subFontFamily,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: 4,
          color: scheme.accent,
          textAlign: "center",
        },
      ],
    },
    {
      title: "Horizontal Wordmark",
      rationale: `Wide web-ready header lockup suited for ${req.targetAudience || "modern digital products"}.`,
      build: (iconId, scheme) => [
        {
          id: createId("icon"),
          type: "icon",
          name: "Side Icon",
          iconId,
          x: 112,
          y: 250,
          width: 82,
          height: 82,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          color: scheme.accent,
        },
        {
          id: createId("text"),
          type: "text",
          name: "Brand Name",
          text: formattedName,
          x: 292,
          y: 238,
          width: 240,
          height: 44,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fontFamily: stylePreset.fontFamily,
          fontSize: cleanName.length > 11 ? 28 : 36,
          fontWeight: stylePreset.fontWeight,
          letterSpacing: Math.max(1, stylePreset.letterSpacing - 2),
          color: scheme.primary,
          textAlign: "left",
        },
        {
          id: createId("text"),
          type: "text",
          name: "Tagline",
          text: taglineText,
          x: 292,
          y: 274,
          width: 240,
          height: 20,
          rotation: 0,
          opacity: 0.75,
          visible: true,
          locked: false,
          fontFamily: stylePreset.subFontFamily,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: 3,
          color: scheme.accent,
          textAlign: "left",
        },
      ],
    },
    {
      title: "Enclosed Circular Seal",
      rationale: "Timeless badge composition ideal for packaging, merchandise, and social avatars.",
      build: (iconId, scheme) => [
        {
          id: createId("shape"),
          type: "shape",
          name: "Outer Ring",
          shapeKind: "ring",
          x: 250,
          y: 250,
          width: 300,
          height: 300,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fill: "none",
          stroke: scheme.accent,
          strokeWidth: 5,
        },
        {
          id: createId("icon"),
          type: "icon",
          name: "Center Emblem",
          iconId,
          x: 250,
          y: 184,
          width: 78,
          height: 78,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          color: scheme.accent,
        },
        {
          id: createId("text"),
          type: "text",
          name: "Brand Name",
          text: formattedName,
          x: 250,
          y: 272,
          width: 240,
          height: 40,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fontFamily: stylePreset.fontFamily,
          fontSize: cleanName.length > 10 ? 24 : 32,
          fontWeight: stylePreset.fontWeight,
          letterSpacing: 4,
          color: scheme.primary,
          textAlign: "center",
        },
        {
          id: createId("text"),
          type: "text",
          name: "Tagline",
          text: taglineText,
          x: 250,
          y: 312,
          width: 200,
          height: 18,
          rotation: 0,
          opacity: 0.72,
          visible: true,
          locked: false,
          fontFamily: stylePreset.subFontFamily,
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: 3,
          color: scheme.primary,
          textAlign: "center",
        },
      ],
    },
    {
      title: "Hexagon Crest",
      rationale: "Structured geometric enclosure emphasizing precision, trust, and scalability.",
      build: (iconId, scheme) => [
        {
          id: createId("shape"),
          type: "shape",
          name: "Hexagon Shield",
          shapeKind: "hexagon",
          x: 250,
          y: 182,
          width: 132,
          height: 132,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fill: scheme.accent,
          stroke: "none",
          strokeWidth: 0,
        },
        {
          id: createId("icon"),
          type: "icon",
          name: "Inner Mark",
          iconId,
          x: 250,
          y: 182,
          width: 68,
          height: 68,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          color: isDarkColor(scheme.accent) ? "#FFFFFF" : "#0F172A",
        },
        {
          id: createId("text"),
          type: "text",
          name: "Brand Name",
          text: formattedName,
          x: 250,
          y: 302,
          width: 340,
          height: 46,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fontFamily: stylePreset.fontFamily,
          fontSize: cleanName.length > 12 ? 30 : 38,
          fontWeight: stylePreset.fontWeight,
          letterSpacing: stylePreset.letterSpacing,
          color: scheme.primary,
          textAlign: "center",
        },
        {
          id: createId("shape"),
          type: "shape",
          name: "Underline",
          shapeKind: "line",
          x: 250,
          y: 334,
          width: 90,
          height: 3,
          rotation: 0,
          opacity: 0.85,
          visible: true,
          locked: false,
          fill: scheme.accent,
          stroke: "none",
          strokeWidth: 0,
        },
        {
          id: createId("text"),
          type: "text",
          name: "Tagline",
          text: taglineText,
          x: 250,
          y: 356,
          width: 260,
          height: 20,
          rotation: 0,
          opacity: 0.72,
          visible: true,
          locked: false,
          fontFamily: stylePreset.subFontFamily,
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: 4,
          color: scheme.primary,
          textAlign: "center",
        },
      ],
    },
    {
      title: "Pure Minimal Symbol",
      rationale: "Uncluttered symbol-over-wordmark layout with generous whitespace.",
      build: (iconId, scheme) => [
        {
          id: createId("icon"),
          type: "icon",
          name: "Minimal Icon",
          iconId,
          x: 250,
          y: 186,
          width: 98,
          height: 98,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          color: scheme.accent,
        },
        {
          id: createId("text"),
          type: "text",
          name: "Brand Name",
          text: formattedName,
          x: 250,
          y: 296,
          width: 340,
          height: 46,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fontFamily: stylePreset.fontFamily,
          fontSize: cleanName.length > 12 ? 30 : 38,
          fontWeight: stylePreset.fontWeight,
          letterSpacing: stylePreset.letterSpacing + 1,
          color: scheme.primary,
          textAlign: "center",
        },
        {
          id: createId("text"),
          type: "text",
          name: "Tagline",
          text: taglineText,
          x: 250,
          y: 336,
          width: 260,
          height: 20,
          rotation: 0,
          opacity: 0.65,
          visible: true,
          locked: false,
          fontFamily: stylePreset.subFontFamily,
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: 4,
          color: scheme.primary,
          textAlign: "center",
        },
      ],
    },
    {
      title: "Monogram Crest",
      rationale: "Initial-letter focal point inside a bespoke shield paired with full brand title.",
      build: (iconId, scheme) => [
        {
          id: createId("shape"),
          type: "shape",
          name: "Crest Backdrop",
          shapeKind: "circle",
          x: 250,
          y: 178,
          width: 116,
          height: 116,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fill: scheme.primary,
          stroke: "none",
          strokeWidth: 0,
        },
        {
          id: createId("icon"),
          type: "icon",
          name: "Accent Mark",
          iconId,
          x: 250,
          y: 178,
          width: 64,
          height: 64,
          rotation: 0,
          opacity: 0.95,
          visible: true,
          locked: false,
          color: isDarkColor(scheme.primary) ? "#FFFFFF" : "#0F172A",
        },
        {
          id: createId("text"),
          type: "text",
          name: "Brand Name",
          text: formattedName,
          x: 250,
          y: 298,
          width: 340,
          height: 46,
          rotation: 0,
          opacity: 1,
          visible: true,
          locked: false,
          fontFamily: stylePreset.fontFamily,
          fontSize: cleanName.length > 12 ? 30 : 38,
          fontWeight: stylePreset.fontWeight,
          letterSpacing: stylePreset.letterSpacing,
          color: scheme.primary,
          textAlign: "center",
        },
        {
          id: createId("text"),
          type: "text",
          name: "Tagline",
          text: taglineText,
          x: 250,
          y: 338,
          width: 260,
          height: 20,
          rotation: 0,
          opacity: 0.78,
          visible: true,
          locked: false,
          fontFamily: stylePreset.subFontFamily,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: 3.5,
          color: scheme.accent,
          textAlign: "center",
        },
      ],
    },
  ];

  const concepts: GeneratedConcept[] = layoutBuilders.map((builder, idx) => {
    const scheme = colorSchemes[idx % colorSchemes.length];
    const iconId = icons[idx % icons.length];
    return {
      id: createId("concept"),
      title: builder.title,
      rationale: builder.rationale,
      style: req.style,
      palette: scheme,
      document: {
        id: createId("proj"),
        name: `${cleanName} — ${builder.title}`,
        category: req.industry || "Business",
        tagline: req.tagline,
        canvas: {
          width: 500,
          height: 500,
          backgroundColor: scheme.background,
          transparentBackground: false,
        },
        elements: builder.build(iconId, scheme),
        createdAt: now,
        updatedAt: now,
      },
    };
  });

  return {
    mode: "demo",
    providerLabel: "Local SVG Concept Engine (Demo Mode)",
    concepts,
  };
}

export async function generateLogoConcepts(
  request: GenerationRequest
): Promise<GenerationResponse> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Logo concept generation failed. Please try again.");
  }

  return (await response.json()) as GenerationResponse;
}
