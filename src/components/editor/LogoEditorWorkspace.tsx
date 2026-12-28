"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PanelLeft, Sliders } from "lucide-react";
import { LOGO_TEMPLATES } from "@/data/templates";
import { localProjectRepository } from "@/lib/storage";
import { createBlankDocument, templateToDocument } from "@/lib/utilities";
import { useEditorStore } from "@/store/editor-store";
import { useToastStore } from "@/store/toast-store";
import { EditorTopBar } from "./EditorTopBar";
import { EditorLeftSidebar } from "./EditorLeftSidebar";
import { EditorCanvas } from "./EditorCanvas";
import { EditorRightSidebar } from "./EditorRightSidebar";
import { BrandMockupsModal } from "@/components/mockups/BrandMockupsModal";
import { ExportModal } from "@/components/shared/ExportModal";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";

export function LogoEditorWorkspace() {
  const searchParams = useSearchParams();
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const addToast = useToastStore((s) => s.addToast);

  const {
    document,
    selectedElementId,
    loadDocument,
    deleteElement,
    duplicateElement,
    updateElement,
    undo,
    redo,
    resetToBaseline,
  } = useEditorStore();

  const [mockupsOpen, setMockupsOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"none" | "left" | "right">("none");

  // Hydrate document from URL query (?templateId, ?projectId, ?source=draft, or ?blank=1)
  useEffect(() => {
    const templateId = searchParams.get("templateId");
    const projectId = searchParams.get("projectId");
    const source = searchParams.get("source");
    const blank = searchParams.get("blank");

    if (projectId) {
      const saved = localProjectRepository.getById(projectId);
      if (saved) {
        loadDocument(saved);
        return;
      }
    }

    if (templateId) {
      const tpl = LOGO_TEMPLATES.find((t) => t.id === templateId);
      if (tpl) {
        loadDocument(templateToDocument(tpl));
        return;
      }
    }

    if (source === "draft") {
      const draft = localProjectRepository.loadDraft();
      if (draft) {
        loadDocument(draft);
        return;
      }
    }

    if (blank === "1") {
      loadDocument(createBlankDocument("Untitled Logo"));
      return;
    }

    // Default: load existing draft if present, otherwise first featured template
    const draft = localProjectRepository.loadDraft();
    if (draft) {
      loadDocument(draft);
    } else {
      loadDocument(templateToDocument(LOGO_TEMPLATES[0]));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Global keyboard shortcuts inside editor
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
        return;
      }

      if (!selectedElementId) return;
      const currentEl = document.elements.find((el) => el.id === selectedElementId);
      if (!currentEl) return;

      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        deleteElement(selectedElementId);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "d") {
        e.preventDefault();
        duplicateElement(selectedElementId);
        return;
      }

      const step = e.shiftKey ? 10 : 2;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        updateElement(selectedElementId, { x: currentEl.x - step }, true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        updateElement(selectedElementId, { x: currentEl.x + step }, true);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        updateElement(selectedElementId, { y: currentEl.y - step }, true);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        updateElement(selectedElementId, { y: currentEl.y + step }, true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [deleteElement, document.elements, duplicateElement, redo, selectedElementId, undo, updateElement]);

  const focusRightTextEditor = () => {
    setMobilePanel("right");
    setTimeout(() => {
      textInputRef.current?.focus();
      textInputRef.current?.select();
    }, 50);
  };

  return (
    <div className="h-screen flex flex-col bg-slate-100 overflow-hidden">
      <EditorTopBar
        onOpenMockups={() => setMockupsOpen(true)}
        onOpenExport={() => setExportOpen(true)}
        onRequestReset={() => setResetOpen(true)}
      />

      {/* Mobile Panel Toggles */}
      <div className="lg:hidden flex items-center justify-between border-b border-slate-200 bg-white px-3 py-1.5">
        <button
          type="button"
          onClick={() => setMobilePanel(mobilePanel === "left" ? "none" : "left")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
            mobilePanel === "left" ? "bg-indigo-50 text-indigo-700" : "text-slate-700"
          }`}
        >
          <PanelLeft className="h-3.5 w-3.5" />
          Tools & Elements
        </button>
        <button
          type="button"
          onClick={() => setMobilePanel(mobilePanel === "right" ? "none" : "right")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
            mobilePanel === "right" ? "bg-indigo-50 text-indigo-700" : "text-slate-700"
          }`}
        >
          <Sliders className="h-3.5 w-3.5" />
          Inspector & Layers
        </button>
      </div>

      {/* Main 3-Pane Studio */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Desktop Left Sidebar */}
        <div className="hidden lg:flex h-full">
          <EditorLeftSidebar />
        </div>

        {/* Mobile Left Drawer */}
        {mobilePanel === "left" && (
          <div className="lg:hidden absolute inset-y-0 left-0 z-40 flex shadow-float">
            <EditorLeftSidebar />
          </div>
        )}

        {/* Center Canvas */}
        <EditorCanvas onRequestInlineTextEdit={focusRightTextEditor} />

        {/* Desktop Right Sidebar */}
        <div className="hidden lg:flex h-full">
          <EditorRightSidebar textInputRef={textInputRef} />
        </div>

        {/* Mobile Right Drawer */}
        {mobilePanel === "right" && (
          <div className="lg:hidden absolute inset-y-0 right-0 z-40 flex shadow-float">
            <EditorRightSidebar textInputRef={textInputRef} />
          </div>
        )}
      </div>

      <BrandMockupsModal
        open={mockupsOpen}
        document={document}
        onClose={() => setMockupsOpen(false)}
        onOpenExport={() => setExportOpen(true)}
      />

      <ExportModal
        open={exportOpen}
        document={document}
        onClose={() => setExportOpen(false)}
      />

      <ConfirmDialog
        open={resetOpen}
        title="Reset logo design?"
        description="This will revert your canvas back to its initial state. You can still undo right after if needed."
        confirmLabel="Reset Design"
        destructive
        onCancel={() => setResetOpen(false)}
        onConfirm={() => {
          resetToBaseline();
          setResetOpen(false);
          addToast({ type: "info", title: "Design reset to starting state" });
        }}
      />
    </div>
  );
}
