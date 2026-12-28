"use client";

import { RefObject } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  FlipHorizontal,
  FlipVertical,
  Layers,
  Lock,
  Trash2,
  Unlock,
} from "lucide-react";
import { useEditorStore } from "@/store/editor-store";
import { LOGO_FONTS } from "@/data/fonts";
import { LogoElement } from "@/types/logo";

const QUICK_COLORS = [
  "#0F172A",
  "#4F46E5",
  "#2563EB",
  "#059669",
  "#D97706",
  "#E11D48",
  "#7E22CE",
  "#FFFFFF",
];

interface EditorRightSidebarProps {
  textInputRef?: RefObject<HTMLInputElement | null>;
}

export function EditorRightSidebar({ textInputRef }: EditorRightSidebarProps) {
  const {
    document,
    selectedElementId,
    selectElement,
    updateElement,
    deleteElement,
    duplicateElement,
    reorderElement,
    updateCanvas,
  } = useEditorStore();

  const selected = document.elements.find((el) => el.id === selectedElementId) ?? null;

  const update = (patch: Partial<LogoElement>) => {
    if (!selected) return;
    updateElement(selected.id, patch, true);
  };

  return (
    <aside className="w-72 sm:w-80 border-l border-slate-200 bg-white flex flex-col h-full shrink-0 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {!selected ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Canvas Settings
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Click any logo element on the canvas or in the Layers list below to edit its
                properties.
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">Background Color</span>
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
                    aria-label="Canvas background color"
                  />
                  <span className="font-mono text-[11px] text-slate-500 uppercase">
                    {document.canvas.backgroundColor}
                  </span>
                </div>
              </div>

              <label className="flex items-center justify-between cursor-pointer pt-1">
                <span className="text-xs font-medium text-slate-700">
                  Transparent Background
                </span>
                <input
                  type="checkbox"
                  checked={document.canvas.transparentBackground}
                  onChange={(e) =>
                    updateCanvas({ transparentBackground: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
              </label>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Element Header + Quick Actions */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600">
                  {selected.type} element
                </p>
                <h2 className="text-sm font-semibold text-slate-900 truncate max-w-[150px]">
                  {selected.name}
                </h2>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => update({ locked: !selected.locked })}
                  title={selected.locked ? "Unlock element" : "Lock position"}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  {selected.locked ? (
                    <Lock className="h-3.5 w-3.5 text-amber-600" />
                  ) : (
                    <Unlock className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => duplicateElement(selected.id)}
                  title="Duplicate (Ctrl+D)"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteElement(selected.id)}
                  title="Delete (Del)"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* TEXT PROPERTIES */}
            {selected.type === "text" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Text Content
                  </label>
                  <input
                    ref={textInputRef}
                    type="text"
                    value={selected.text}
                    onChange={(e) => update({ text: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Font Family
                  </label>
                  <select
                    value={selected.fontFamily}
                    onChange={(e) => update({ fontFamily: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500"
                  >
                    {LOGO_FONTS.map((f) => (
                      <option key={f.name} value={f.family}>
                        {f.name} ({f.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Size ({selected.fontSize}px)
                    </label>
                    <input
                      type="range"
                      min={8}
                      max={96}
                      value={selected.fontSize}
                      onChange={(e) => update({ fontSize: Number(e.target.value) })}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Weight
                    </label>
                    <select
                      value={selected.fontWeight}
                      onChange={(e) => update({ fontWeight: Number(e.target.value) })}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-900"
                    >
                      {[300, 400, 500, 600, 700, 800].map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Letter Spacing ({selected.letterSpacing}px)
                  </label>
                  <input
                    type="range"
                    min={-4}
                    max={20}
                    step={0.5}
                    value={selected.letterSpacing}
                    onChange={(e) => update({ letterSpacing: Number(e.target.value) })}
                    className="w-full accent-indigo-600"
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Alignment
                    </label>
                    <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                      {(
                        [
                          { id: "left", icon: AlignLeft },
                          { id: "center", icon: AlignCenter },
                          { id: "right", icon: AlignRight },
                        ] as const
                      ).map((opt) => {
                        const Icon = opt.icon;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => update({ textAlign: opt.id })}
                            className={`rounded-md p-1.5 ${
                              selected.textAlign === opt.id
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "text-slate-500 hover:text-slate-900"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Case
                    </label>
                    <button
                      type="button"
                      onClick={() => update({ uppercase: !selected.uppercase })}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        selected.uppercase
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : "border-slate-200 bg-white text-slate-600"
                      }`}
                    >
                      AA
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Text Color
                  </label>
                  <div className="flex items-center gap-2 flex-wrap">
                    <input
                      type="color"
                      value={selected.color}
                      onChange={(e) => update({ color: e.target.value })}
                      className="h-7 w-7 cursor-pointer rounded border border-slate-200"
                    />
                    {QUICK_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => update({ color: c })}
                        className="h-6 w-6 rounded-full border border-slate-200"
                        style={{ backgroundColor: c }}
                        aria-label={`Set color ${c}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ICON PROPERTIES */}
            {selected.type === "icon" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Icon Color
                  </label>
                  <div className="flex items-center gap-2 flex-wrap">
                    <input
                      type="color"
                      value={selected.color}
                      onChange={(e) => update({ color: e.target.value })}
                      className="h-7 w-7 cursor-pointer rounded border border-slate-200"
                    />
                    {QUICK_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => update({ color: c })}
                        className="h-6 w-6 rounded-full border border-slate-200"
                        style={{ backgroundColor: c }}
                        aria-label={`Set icon color ${c}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Width ({selected.width})
                    </label>
                    <input
                      type="number"
                      min={16}
                      max={450}
                      value={selected.width}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 40;
                        update({ width: val, height: val });
                      }}
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Flip
                    </label>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => update({ flipX: !selected.flipX })}
                        className={`flex-1 rounded-lg border p-1.5 flex justify-center ${
                          selected.flipX
                            ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                            : "border-slate-200 text-slate-600"
                        }`}
                        title="Flip Horizontal"
                      >
                        <FlipHorizontal className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => update({ flipY: !selected.flipY })}
                        className={`flex-1 rounded-lg border p-1.5 flex justify-center ${
                          selected.flipY
                            ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                            : "border-slate-200 text-slate-600"
                        }`}
                        title="Flip Vertical"
                      >
                        <FlipVertical className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SHAPE PROPERTIES */}
            {selected.type === "shape" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Fill Color</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        update({
                          fill: selected.fill === "none" ? "#E0E7FF" : "none",
                        })
                      }
                      className="rounded-md border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 hover:bg-slate-50"
                    >
                      {selected.fill === "none" ? "Add Fill" : "No Fill"}
                    </button>
                    {selected.fill !== "none" && (
                      <input
                        type="color"
                        value={selected.fill}
                        onChange={(e) => update({ fill: e.target.value })}
                        className="h-7 w-7 cursor-pointer rounded border border-slate-200"
                      />
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">Stroke Color</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        update({
                          stroke: selected.stroke === "none" ? "#4F46E5" : "none",
                          strokeWidth: selected.stroke === "none" ? 3 : 0,
                        })
                      }
                      className="rounded-md border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 hover:bg-slate-50"
                    >
                      {selected.stroke === "none" ? "Add Stroke" : "None"}
                    </button>
                    {selected.stroke !== "none" && (
                      <input
                        type="color"
                        value={selected.stroke}
                        onChange={(e) => update({ stroke: e.target.value })}
                        className="h-7 w-7 cursor-pointer rounded border border-slate-200"
                      />
                    )}
                  </div>
                </div>

                {selected.stroke !== "none" && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Stroke Width ({selected.strokeWidth}px)
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={24}
                      value={selected.strokeWidth}
                      onChange={(e) => update({ strokeWidth: Number(e.target.value) })}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                )}

                {(selected.shapeKind === "rect" || selected.shapeKind === "rounded-rect") && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Corner Radius ({selected.borderRadius ?? 0}px)
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={selected.borderRadius ?? 0}
                      onChange={(e) => update({ borderRadius: Number(e.target.value) })}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Width
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={480}
                      value={selected.width}
                      onChange={(e) => update({ width: Number(e.target.value) || 20 })}
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Height
                    </label>
                    <input
                      type="number"
                      min={2}
                      max={480}
                      value={selected.height}
                      onChange={(e) => update({ height: Number(e.target.value) || 20 })}
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* COMMON TRANSFORM & APPEARANCE */}
            <div className="pt-4 border-t border-slate-100 space-y-3.5">
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Rotation</span>
                  <span className="font-mono text-slate-500">{selected.rotation}°</span>
                </div>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={selected.rotation}
                  onChange={(e) => update({ rotation: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Opacity</span>
                  <span className="font-mono text-slate-500">
                    {Math.round(selected.opacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={selected.opacity}
                  onChange={(e) => update({ opacity: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    X Position
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={Math.round(selected.x)}
                    onChange={(e) => update({ x: Number(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Y Position
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500}
                    value={Math.round(selected.y)}
                    onChange={(e) => update({ y: Number(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Layer Order
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => reorderElement(selected.id, "up")}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                    Forward
                  </button>
                  <button
                    type="button"
                    onClick={() => reorderElement(selected.id, "down")}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                    Backward
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Layers Panel */}
      <div className="border-t border-slate-200 bg-slate-50/70 p-3 max-h-52 overflow-y-auto">
        <div className="flex items-center justify-between mb-2 px-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Layers className="h-3.5 w-3.5" />
            <span>Layers ({document.elements.length})</span>
          </div>
        </div>
        <div className="space-y-1">
          {[...document.elements].reverse().map((el) => {
            const isSelected = el.id === selectedElementId;
            return (
              <div
                key={el.id}
                onClick={() => selectElement(el.id)}
                className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-indigo-50 text-indigo-900 border border-indigo-200"
                    : "bg-white text-slate-700 border border-slate-200/70 hover:bg-slate-50"
                }`}
              >
                <span className="truncate font-medium">
                  {el.type === "text" ? el.text || el.name : el.name}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    updateElement(el.id, { visible: !el.visible });
                  }}
                  className="p-0.5 text-slate-400 hover:text-slate-700"
                  aria-label={el.visible ? "Hide layer" : "Show layer"}
                >
                  {el.visible ? (
                    <Eye className="h-3.5 w-3.5" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
