"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Download,
  Eye,
  FolderHeart,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { localProjectRepository } from "@/lib/storage";
import { LogoDocument } from "@/types/logo";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import { formatRelativeDate, templateToDocument } from "@/lib/utilities";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { BrandMockupsModal } from "@/components/mockups/BrandMockupsModal";
import { ExportModal } from "@/components/shared/ExportModal";
import { useToastStore } from "@/store/toast-store";
import { LOGO_TEMPLATES } from "@/data/templates";

export default function MyDesignsPage() {
  const [projects, setProjects] = useState<LogoDocument[]>([]);
  const [mounted, setMounted] = useState(false);

  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<LogoDocument | null>(null);
  const [mockupDoc, setMockupDoc] = useState<LogoDocument | null>(null);
  const [exportDoc, setExportDoc] = useState<LogoDocument | null>(null);

  const addToast = useToastStore((s) => s.addToast);

  const refresh = () => {
    setProjects(localProjectRepository.list());
  };

  useEffect(() => {
    refresh();
    setMounted(true);
  }, []);

  const handleDuplicate = (doc: LogoDocument) => {
    const copy = localProjectRepository.duplicate(doc.id);
    if (copy) {
      refresh();
      addToast({
        type: "success",
        title: "Project duplicated",
        description: `Created "${copy.name}".`,
      });
    }
  };

  const handleStartRename = (doc: LogoDocument) => {
    setRenamingId(doc.id);
    setRenameValue(doc.name);
  };

  const handleSaveRename = (id: string) => {
    if (!renameValue.trim()) return;
    localProjectRepository.rename(id, renameValue);
    setRenamingId(null);
    refresh();
    addToast({ type: "success", title: "Project renamed" });
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    localProjectRepository.remove(deleteTarget.id);
    addToast({
      type: "info",
      title: `Deleted "${deleteTarget.name}"`,
    });
    setDeleteTarget(null);
    refresh();
  };

  const handleSeedSamples = () => {
    LOGO_TEMPLATES.slice(0, 3).forEach((tpl) => {
      localProjectRepository.save(templateToDocument(tpl));
    });
    refresh();
    addToast({
      type: "success",
      title: "Added 3 starter projects",
      description: "Open any design in the editor to customize it.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Saved Workspace
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
              My Designs
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Your saved logos stored locally in this browser. Reopen, duplicate, preview on
              mockups, or export anytime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/generate"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              AI Generator
            </Link>
            <Link
              href="/editor?blank=1"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-soft hover:bg-slate-800 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              New Blank Logo
            </Link>
          </div>
        </div>

        {!mounted ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-14 text-center text-sm text-slate-500">
            Loading saved designs...
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 sm:p-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
              <FolderHeart className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900">No saved designs yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Start from a curated template, generate concepts with AI, or save a logo inside the
              editor to see it here.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/templates"
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Explore Templates
              </Link>
              <button
                type="button"
                onClick={handleSeedSamples}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Add Sample Projects
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-card"
              >
                <div
                  className={`relative aspect-[4/3] border-b border-slate-100 overflow-hidden ${
                    doc.canvas.transparentBackground ? "checkerboard-bg" : "bg-slate-50"
                  }`}
                >
                  <LogoSvgPreview document={doc} />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {renamingId === doc.id ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          autoFocus
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSaveRename(doc.id);
                            if (e.key === "Escape") setRenamingId(null);
                          }}
                          className="flex-1 rounded-lg border border-indigo-400 px-2.5 py-1 text-sm font-semibold text-slate-900 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveRename(doc.id)}
                          className="rounded-lg bg-slate-900 p-1.5 text-white hover:bg-slate-800"
                          aria-label="Save name"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setRenamingId(null)}
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50"
                          aria-label="Cancel rename"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="text-sm font-semibold text-slate-900 truncate max-w-[200px]">
                            {doc.name}
                          </h2>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Updated {formatRelativeDate(doc.updatedAt)} · {doc.elements.length} layers
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleStartRename(doc)}
                          title="Rename project"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <Link
                      href={`/editor?projectId=${doc.id}`}
                      className="flex-1 text-center rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      Open in Editor
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMockupDoc(doc)}
                      title="Mockup Previews"
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExportDoc(doc)}
                      title="Export PNG / SVG"
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDuplicate(doc)}
                      title="Duplicate project"
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(doc)}
                      title="Delete project"
                      className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This permanently removes the saved logo from your browser storage."
        confirmLabel="Delete Project"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />

      {mockupDoc && (
        <BrandMockupsModal
          open={Boolean(mockupDoc)}
          document={mockupDoc}
          onClose={() => setMockupDoc(null)}
          onOpenExport={() => {
            setExportDoc(mockupDoc);
          }}
        />
      )}

      {exportDoc && (
        <ExportModal
          open={Boolean(exportDoc)}
          document={exportDoc}
          onClose={() => setExportDoc(null)}
        />
      )}
    </div>
  );
}
