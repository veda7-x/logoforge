"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, Palette, Pencil, Search, Sparkles, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LOGO_TEMPLATES, TEMPLATE_CATEGORIES } from "@/data/templates";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import {
  applyBrandKitToDocument,
  createDefaultBrandKit,
  templateToDocument,
} from "@/lib/utilities";
import { BrandMockupsModal } from "@/components/mockups/BrandMockupsModal";
import { LogoCategory, LogoDocument, LogoStyle } from "@/types/logo";
import { useUserStore } from "@/store/user-store";
import { localProjectRepository } from "@/lib/storage";

const STYLES: Array<"All" | LogoStyle> = [
  "All",
  "Minimalist",
  "Modern",
  "Luxury",
  "Vintage",
  "Geometric",
  "Abstract",
  "Playful",
  "Corporate",
  "Elegant",
  "Futuristic",
];

function TemplatesLibraryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("category") as LogoCategory) || "All";

  const { user, hydrate } = useUserStore();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<LogoCategory>(
    TEMPLATE_CATEGORIES.includes(initialCat) ? initialCat : "All"
  );
  const [selectedStyle, setSelectedStyle] = useState<"All" | LogoStyle>("All");
  const [mockupDoc, setMockupDoc] = useState<LogoDocument | null>(null);

  // Allow any visitor or signed-in user to live-preview templates with their own brand name
  const [customBrandInput, setCustomBrandInput] = useState("");
  const [personalizeEnabled, setPersonalizeEnabled] = useState(true);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (user?.brandKit.brandName) {
      setCustomBrandInput(user.brandKit.brandName);
      setPersonalizeEnabled(user.brandKit.applyToTemplates);
    }
  }, [user]);

  const activeBrandKit = useMemo(() => {
    const base = user?.brandKit ?? createDefaultBrandKit(customBrandInput);
    return {
      ...base,
      brandName: customBrandInput.trim(),
    };
  }, [customBrandInput, user]);

  const isPersonalized = personalizeEnabled && activeBrandKit.brandName.length > 0;

  const filteredTemplates = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LOGO_TEMPLATES.filter((tpl) => {
      const catMatch = selectedCategory === "All" || tpl.category === selectedCategory;
      const styleMatch = selectedStyle === "All" || tpl.style === selectedStyle;
      const queryMatch =
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q) ||
        tpl.style.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && styleMatch && queryMatch;
    });
  }, [search, selectedCategory, selectedStyle]);

  const handleOpenTemplate = (doc: LogoDocument, templateId: string) => {
    if (isPersonalized) {
      localProjectRepository.saveDraft(doc);
      router.push("/editor?source=draft");
    } else {
      router.push(`/editor?templateId=${templateId}`);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Vector Template Library
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
            Explore {LOGO_TEMPLATES.length} Logo Templates
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            Every design is crafted with editable SVG shapes, icons, and fonts. Preview any
            template with your own brand name before editing.
          </p>
        </div>

        <Link
          href="/generate"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-slate-800 transition-colors self-start md:self-auto"
        >
          <Sparkles className="h-4 w-4 text-indigo-300" />
          Generate Custom Concepts
        </Link>
      </div>

      {/* Live Brand Personalization Strip */}
      <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 mb-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-indigo-200 text-indigo-600">
            <Palette className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-900">
              Preview templates with your brand name
            </p>
            <p className="text-[11px] text-slate-500">
              {user
                ? "Synced with your Account Brand Kit."
                : "Type your brand name below or sign in to save your Brand Kit."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={customBrandInput}
            onChange={(e) => {
              setCustomBrandInput(e.target.value);
              if (!personalizeEnabled && e.target.value.trim()) {
                setPersonalizeEnabled(true);
              }
            }}
            placeholder="Type your brand name..."
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 w-48 sm:w-56"
          />
          {customBrandInput.trim() && (
            <button
              type="button"
              onClick={() => setPersonalizeEnabled(!personalizeEnabled)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                personalizeEnabled
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              {personalizeEnabled ? "Personalized: ON" : "Personalized: OFF"}
            </button>
          )}
          <Link
            href="/account"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            {user ? "Edit Brand Kit" : "Sign In"}
          </Link>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates by name, industry, or keyword (e.g. coffee, tech, luxury)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-9 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={selectedStyle}
            onChange={(e) => setSelectedStyle(e.target.value as "All" | LogoStyle)}
            aria-label="Filter by style"
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500 focus:bg-white sm:w-48"
          >
            {STYLES.map((st) => (
              <option key={st} value={st}>
                {st === "All" ? "All Styles" : `${st} Style`}
              </option>
            ))}
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {TEMPLATE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
        <span>
          Showing <strong>{filteredTemplates.length}</strong> of {LOGO_TEMPLATES.length} templates
          {isPersonalized && (
            <span className="ml-1.5 text-indigo-600 font-medium">
              · Previewing for &ldquo;{activeBrandKit.brandName}&rdquo;
            </span>
          )}
        </span>
        {(selectedCategory !== "All" || selectedStyle !== "All" || search) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedStyle("All");
              setSearch("");
            }}
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Template Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">
          <p className="text-base font-semibold text-slate-900">No matching templates found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing a filter or generate bespoke logo concepts with your brand name.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedStyle("All");
                setSearch("");
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Show All Templates
            </button>
            <Link
              href="/generate"
              className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Generate With AI
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredTemplates.map((tpl) => {
            const baseDoc = templateToDocument(tpl);
            const doc = isPersonalized
              ? applyBrandKitToDocument(baseDoc, activeBrandKit)
              : baseDoc;

            return (
              <div
                key={tpl.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-all hover:shadow-card"
              >
                <div className="relative aspect-square overflow-hidden border-b border-slate-100 bg-slate-50">
                  <LogoSvgPreview document={doc} />
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4">
                    <button
                      type="button"
                      onClick={() => handleOpenTemplate(doc, tpl.id)}
                      className="w-full max-w-[180px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Open in Editor
                    </button>
                    <button
                      type="button"
                      onClick={() => setMockupDoc(doc)}
                      className="w-full max-w-[180px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/30 bg-slate-900/75 px-4 py-2 text-xs font-medium text-white hover:bg-slate-900 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview Mockups
                    </button>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-semibold text-slate-900 truncate">
                        {tpl.name}
                      </h2>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 shrink-0">
                        {tpl.style}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2">{tpl.description}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-400">{tpl.category}</span>
                    <button
                      type="button"
                      onClick={() => handleOpenTemplate(doc, tpl.id)}
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      Customize →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {mockupDoc && (
        <BrandMockupsModal
          open={Boolean(mockupDoc)}
          document={mockupDoc}
          onClose={() => setMockupDoc(null)}
        />
      )}
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
              Loading Template Library...
            </div>
          }
        >
          <TemplatesLibraryContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
