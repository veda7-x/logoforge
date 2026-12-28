import { create } from "zustand";
import {
  ColorPalette,
  IconElement,
  LogoCanvasSettings,
  LogoDocument,
  LogoElement,
  ShapeElement,
  ShapeKind,
  TextElement,
} from "@/types/logo";
import { cloneDocument, cloneElement, createBlankDocument, createId, isDarkColor } from "@/lib/utilities";
import { localProjectRepository } from "@/lib/storage";

export type PreviewBackdrop = "canvas" | "light" | "dark" | "transparent";
export type LayoutPresetKind = "stacked" | "horizontal" | "badge" | "minimal" | "wordmark";

interface EditorState {
  document: LogoDocument;
  baselineDocument: LogoDocument;
  selectedElementId: string | null;
  history: LogoDocument[];
  future: LogoDocument[];
  zoom: number;
  previewBackdrop: PreviewBackdrop;
  showGrid: boolean;

  loadDocument: (doc: LogoDocument) => void;
  updateDocumentName: (name: string) => void;
  updateCanvas: (patch: Partial<LogoCanvasSettings>) => void;
  selectElement: (id: string | null) => void;

  addTextElement: (variant?: "heading" | "tagline" | "monogram") => void;
  addIconElement: (iconId: string) => void;
  addShapeElement: (shapeKind: ShapeKind) => void;

  updateElement: (id: string, patch: Partial<LogoElement>, recordHistory?: boolean) => void;
  commitSnapshot: (snapshotBeforeDrag: LogoDocument) => void;
  deleteElement: (id: string) => void;
  duplicateElement: (id: string) => void;
  reorderElement: (id: string, direction: "up" | "down" | "top" | "bottom") => void;

  applyColorPalette: (palette: ColorPalette) => void;
  applyLayoutPreset: (preset: LayoutPresetKind) => void;
  resetToBaseline: () => void;

  undo: () => void;
  redo: () => void;
  setZoom: (zoom: number) => void;
  setPreviewBackdrop: (backdrop: PreviewBackdrop) => void;
  setShowGrid: (show: boolean) => void;
}

const initialDoc = createBlankDocument("My Brand Logo");

function pushHistoryAndSave(
  state: EditorState,
  nextDoc: LogoDocument
): Partial<EditorState> {
  const stamped: LogoDocument = {
    ...nextDoc,
    updatedAt: new Date().toISOString(),
  };
  localProjectRepository.saveDraft(stamped);
  return {
    document: stamped,
    history: [...state.history.slice(-39), cloneDocument(state.document)],
    future: [],
  };
}

export const useEditorStore = create<EditorState>((set, get) => ({
  document: initialDoc,
  baselineDocument: cloneDocument(initialDoc),
  selectedElementId: null,
  history: [],
  future: [],
  zoom: 1,
  previewBackdrop: "canvas",
  showGrid: true,

  loadDocument: (doc) => {
    const clean = cloneDocument(doc);
    localProjectRepository.saveDraft(clean);
    set({
      document: clean,
      baselineDocument: cloneDocument(clean),
      selectedElementId: clean.elements[0]?.id ?? null,
      history: [],
      future: [],
      previewBackdrop: "canvas",
      zoom: 1,
    });
  },

  updateDocumentName: (name) => {
    const state = get();
    const nextDoc = { ...state.document, name };
    set(pushHistoryAndSave(state, nextDoc));
  },

  updateCanvas: (patch) => {
    const state = get();
    const nextDoc: LogoDocument = {
      ...state.document,
      canvas: { ...state.document.canvas, ...patch },
    };
    set(pushHistoryAndSave(state, nextDoc));
  },

  selectElement: (id) => set({ selectedElementId: id }),

  addTextElement: (variant = "heading") => {
    const state = get();
    const darkBg = isDarkColor(state.document.canvas.backgroundColor);
    const defaultColor = darkBg ? "#F8FAFC" : "#0F172A";

    const el: TextElement =
      variant === "tagline"
        ? {
            id: createId("text"),
            type: "text",
            name: "Tagline",
            text: "EST. 2026 · CREATIVE STUDIO",
            x: 250,
            y: 350,
            width: 260,
            height: 24,
            rotation: 0,
            opacity: 0.8,
            visible: true,
            locked: false,
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 3.5,
            color: defaultColor,
            textAlign: "center",
          }
        : variant === "monogram"
        ? {
            id: createId("text"),
            type: "text",
            name: "Monogram",
            text: "LF",
            x: 250,
            y: 200,
            width: 110,
            height: 76,
            rotation: 0,
            opacity: 1,
            visible: true,
            locked: false,
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: 2,
            color: defaultColor,
            textAlign: "center",
          }
        : {
            id: createId("text"),
            type: "text",
            name: "Brand Text",
            text: "NEW BRAND",
            x: 250,
            y: 280,
            width: 280,
            height: 48,
            rotation: 0,
            opacity: 1,
            visible: true,
            locked: false,
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: 2,
            color: defaultColor,
            textAlign: "center",
          };

    const nextDoc: LogoDocument = {
      ...state.document,
      elements: [...state.document.elements, el],
    };
    set({
      ...pushHistoryAndSave(state, nextDoc),
      selectedElementId: el.id,
    });
  },

  addIconElement: (iconId) => {
    const state = get();
    const darkBg = isDarkColor(state.document.canvas.backgroundColor);
    const el: IconElement = {
      id: createId("icon"),
      type: "icon",
      name: "Vector Icon",
      iconId,
      x: 250,
      y: 195,
      width: 100,
      height: 100,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      color: darkBg ? "#818CF8" : "#4F46E5",
    };

    const nextDoc: LogoDocument = {
      ...state.document,
      elements: [...state.document.elements, el],
    };
    set({
      ...pushHistoryAndSave(state, nextDoc),
      selectedElementId: el.id,
    });
  },

  addShapeElement: (shapeKind) => {
    const state = get();
    const isLine = shapeKind === "line";
    const isRing = shapeKind === "ring";
    const el: ShapeElement = {
      id: createId("shape"),
      type: "shape",
      name: shapeKind.replace("-", " "),
      shapeKind,
      x: 250,
      y: isLine ? 320 : 200,
      width: isLine ? 160 : 140,
      height: isLine ? 4 : 140,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
      fill: isRing ? "none" : "#E0E7FF",
      stroke: isRing ? "#4F46E5" : "#4F46E5",
      strokeWidth: isRing ? 6 : isLine ? 0 : 2,
      borderRadius: shapeKind === "rounded-rect" ? 28 : 0,
    };

    const nextDoc: LogoDocument = {
      ...state.document,
      elements: [el, ...state.document.elements],
    };
    set({
      ...pushHistoryAndSave(state, nextDoc),
      selectedElementId: el.id,
    });
  },

  updateElement: (id, patch, recordHistory = true) => {
    const state = get();
    const nextElements = state.document.elements.map((el) =>
      el.id === id ? ({ ...el, ...patch } as LogoElement) : el
    );
    const nextDoc: LogoDocument = {
      ...state.document,
      elements: nextElements,
      updatedAt: new Date().toISOString(),
    };

    if (recordHistory) {
      set(pushHistoryAndSave(state, nextDoc));
    } else {
      localProjectRepository.saveDraft(nextDoc);
      set({ document: nextDoc });
    }
  },

  commitSnapshot: (snapshotBeforeDrag) => {
    const state = get();
    localProjectRepository.saveDraft(state.document);
    set({
      history: [...state.history.slice(-39), cloneDocument(snapshotBeforeDrag)],
      future: [],
    });
  },

  deleteElement: (id) => {
    const state = get();
    const nextElements = state.document.elements.filter((el) => el.id !== id);
    const nextDoc: LogoDocument = {
      ...state.document,
      elements: nextElements,
    };
    set({
      ...pushHistoryAndSave(state, nextDoc),
      selectedElementId: state.selectedElementId === id ? null : state.selectedElementId,
    });
  },

  duplicateElement: (id) => {
    const state = get();
    const target = state.document.elements.find((el) => el.id === id);
    if (!target) return;
    const copy = {
      ...cloneElement(target),
      id: createId(target.type),
      name: `${target.name} Copy`,
      x: Math.min(460, target.x + 20),
      y: Math.min(460, target.y + 20),
    };
    const nextDoc: LogoDocument = {
      ...state.document,
      elements: [...state.document.elements, copy],
    };
    set({
      ...pushHistoryAndSave(state, nextDoc),
      selectedElementId: copy.id,
    });
  },

  reorderElement: (id, direction) => {
    const state = get();
    const items = [...state.document.elements];
    const index = items.findIndex((el) => el.id === id);
    if (index < 0) return;

    const [item] = items.splice(index, 1);
    if (direction === "top") items.push(item);
    else if (direction === "bottom") items.unshift(item);
    else if (direction === "up") items.splice(Math.min(items.length, index + 1), 0, item);
    else if (direction === "down") items.splice(Math.max(0, index - 1), 0, item);

    const nextDoc: LogoDocument = { ...state.document, elements: items };
    set(pushHistoryAndSave(state, nextDoc));
  },

  applyColorPalette: (palette) => {
    const state = get();
    const nextElements = state.document.elements.map((el, idx) => {
      if (el.type === "text") {
        const isMain = idx === 0 || el.fontSize >= 24;
        return { ...el, color: isMain ? palette.primary : palette.secondary };
      }
      if (el.type === "icon") {
        return { ...el, color: palette.secondary };
      }
      if (el.type === "shape") {
        if (el.shapeKind === "ring") {
          return { ...el, stroke: palette.secondary };
        }
        if (el.shapeKind === "line") {
          return { ...el, fill: palette.accent };
        }
        return {
          ...el,
          fill: isDarkColor(palette.background) ? "#1E293B" : palette.accent + "22",
          stroke: el.stroke !== "none" ? palette.secondary : "none",
        };
      }
      return el;
    });

    const nextDoc: LogoDocument = {
      ...state.document,
      canvas: {
        ...state.document.canvas,
        backgroundColor: palette.background,
        transparentBackground: false,
      },
      elements: nextElements,
    };
    set(pushHistoryAndSave(state, nextDoc));
  },

  applyLayoutPreset: (preset) => {
    const state = get();
    const elements = cloneDocument(state.document).elements;
    const shapes = elements.filter((e) => e.type === "shape" && e.shapeKind !== "line");
    const icons = elements.filter((e) => e.type === "icon");
    const texts = elements
      .filter((e): e is TextElement => e.type === "text")
      .sort((a, b) => b.fontSize - a.fontSize);

    const mainText = texts[0];
    const subText = texts[1];
    const mainIcon = icons[0];
    const mainShape = shapes[0];

    if (preset === "stacked") {
      if (mainShape) {
        mainShape.x = 250;
        mainShape.y = 180;
        mainShape.visible = true;
      }
      if (mainIcon) {
        mainIcon.x = 250;
        mainIcon.y = 180;
        mainIcon.width = 88;
        mainIcon.height = 88;
        mainIcon.visible = true;
      }
      if (mainText) {
        mainText.x = 250;
        mainText.y = 296;
        mainText.textAlign = "center";
      }
      if (subText) {
        subText.x = 250;
        subText.y = 338;
        subText.textAlign = "center";
        subText.visible = true;
      }
    } else if (preset === "horizontal") {
      if (mainShape) {
        mainShape.x = 122;
        mainShape.y = 250;
        mainShape.visible = true;
      }
      if (mainIcon) {
        mainIcon.x = 122;
        mainIcon.y = 250;
        mainIcon.width = 80;
        mainIcon.height = 80;
        mainIcon.visible = true;
      }
      if (mainText) {
        mainText.x = 302;
        mainText.y = subText ? 236 : 250;
        mainText.textAlign = "left";
      }
      if (subText) {
        subText.x = 302;
        subText.y = 274;
        subText.textAlign = "left";
        subText.visible = true;
      }
    } else if (preset === "badge") {
      if (mainShape) {
        mainShape.x = 250;
        mainShape.y = 250;
        mainShape.width = 290;
        mainShape.height = 290;
        mainShape.visible = true;
      }
      if (mainIcon) {
        mainIcon.x = 250;
        mainIcon.y = 184;
        mainIcon.width = 76;
        mainIcon.height = 76;
        mainIcon.visible = true;
      }
      if (mainText) {
        mainText.x = 250;
        mainText.y = 274;
        mainText.textAlign = "center";
      }
      if (subText) {
        subText.x = 250;
        subText.y = 314;
        subText.textAlign = "center";
        subText.visible = true;
      }
    } else if (preset === "minimal") {
      if (mainShape) mainShape.visible = false;
      if (mainIcon) {
        mainIcon.x = 250;
        mainIcon.y = 192;
        mainIcon.width = 96;
        mainIcon.height = 96;
        mainIcon.visible = true;
      }
      if (mainText) {
        mainText.x = 250;
        mainText.y = 296;
        mainText.textAlign = "center";
      }
      if (subText) {
        subText.x = 250;
        subText.y = 336;
        subText.textAlign = "center";
        subText.visible = true;
      }
    } else if (preset === "wordmark") {
      if (mainShape) mainShape.visible = false;
      if (mainIcon) mainIcon.visible = false;
      if (mainText) {
        mainText.x = 250;
        mainText.y = subText ? 236 : 250;
        mainText.textAlign = "center";
      }
      if (subText) {
        subText.x = 250;
        subText.y = 282;
        subText.textAlign = "center";
        subText.visible = true;
      }
    }

    const nextDoc: LogoDocument = { ...state.document, elements };
    set(pushHistoryAndSave(state, nextDoc));
  },

  resetToBaseline: () => {
    const state = get();
    const restored = cloneDocument(state.baselineDocument);
    set({
      ...pushHistoryAndSave(state, restored),
      selectedElementId: restored.elements[0]?.id ?? null,
    });
  },

  undo: () => {
    const state = get();
    if (state.history.length === 0) return;
    const previous = state.history[state.history.length - 1];
    const nextHistory = state.history.slice(0, -1);
    localProjectRepository.saveDraft(previous);
    set({
      document: previous,
      history: nextHistory,
      future: [cloneDocument(state.document), ...state.future.slice(0, 39)],
    });
  },

  redo: () => {
    const state = get();
    if (state.future.length === 0) return;
    const next = state.future[0];
    const nextFuture = state.future.slice(1);
    localProjectRepository.saveDraft(next);
    set({
      document: next,
      history: [...state.history, cloneDocument(state.document)],
      future: nextFuture,
    });
  },

  setZoom: (zoom) => set({ zoom: Math.min(2, Math.max(0.5, zoom)) }),
  setPreviewBackdrop: (previewBackdrop) => set({ previewBackdrop }),
  setShowGrid: (showGrid) => set({ showGrid }),
}));
