"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, FileCode2, Image as ImageIcon, X } from "lucide-react";
import { LogoDocument } from "@/types/logo";
import { LogoSvgPreview } from "./LogoSvgPreview";
import { exportLogo, ExportFormat } from "@/lib/export-logo";
import { useToastStore } from "@/store/toast-store";

interface ExportModalProps {
  open: boolean;
  document: LogoDocument;
  onClose: () => void;
}

const SIZE_OPTIONS: Array<{ value: 512 | 1024 | 2048 | 4096; label: string; tag: string }> = [
  { value: 512, label: "512 × 512 px", tag: "Web Avatar" },
  { value: 1024, label: "1024 × 1024 px", tag: "Standard HD" },
  { value: 2048, label: "2048 × 2048 px", tag: "High-Res" },
  { value: 4096, label: "4096 × 4096 px", tag: "Print Ready" },
];

export function ExportModal({ open, document, onClose }: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>("png");
  const [size, setSize] = useState<512 | 1024 | 2048 | 4096>(2048);
  const [transparent, setTransparent] = useState<boolean>(document.canvas.transparentBackground);
  const [bgColor, setBgColor] = useState<string>(document.canvas.backgroundColor || "#FFFFFF");
  const [exporting, setExporting] = useState(false);
  const addToast = useToastStore((s) => s.addToast);

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportLogo(document, {
        format,
        size,
        transparent,
        backgroundColor: bgColor,
        fileName: document.name,
      });
      addToast({
        type: "success",
        title: `Exported ${format.toUpperCase()} successfully`,
        description:
          format === "svg"
            ? "Infinite-resolution vector SVG downloaded."
            : `${size}×${size}px ${transparent ? "transparent " : ""}PNG downloaded.`,
      });
      onClose();
    } catch (err) {
      addToast({
        type: "error",
        title: "Export failed",
        description: err instanceof Error ? err.message : "Could not export logo file.",
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-float overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">Export Logo</h2>
                <p className="text-xs text-slate-500">
                  Exports clean artwork only—never the editor interface
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close export modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              {/* Live Export Preview */}
              <div className="flex flex-col">
                <span className="text-xs font-medium text-slate-600 mb-2">Export Preview</span>
                <div
                  className={`aspect-square w-full rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center ${
                    transparent ? "checkerboard-bg" : ""
                  }`}
                >
                  <LogoSvgPreview
                    document={document}
                    forceTransparent={transparent}
                    overrideBackground={transparent ? undefined : bgColor}
                  />
                </div>
                <p className="mt-2.5 text-[11px] text-slate-500 text-center">
                  {format === "svg"
                    ? "Scalable Vector (.svg)"
                    : `${size} × ${size} px Raster (.png)`}{" "}
                  · {transparent ? "Transparent Alpha" : `Solid ${bgColor}`}
                </p>
              </div>

              {/* Export Options */}
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    File Format
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setFormat("png")}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all ${
                        format === "png"
                          ? "border-indigo-600 bg-indigo-50/50 text-indigo-950 ring-1 ring-indigo-600"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <ImageIcon className="h-4 w-4 shrink-0 text-indigo-600" />
                      <div>
                        <p className="text-sm font-semibold">PNG</p>
                        <p className="text-[11px] text-slate-500">High-res raster</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormat("svg")}
                      className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all ${
                        format === "svg"
                          ? "border-indigo-600 bg-indigo-50/50 text-indigo-950 ring-1 ring-indigo-600"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <FileCode2 className="h-4 w-4 shrink-0 text-indigo-600" />
                      <div>
                        <p className="text-sm font-semibold">SVG</p>
                        <p className="text-[11px] text-slate-500">Infinite vector</p>
                      </div>
                    </button>
                  </div>
                </div>

                {format === "png" && (
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Resolution
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {SIZE_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSize(opt.value)}
                          className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                            size === opt.value
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <p className="text-xs font-semibold">{opt.label}</p>
                          <p
                            className={`text-[10px] ${
                              size === opt.value ? "text-slate-300" : "text-slate-400"
                            }`}
                          >
                            {opt.tag}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Background
                  </label>
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setTransparent(!transparent)}
                      className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                        transparent
                          ? "border-indigo-600 bg-indigo-50/50 text-indigo-950"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="font-medium">Transparent Background</span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                          transparent
                            ? "border-indigo-600 bg-indigo-600 text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {transparent && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>

                    {!transparent && (
                      <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2">
                        <span className="text-xs font-medium text-slate-700">
                          Background Fill
                        </span>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="h-7 w-7 cursor-pointer rounded border border-slate-200 bg-transparent p-0.5"
                            aria-label="Export background color"
                          />
                          <span className="font-mono text-xs text-slate-500 uppercase">
                            {bgColor}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={exporting}
                  onClick={handleExport}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-slate-800 disabled:opacity-60 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  {exporting
                    ? "Rendering Export..."
                    : `Download ${format.toUpperCase()}`}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
