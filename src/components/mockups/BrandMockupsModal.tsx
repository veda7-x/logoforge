"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Layers, X } from "lucide-react";
import { LogoDocument } from "@/types/logo";
import { BrandMockupGallery } from "./BrandMockupGallery";

interface BrandMockupsModalProps {
  open: boolean;
  document: LogoDocument;
  onClose: () => void;
  onOpenExport?: () => void;
}

export function BrandMockupsModal({
  open,
  document,
  onClose,
  onOpenExport,
}: BrandMockupsModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col rounded-2xl border border-slate-200 bg-white shadow-float overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Layers className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Brand Mockup Previews — {document.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Live SVG rendering across print, apparel, digital, and signage surfaces
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {onOpenExport && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenExport();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export Logo
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
                  aria-label="Close mockups"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6">
              <BrandMockupGallery document={document} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
