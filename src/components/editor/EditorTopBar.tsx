"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BookmarkCheck,
  Download,
  Eye,
  FolderHeart,
  Grid3X3,
  Redo2,
  RotateCcw,
  Save,
  Undo2,
} from "lucide-react";
import { useEditorStore } from "@/store/editor-store";
import { localProjectRepository } from "@/lib/storage";
import { useToastStore } from "@/store/toast-store";
import { BrandMark } from "@/components/layout/Navbar";

interface EditorTopBarProps {
  onOpenMockups: () => void;
  onOpenExport: () => void;
  onRequestReset: () => void;
}

export function EditorTopBar({
  onOpenMockups,
  onOpenExport,
  onRequestReset,
}: EditorTopBarProps) {
  const {
    document,
    history,
    future,
    showGrid,
    updateDocumentName,
    undo,
    redo,
    setShowGrid,
  } = useEditorStore();
  const addToast = useToastStore((s) => s.addToast);
  const [justSaved, setJustSaved] = useState(false);

  const handleSaveProject = () => {
    localProjectRepository.save(document);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
    addToast({
      type: "success",
      title: "Project saved",
      description: `"${document.name}" saved to My Designs.`,
    });
  };

  return (
    <header className="h-14 border-b border-slate-200 bg-white px-3 sm:px-4 flex items-center justify-between gap-3 shrink-0 z-30">
      {/* Left: Brand & Project Title */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <Link
          href="/"
          title="Back to Home"
          className="flex items-center gap-2 rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline-flex">
            <BrandMark />
          </span>
        </Link>

        <div className="h-5 w-px bg-slate-200 hidden sm:block" />

        <input
          type="text"
          value={document.name}
          onChange={(e) => updateDocumentName(e.target.value)}
          aria-label="Logo project name"
          className="w-36 sm:w-52 rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm font-semibold text-slate-900 hover:border-slate-200 focus:border-indigo-500 focus:bg-slate-50 outline-none truncate"
        />
      </div>

      {/* Center: Undo / Redo / Grid / Reset */}
      <div className="hidden md:flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50/70 p-1">
        <button
          type="button"
          onClick={undo}
          disabled={history.length === 0}
          title="Undo (Ctrl+Z)"
          className="rounded-lg p-1.5 text-slate-700 hover:bg-white hover:shadow-sm disabled:opacity-35 disabled:hover:bg-transparent transition-all"
        >
          <Undo2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={redo}
          disabled={future.length === 0}
          title="Redo (Ctrl+Y)"
          className="rounded-lg p-1.5 text-slate-700 hover:bg-white hover:shadow-sm disabled:opacity-35 disabled:hover:bg-transparent transition-all"
        >
          <Redo2 className="h-4 w-4" />
        </button>
        <div className="h-4 w-px bg-slate-200 mx-0.5" />
        <button
          type="button"
          onClick={() => setShowGrid(!showGrid)}
          title="Toggle Center Guides"
          className={`rounded-lg p-1.5 transition-all ${
            showGrid
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-600 hover:bg-white"
          }`}
        >
          <Grid3X3 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onRequestReset}
          title="Reset Design"
          className="rounded-lg p-1.5 text-slate-600 hover:bg-white hover:text-rose-600 transition-all"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Right: Designs, Mockups, Save, Export */}
      <div className="flex items-center gap-2">
        <Link
          href="/designs"
          title="My Saved Designs"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <FolderHeart className="h-3.5 w-3.5 text-slate-500" />
          <span className="hidden lg:inline">My Designs</span>
        </Link>

        <button
          type="button"
          onClick={onOpenMockups}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Eye className="h-3.5 w-3.5 text-indigo-600" />
          <span className="hidden sm:inline">Mockups</span>
        </button>

        <button
          type="button"
          onClick={handleSaveProject}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          {justSaved ? (
            <BookmarkCheck className="h-3.5 w-3.5 text-emerald-600" />
          ) : (
            <Save className="h-3.5 w-3.5 text-slate-600" />
          )}
          <span className="hidden sm:inline">{justSaved ? "Saved" : "Save"}</span>
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-soft hover:bg-slate-800 transition-colors"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
}
