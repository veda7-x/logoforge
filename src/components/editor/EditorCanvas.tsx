"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCw } from "lucide-react";
import { PreviewBackdrop, useEditorStore } from "@/store/editor-store";
import { renderSvgElement } from "@/components/shared/LogoSvgPreview";
import { LogoDocument, LogoElement } from "@/types/logo";
import { clamp, cloneDocument, estimateTextBounds } from "@/lib/utilities";

interface DragState {
  mode: "move" | "resize" | "rotate";
  elementId: string;
  startClientX: number;
  startClientY: number;
  initialEl: LogoElement;
  snapshotBefore: LogoDocument;
  corner?: "nw" | "ne" | "se" | "sw";
}

const BACKDROP_MODES: Array<{ id: PreviewBackdrop; label: string }> = [
  { id: "canvas", label: "Canvas" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "transparent", label: "Transparent" },
];

export function EditorCanvas({
  onRequestInlineTextEdit,
}: {
  onRequestInlineTextEdit?: () => void;
}) {
  const {
    document,
    selectedElementId,
    zoom,
    previewBackdrop,
    showGrid,
    selectElement,
    updateElement,
    commitSnapshot,
    setZoom,
    setPreviewBackdrop,
  } = useEditorStore();

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const [snapLines, setSnapLines] = useState<{ vertical: boolean; horizontal: boolean }>({
    vertical: false,
    horizontal: false,
  });

  const getScaleFactor = () => {
    const svg = svgRef.current;
    if (!svg) return 1;
    const rect = svg.getBoundingClientRect();
    return rect.width > 0 ? 500 / rect.width : 1;
  };

  const getPointerSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 250, y: 250 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 500,
      y: ((clientY - rect.top) / rect.height) * 500,
    };
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;

      const scale = getScaleFactor();
      const dx = (e.clientX - drag.startClientX) * scale;
      const dy = (e.clientY - drag.startClientY) * scale;
      const el = drag.initialEl;

      if (drag.mode === "move") {
        let nextX = Math.round(clamp(el.x + dx, 15, 485));
        let nextY = Math.round(clamp(el.y + dy, 15, 485));
        let snapV = false;
        let snapH = false;

        if (Math.abs(nextX - 250) <= 6) {
          nextX = 250;
          snapV = true;
        }
        if (Math.abs(nextY - 250) <= 6) {
          nextY = 250;
          snapH = true;
        }
        setSnapLines({ vertical: snapV, horizontal: snapH });
        updateElement(drag.elementId, { x: nextX, y: nextY }, false);
      } else if (drag.mode === "resize") {
        const signX = drag.corner === "nw" || drag.corner === "sw" ? -1 : 1;
        const signY = drag.corner === "nw" || drag.corner === "ne" ? -1 : 1;
        const delta = Math.max(dx * signX, dy * signY);

        if (el.type === "text") {
          const nextSize = Math.round(clamp(el.fontSize + delta * 0.28, 8, 120));
          updateElement(drag.elementId, { fontSize: nextSize }, false);
        } else {
          const aspect = el.width / Math.max(1, el.height);
          const nextW = Math.round(clamp(el.width + delta * 1.4, 16, 460));
          const nextH =
            el.type === "shape" && el.shapeKind === "line"
              ? el.height
              : Math.round(clamp(nextW / aspect, 16, 460));
          updateElement(drag.elementId, { width: nextW, height: nextH }, false);
        }
      } else if (drag.mode === "rotate") {
        const pt = getPointerSvgCoords(e.clientX, e.clientY);
        const angleRad = Math.atan2(pt.y - el.y, pt.x - el.x);
        let deg = Math.round((angleRad * 180) / Math.PI + 90);
        if (deg > 180) deg -= 360;
        if (deg < -180) deg += 360;
        // Snap near cardinal angles
        for (const cardinal of [0, 45, 90, 135, 180, -45, -90, -135, -180]) {
          if (Math.abs(deg - cardinal) <= 4) {
            deg = cardinal;
            break;
          }
        }
        updateElement(drag.elementId, { rotation: deg }, false);
      }
    };

    const handlePointerUp = () => {
      const drag = dragRef.current;
      if (!drag) return;
      dragRef.current = null;
      setSnapLines({ vertical: false, horizontal: false });
      commitSnapshot(drag.snapshotBefore);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [commitSnapshot, updateElement]);

  const startDrag = (
    e: React.PointerEvent,
    mode: DragState["mode"],
    el: LogoElement,
    corner?: DragState["corner"]
  ) => {
    if (el.locked) return;
    e.stopPropagation();
    selectElement(el.id);
    dragRef.current = {
      mode,
      elementId: el.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      initialEl: JSON.parse(JSON.stringify(el)) as LogoElement,
      snapshotBefore: cloneDocument(document),
      corner,
    };
  };

  const selectedEl = document.elements.find((el) => el.id === selectedElementId) ?? null;

  const isTransparentPreview =
    previewBackdrop === "transparent" ||
    (previewBackdrop === "canvas" && document.canvas.transparentBackground);

  const effectiveBg =
    previewBackdrop === "light"
      ? "#FFFFFF"
      : previewBackdrop === "dark"
      ? "#0F172A"
      : document.canvas.backgroundColor;

  const getSelectionBox = (el: LogoElement) => {
    if (el.type === "text") {
      const est = estimateTextBounds(el);
      return { w: Math.max(est.width, 60), h: est.height };
    }
    return { w: Math.max(el.width, 20), h: Math.max(el.height, 14) };
  };

  const canvasPixelSize = Math.round(460 * zoom);

  return (
    <div className="flex-1 flex flex-col min-w-0 studio-grid-bg relative overflow-hidden">
      {/* Canvas Scroll Viewport */}
      <div
        className="flex-1 overflow-auto flex items-center justify-center p-6 sm:p-10"
        onClick={() => selectElement(null)}
      >
        <div
          className={`relative rounded-2xl shadow-float border border-slate-200/90 overflow-hidden transition-[width,height] duration-150 ${
            isTransparentPreview ? "checkerboard-bg" : ""
          }`}
          style={{
            width: `${canvasPixelSize}px`,
            height: `${canvasPixelSize}px`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 500 500"
            className="w-full h-full block select-none"
            onClick={() => selectElement(null)}
          >
            {/* Background */}
            {!isTransparentPreview && (
              <rect
                width="500"
                height="500"
                fill={effectiveBg}
                onClick={() => selectElement(null)}
              />
            )}

            {/* Subtle Safe Center Crosshair */}
            {showGrid && (
              <g pointerEvents="none" opacity={0.18}>
                <line
                  x1="250"
                  y1="0"
                  x2="250"
                  y2="500"
                  stroke="#64748B"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <line
                  x1="0"
                  y1="250"
                  x2="500"
                  y2="250"
                  stroke="#64748B"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </g>
            )}

            {/* Active Snap Alignment Guides */}
            {snapLines.vertical && (
              <line
                x1="250"
                y1="0"
                x2="250"
                y2="500"
                stroke="#4F46E5"
                strokeWidth="1.5"
                pointerEvents="none"
              />
            )}
            {snapLines.horizontal && (
              <line
                x1="0"
                y1="250"
                x2="500"
                y2="250"
                stroke="#4F46E5"
                strokeWidth="1.5"
                pointerEvents="none"
              />
            )}

            {/* Elements */}
            {document.elements.map((el) => {
              if (!el.visible) return null;
              return (
                <g
                  key={el.id}
                  onPointerDown={(e) => startDrag(e, "move", el)}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    if (el.type === "text" && onRequestInlineTextEdit) {
                      onRequestInlineTextEdit();
                    }
                  }}
                  style={{ cursor: el.locked ? "not-allowed" : "move" }}
                >
                  {/* Transparent hit pad so thin lines/small text are easy to grab */}
                  {renderSvgElement(el)}
                </g>
              );
            })}

            {/* Selection Box & Handles */}
            {selectedEl && selectedEl.visible && (() => {
              const { w, h } = getSelectionBox(selectedEl);
              const pad = 8;
              const bw = w + pad * 2;
              const bh = h + pad * 2;
              const hx = bw / 2;
              const hy = bh / 2;

              return (
                <g
                  transform={`translate(${selectedEl.x}, ${selectedEl.y}) rotate(${selectedEl.rotation})`}
                >
                  <rect
                    x={-hx}
                    y={-hy}
                    width={bw}
                    height={bh}
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                    pointerEvents="none"
                  />

                  {/* Rotation stem + handle */}
                  {!selectedEl.locked && (
                    <>
                      <line
                        x1="0"
                        y1={-hy}
                        x2="0"
                        y2={-hy - 22}
                        stroke="#4F46E5"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="0"
                        cy={-hy - 24}
                        r="6"
                        fill="#FFFFFF"
                        stroke="#4F46E5"
                        strokeWidth="2"
                        style={{ cursor: "grab" }}
                        onPointerDown={(e) => startDrag(e, "rotate", selectedEl)}
                      />

                      {/* 4 Corner Resize Handles */}
                      {(
                        [
                          { key: "nw", cx: -hx, cy: -hy, cursor: "nwse-resize" },
                          { key: "ne", cx: hx, cy: -hy, cursor: "nesw-resize" },
                          { key: "se", cx: hx, cy: hy, cursor: "nwse-resize" },
                          { key: "sw", cx: -hx, cy: hy, cursor: "nesw-resize" },
                        ] as const
                      ).map((handle) => (
                        <rect
                          key={handle.key}
                          x={handle.cx - 4.5}
                          y={handle.cy - 4.5}
                          width="9"
                          height="9"
                          rx="2"
                          fill="#FFFFFF"
                          stroke="#4F46E5"
                          strokeWidth="2"
                          style={{ cursor: handle.cursor }}
                          onPointerDown={(e) =>
                            startDrag(e, "resize", selectedEl, handle.key)
                          }
                        />
                      ))}
                    </>
                  )}
                </g>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Bottom Floating Controls: Background Preview & Zoom */}
      <div className="border-t border-slate-200 bg-white/95 px-4 py-2 flex flex-wrap items-center justify-between gap-3">
        {/* Background Preview Switcher */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-medium text-slate-400 mr-1 hidden sm:inline">
            Preview:
          </span>
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {BACKDROP_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setPreviewBackdrop(mode.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  previewBackdrop === mode.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Helpful Shortcut Hint */}
        <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-400">
          <RotateCw className="h-3 w-3" />
          <span>Drag to move · Corners resize · Arrow keys nudge · Del removes</span>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom(zoom - 0.15)}
            disabled={zoom <= 0.5}
            aria-label="Zoom out"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            title="Reset Zoom to 100%"
            className="min-w-[54px] rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom(zoom + 0.15)}
            disabled={zoom >= 2}
            aria-label="Zoom in"
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
