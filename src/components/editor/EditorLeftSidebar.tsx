"use client";

import { useMemo, useState } from "react";
import {
  Check,
  LayoutGrid,
  LayoutTemplate,
  Paintbrush,
  Palette,
  Search,
  Shapes,
  Sparkles,
  Type,
} from "lucide-react";
import { LOGO_TEMPLATES } from "@/data/templates";
import { ICON_CATEGORIES, VECTOR_ICONS } from "@/data/icons";
import { CURATED_PALETTES } from "@/data/palettes";
import { LayoutPresetKind, useEditorStore } from "@/store/editor-store";
import { templateToDocument } from "@/lib/utilities";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import { ShapeKind } from "@/types/logo";
import { useToastStore } from "@/store/toast-store";

export type LeftTab =
  | "templates"
  | "icons"
  | "text"
  | "shapes"
  | "colors"
  | "backgrounds"
  | "layouts";

const TABS: Array<{ id: LeftTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "icons", label: "Icons", icon: Sparkles },
  { id: "text", label: "Text", icon: Type },
  { id: "shapes", label: "Shapes", icon: Shapes },
  { id: "colors", label: "Colors", icon: Palette },
  { id: "backgrounds", label: "Backdrop", icon: Paintbrush },
  { id: "layouts", label: "Layouts", icon: LayoutGrid },
];

const SHAPE_OPTIONS: Array<{ kind: ShapeKind; label: string }> = [
  { kind: "circle", label: "Circle" },
  { kind: "rounded-rect", label: "Rounded Box" },
  { kind: "rect", label: "Square" },
  { kind: "ring", label: "Ring" },
  { kind: "triangle", label: "Triangle" },
  { kind: "hexagon", label: "Hexagon" },
  { kind: "diamond", label: "Diamond" },
  { kind: "star", label: "Star" },
  { kind: "shield", label: "Shield" },
  { kind: "arch", label: "Arch" },
  { kind: "line", label: "Divider Line" },
];

const BACKGROUNDS = [
  { label: "Pure White", color: "#FFFFFF" },
  { label: "Soft Gray", color: "#F8FAFC" },
  { label: "Warm Cream", color: "#FFFBF5" },
  { label: "Soft Sage", color: "#F4F7F6" },
  { label: "Obsidian", color: "#0F172A" },
  { label: "Midnight", color: "#090D16" },
  { label: "Charcoal", color: "#18181B" },
  { label: "Indigo Ink", color: "#1E1B4B" },
  { label: "Forest Deep", color: "#064E3B" },
  { label: "Espresso", color: "#431407" },
];

const LAYOUT_PRESETS: Array<{ id: LayoutPresetKind; title: string; desc: string }> = [
  { id: "stacked", title: "Stacked Emblem", desc: "Icon centered above brand name & tagline" },
  { id: "horizontal", title: "Horizontal Lockup", desc: "Icon on left, text aligned right" },
  { id: "badge", title: "Centered Badge", desc: "Balanced emblem framing inside backdrop" },
  { id: "minimal", title: "Minimal Symbol", desc: "Clean icon + typography without backdrop" },
  { id: "wordmark", title: "Pure Wordmark", desc: "Typography-focused mark without icon" },
];

export function EditorLeftSidebar() {
  const [activeTab, setActiveTab] = useState<LeftTab>("icons");
  const [iconSearch, setIconSearch] = useState("");
  const [iconCategory, setIconCategory] = useState("All");
  const [tplSearch, setTplSearch] = useState("");

  const {
    document,
    loadDocument,
    addIconElement,
    addTextElement,
    addShapeElement,
    applyColorPalette,
    updateCanvas,
    applyLayoutPreset,
  } = useEditorStore();
  const addToast = useToastStore((s) => s.addToast);

  const filteredIcons = useMemo(() => {
    const q = iconSearch.trim().toLowerCase();
    return VECTOR_ICONS.filter((icon) => {
      const catMatch = iconCategory === "All" || icon.category === iconCategory;
      const queryMatch =
        !q ||
        icon.name.toLowerCase().includes(q) ||
        icon.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [iconSearch, iconCategory]);

  const filteredTemplates = useMemo(() => {
    const q = tplSearch.trim().toLowerCase();
    return LOGO_TEMPLATES.filter(
      (tpl) =>
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q)
    );
  }, [tplSearch]);

  return (
    <aside className="flex h-full bg-white border-r border-slate-200 shrink-0">
      {/* Vertical Rail */}
      <div className="w-[70px] border-r border-slate-200 bg-slate-50/60 flex flex-col items-center py-2.5 gap-1 overflow-y-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`w-[56px] rounded-xl py-2 px-1 flex flex-col items-center gap-1 transition-all ${
                active
                  ? "bg-white text-indigo-600 shadow-soft border border-slate-200/80"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[10px] font-medium leading-none">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Panel Content */}
      <div className="w-64 sm:w-72 overflow-y-auto p-4">
        {activeTab === "templates" && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Switch Template
            </h2>
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tplSearch}
                onChange={(e) => setTplSearch(e.target.value)}
                placeholder="Search templates..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {filteredTemplates.map((tpl) => {
                const previewDoc = templateToDocument(tpl);
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      loadDocument(previewDoc);
                      addToast({
                        type: "info",
                        title: `Loaded "${tpl.name}"`,
                      });
                    }}
                    className="group rounded-xl border border-slate-200 overflow-hidden bg-slate-50 hover:border-indigo-500 transition-all text-left"
                  >
                    <div className="aspect-square">
                      <LogoSvgPreview document={previewDoc} />
                    </div>
                    <div className="bg-white px-2 py-1.5 border-t border-slate-100">
                      <p className="text-[11px] font-medium text-slate-800 truncate">{tpl.name}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "icons" && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Vector Icons ({filteredIcons.length})
            </h2>
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={iconSearch}
                onChange={(e) => setIconSearch(e.target.value)}
                placeholder="Search icons..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <select
              value={iconCategory}
              onChange={(e) => setIconCategory(e.target.value)}
              aria-label="Filter icons by category"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 outline-none focus:border-indigo-500"
            >
              {ICON_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <div className="grid grid-cols-3 gap-2">
              {filteredIcons.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => addIconElement(icon.id)}
                  title={`Add ${icon.name}`}
                  className="aspect-square rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-slate-800 hover:border-indigo-500 hover:bg-indigo-50/40 hover:text-indigo-600 transition-all flex flex-col items-center justify-center gap-1"
                >
                  <svg
                    viewBox="0 0 100 100"
                    className="w-8 h-8"
                    dangerouslySetInnerHTML={{ __html: icon.svgContent }}
                  />
                  <span className="text-[9px] text-slate-500 truncate w-full text-center">
                    {icon.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "text" && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Add Typography
            </h2>
            <button
              type="button"
              onClick={() => addTextElement("heading")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left hover:border-indigo-500 hover:bg-indigo-50/30 transition-all"
            >
              <p className="font-display text-base font-bold text-slate-900">Add Brand Name</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Bold primary wordmark text</p>
            </button>
            <button
              type="button"
              onClick={() => addTextElement("tagline")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left hover:border-indigo-500 hover:bg-indigo-50/30 transition-all"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-700">
                Add Tagline / Subtitle
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Wide-tracked secondary text</p>
            </button>
            <button
              type="button"
              onClick={() => addTextElement("monogram")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left hover:border-indigo-500 hover:bg-indigo-50/30 transition-all"
            >
              <p className="font-serif text-xl font-bold text-slate-900">Add Monogram</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Editorial initials or emblem letter</p>
            </button>
          </div>
        )}

        {activeTab === "shapes" && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Geometric Shapes
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {SHAPE_OPTIONS.map((shape) => (
                <button
                  key={shape.kind}
                  type="button"
                  onClick={() => addShapeElement(shape.kind)}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-left text-xs font-medium text-slate-700 hover:border-indigo-500 hover:bg-indigo-50/40 hover:text-indigo-700 transition-all"
                >
                  + {shape.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "colors" && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Curated Palettes
            </h2>
            <p className="text-[11px] text-slate-500">
              Apply a harmonious palette across your logo text, emblem, and backdrop.
            </p>
            <div className="space-y-2">
              {CURATED_PALETTES.map((palette) => (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => {
                    applyColorPalette(palette);
                    addToast({ type: "info", title: `Applied "${palette.name}" palette` });
                  }}
                  className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2.5 hover:border-indigo-500 transition-all"
                >
                  <span className="text-xs font-medium text-slate-800">{palette.name}</span>
                  <div className="flex items-center gap-1">
                    <span
                      className="h-4 w-4 rounded-full border border-slate-200"
                      style={{ backgroundColor: palette.background }}
                    />
                    <span
                      className="h-4 w-4 rounded-full border border-slate-200"
                      style={{ backgroundColor: palette.primary }}
                    />
                    <span
                      className="h-4 w-4 rounded-full border border-slate-200"
                      style={{ backgroundColor: palette.secondary }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "backgrounds" && (
          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Canvas Background
            </h2>

            <button
              type="button"
              onClick={() =>
                updateCanvas({
                  transparentBackground: !document.canvas.transparentBackground,
                })
              }
              className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                document.canvas.transparentBackground
                  ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span>Transparent Canvas</span>
              <span
                className={`flex h-4 w-4 items-center justify-center rounded border ${
                  document.canvas.transparentBackground
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300"
                }`}
              >
                {document.canvas.transparentBackground && <Check className="h-3 w-3" />}
              </span>
            </button>

            <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
              <span className="text-xs font-medium text-slate-700">Custom Color</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={document.canvas.backgroundColor}
                  onChange={(e) =>
                    updateCanvas({
                      backgroundColor: e.target.value,
                      transparentBackground: false,
                    })
                  }
                  className="h-7 w-7 cursor-pointer rounded border border-slate-200"
                  aria-label="Custom background color"
                />
                <span className="font-mono text-[11px] text-slate-500 uppercase">
                  {document.canvas.backgroundColor}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {BACKGROUNDS.map((bg) => (
                <button
                  key={bg.color}
                  type="button"
                  onClick={() =>
                    updateCanvas({
                      backgroundColor: bg.color,
                      transparentBackground: false,
                    })
                  }
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-left hover:border-indigo-500 transition-colors"
                >
                  <span
                    className="h-5 w-5 rounded-md border border-slate-200 shrink-0"
                    style={{ backgroundColor: bg.color }}
                  />
                  <span className="text-[11px] font-medium text-slate-700 truncate">
                    {bg.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "layouts" && (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Smart Lockup Layouts
            </h2>
            <p className="text-[11px] text-slate-500">
              Automatically rearrange your existing icon, shapes, and text.
            </p>
            <div className="space-y-2">
              {LAYOUT_PRESETS.map((layout) => (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() => {
                    applyLayoutPreset(layout.id);
                    addToast({ type: "info", title: `Applied "${layout.title}" layout` });
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left hover:border-indigo-500 hover:bg-indigo-50/30 transition-all"
                >
                  <p className="text-xs font-semibold text-slate-900">{layout.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{layout.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
