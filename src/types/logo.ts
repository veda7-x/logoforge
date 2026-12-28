export type ElementType = "text" | "icon" | "shape";

export type ShapeKind =
  | "rect"
  | "rounded-rect"
  | "circle"
  | "triangle"
  | "hexagon"
  | "diamond"
  | "star"
  | "ring"
  | "shield"
  | "line"
  | "arch";

export type TextAlign = "left" | "center" | "right";

export interface BaseElement {
  id: string;
  type: ElementType;
  name: string;
  x: number; // Center X in 500x500 canvas coordinates
  y: number; // Center Y in 500x500 canvas coordinates
  width: number;
  height: number;
  rotation: number; // Degrees (-180 to 180)
  opacity: number; // 0 to 1
  visible: boolean;
  locked: boolean;
}

export interface TextElement extends BaseElement {
  type: "text";
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  letterSpacing: number;
  color: string;
  textAlign: TextAlign;
  uppercase?: boolean;
}

export interface IconElement extends BaseElement {
  type: "icon";
  iconId: string;
  color: string;
  strokeColor?: string;
  strokeWidth?: number;
  flipX?: boolean;
  flipY?: boolean;
}

export interface ShapeElement extends BaseElement {
  type: "shape";
  shapeKind: ShapeKind;
  fill: string;
  stroke: string;
  strokeWidth: number;
  borderRadius?: number;
}

export type LogoElement = TextElement | IconElement | ShapeElement;

export interface LogoCanvasSettings {
  width: number; // Default 500
  height: number; // Default 500
  backgroundColor: string;
  transparentBackground: boolean;
}

export interface LogoDocument {
  id: string;
  name: string;
  category?: string;
  tagline?: string;
  canvas: LogoCanvasSettings;
  elements: LogoElement[];
  createdAt: string;
  updatedAt: string;
}

export type LogoStyle =
  | "Minimalist"
  | "Modern"
  | "Luxury"
  | "Vintage"
  | "Geometric"
  | "Abstract"
  | "Playful"
  | "Corporate"
  | "Elegant"
  | "Futuristic";

export type LogoCategory =
  | "All"
  | "Business"
  | "Technology"
  | "Fashion"
  | "Food"
  | "Gaming"
  | "Education"
  | "Sports"
  | "Beauty"
  | "Travel"
  | "Personal branding"
  | "Healthcare"
  | "Finance"
  | "Fitness"
  | "Photography"
  | "Real Estate";

export interface LogoTemplate {
  id: string;
  name: string;
  category: Exclude<LogoCategory, "All">;
  style: LogoStyle;
  description: string;
  tags: string[];
  featured?: boolean;
  canvas: LogoCanvasSettings;
  elements: LogoElement[];
}

export interface GenerationRequest {
  brandName: string;
  industry: string;
  description: string;
  preferredColors: string[];
  style: LogoStyle;
  targetAudience: string;
  tagline?: string;
}

export interface GeneratedConcept {
  id: string;
  title: string;
  rationale: string;
  style: LogoStyle;
  palette: {
    name: string;
    primary: string;
    accent: string;
    background: string;
  };
  document: LogoDocument;
}

export interface GenerationResponse {
  mode: "demo" | "api";
  providerLabel: string;
  concepts: GeneratedConcept[];
}

export interface ColorPalette {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
}

export interface UserBrandKit {
  brandName: string;
  tagline: string;
  industry: string;
  websiteUrl: string;
  primaryColor: string;
  accentColor: string;
  preferredStyle: LogoStyle;
  applyToTemplates: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
  company: string;
  plan: "Free" | "Pro (Demo)" | "Business (Demo)";
  createdAt: string;
  brandKit: UserBrandKit;
}

