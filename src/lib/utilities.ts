import { LogoDocument, LogoElement, LogoTemplate, TextElement, UserBrandKit } from "@/types/logo";

export function createDefaultBrandKit(brandName = ""): UserBrandKit {
  return {
    brandName,
    tagline: "",
    industry: "Technology",
    websiteUrl: "",
    primaryColor: "#0F172A",
    accentColor: "#4F46E5",
    preferredStyle: "Modern",
    applyToTemplates: true,
  };
}

export function applyBrandKitToDocument(
  doc: LogoDocument,
  brandKit: UserBrandKit
): LogoDocument {
  const brand = brandKit.brandName.trim();
  if (!brand) return doc;

  const cloned = cloneDocument(doc);
  cloned.name = `${brand} Logo`;
  if (brandKit.industry) {
    cloned.category = brandKit.industry;
  }

  const textEls = cloned.elements
    .filter((el): el is TextElement => el.type === "text")
    .sort((a, b) => b.fontSize - a.fontSize);

  // Update single-character decorative monograms (e.g., "A" -> "V")
  for (const t of textEls) {
    if (t.text.trim().length === 1) {
      t.text = brand[0].toUpperCase();
    }
  }

  // Skip single-character decorative monograms when choosing the primary brand title
  const primaryText = textEls.find((t) => t.text.trim().length > 2) ?? textEls[0];
  const secondaryText = textEls.find((t) => t.id !== primaryText?.id && t.text.trim().length > 2);

  if (primaryText) {
    const wasUppercase =
      primaryText.text === primaryText.text.toUpperCase() &&
      primaryText.text !== primaryText.text.toLowerCase();
    primaryText.text = wasUppercase ? brand.toUpperCase() : brand;
    if (brand.length > 12 && primaryText.fontSize > 30) {
      primaryText.fontSize = Math.max(24, Math.round(primaryText.fontSize * 0.8));
    }
  }

  if (secondaryText && brandKit.tagline.trim()) {
    secondaryText.text = brandKit.tagline.trim().toUpperCase();
  }

  const darkBg = isDarkColor(cloned.canvas.backgroundColor);
  if (!darkBg && brandKit.accentColor) {
    cloned.elements = cloned.elements.map((el) => {
      if (el.type === "icon") {
        return { ...el, color: brandKit.accentColor };
      }
      if (el.type === "shape" && el.shapeKind === "line") {
        return { ...el, fill: brandKit.accentColor };
      }
      return el;
    });
  }

  return cloned;
}

export function createId(prefix = "el"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function cloneDocument(doc: LogoDocument): LogoDocument {
  return JSON.parse(JSON.stringify(doc)) as LogoDocument;
}

export function cloneElement<T extends LogoElement>(el: T): T {
  return JSON.parse(JSON.stringify(el)) as T;
}

export function templateToDocument(template: LogoTemplate, customName?: string): LogoDocument {
  const now = new Date().toISOString();
  return {
    id: createId("proj"),
    name: customName || template.name,
    category: template.category,
    canvas: { ...template.canvas },
    elements: template.elements.map((el) => ({
      ...cloneElement(el),
      id: createId(el.type),
    })),
    createdAt: now,
    updatedAt: now,
  };
}

export function createBlankDocument(name = "Untitled Logo"): LogoDocument {
  const now = new Date().toISOString();
  return {
    id: createId("proj"),
    name,
    category: "Business",
    canvas: {
      width: 500,
      height: 500,
      backgroundColor: "#FFFFFF",
      transparentBackground: false,
    },
    elements: [
      {
        id: createId("icon"),
        type: "icon",
        name: "Brand Emblem",
        iconId: "prism-forge",
        x: 250,
        y: 190,
        width: 120,
        height: 120,
        rotation: 0,
        opacity: 1,
        visible: true,
        locked: false,
        color: "#4F46E5",
      },
      {
        id: createId("text"),
        type: "text",
        name: "Brand Name",
        text: "BRANDNAME",
        x: 250,
        y: 305,
        width: 300,
        height: 52,
        rotation: 0,
        opacity: 1,
        visible: true,
        locked: false,
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
        fontSize: 40,
        fontWeight: 800,
        letterSpacing: 4,
        color: "#0F172A",
        textAlign: "center",
      },
      {
        id: createId("text"),
        type: "text",
        name: "Tagline",
        text: "STUDIO & DESIGN",
        x: 250,
        y: 348,
        width: 240,
        height: 24,
        rotation: 0,
        opacity: 0.75,
        visible: true,
        locked: false,
        fontFamily: "'Inter', system-ui, sans-serif",
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: 4,
        color: "#475569",
        textAlign: "center",
      },
    ],
    createdAt: now,
    updatedAt: now,
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function estimateTextBounds(el: TextElement): { width: number; height: number } {
  const display = el.uppercase ? el.text.toUpperCase() : el.text;
  const charCount = Math.max(1, display.length);
  const approxCharWidth = el.fontSize * 0.58 + Math.max(0, el.letterSpacing);
  const width = Math.max(60, Math.round(charCount * approxCharWidth + 24));
  const height = Math.max(28, Math.round(el.fontSize * 1.32));
  return { width, height };
}

export function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Just now";
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function isDarkColor(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6 && clean.length !== 3) return false;
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}
