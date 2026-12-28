"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookmarkPlus,
  Check,
  Eye,
  Info,
  Loader2,
  Pencil,
  Sparkles,
  Wand2,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { generateLogoConcepts } from "@/lib/logo-generator";
import { GeneratedConcept, LogoDocument, LogoStyle } from "@/types/logo";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import { localProjectRepository } from "@/lib/storage";
import { useToastStore } from "@/store/toast-store";
import { useUserStore } from "@/store/user-store";
import { BrandMockupsModal } from "@/components/mockups/BrandMockupsModal";

const LOGO_STYLES: LogoStyle[] = [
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

const INDUSTRIES = [
  "Technology",
  "Business",
  "Fashion",
  "Food & Restaurants",
  "Education",
  "Healthcare",
  "Gaming",
  "Finance",
  "Fitness",
  "Photography",
  "Real Estate",
  "Beauty",
  "Travel",
  "Personal branding",
];

const COLOR_SWATCHES = [
  { name: "Indigo", hex: "#4F46E5" },
  { name: "Obsidian", hex: "#0F172A" },
  { name: "Emerald", hex: "#059669" },
  { name: "Amber", hex: "#D97706" },
  { name: "Crimson", hex: "#E11D48" },
  { name: "Cyan", hex: "#0891B2" },
  { name: "Plum", hex: "#7E22CE" },
  { name: "Terracotta", hex: "#C2410C" },
];

function GenerateStudioContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const addToast = useToastStore((s) => s.addToast);
  const { user, hydrate } = useUserStore();

  const [brandName, setBrandName] = useState(searchParams.get("name") || "");
  const [industry, setIndustry] = useState(searchParams.get("industry") || "Technology");
  const [description, setDescription] = useState(searchParams.get("description") || "");
  const [tagline, setTagline] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [style, setStyle] = useState<LogoStyle>("Modern");
  const [preferredColors, setPreferredColors] = useState<string[]>(["#4F46E5", "#0F172A"]);
  const [prefilledFromKit, setPrefilledFromKit] = useState(false);

  const [loading, setLoading] = useState(false);
  const [concepts, setConcepts] = useState<GeneratedConcept[]>([]);
  const [providerInfo, setProviderInfo] = useState<{ mode: string; label: string } | null>(null);
  const [mockupDoc, setMockupDoc] = useState<LogoDocument | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const hasQueryName = Boolean(searchParams.get("name"));
    if (!hasQueryName && user?.brandKit.brandName && !brandName) {
      setBrandName(user.brandKit.brandName);
      if (user.brandKit.tagline) setTagline(user.brandKit.tagline);
      if (user.brandKit.industry) setIndustry(user.brandKit.industry);
      if (user.brandKit.preferredStyle) setStyle(user.brandKit.preferredStyle);
      if (user.brandKit.accentColor) {
        setPreferredColors([user.brandKit.accentColor, user.brandKit.primaryColor || "#0F172A"]);
      }
      setPrefilledFromKit(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const runGeneration = async (overrideName?: string) => {
    const activeName = (overrideName ?? brandName).trim();
    if (!activeName) {
      addToast({
        type: "error",
        title: "Enter a business or brand name",
        description: "Your brand name is needed to compose custom logo concepts.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await generateLogoConcepts({
        brandName: activeName,
        industry,
        description,
        preferredColors,
        style,
        targetAudience,
        tagline,
      });
      setConcepts(res.concepts);
      setProviderInfo({ mode: res.mode, label: res.providerLabel });
    } catch (err) {
      addToast({
        type: "error",
        title: "Generation error",
        description: err instanceof Error ? err.message : "Could not generate concepts.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialName = searchParams.get("name");
    if (initialName && initialName.trim()) {
      setBrandName(initialName);
      runGeneration(initialName);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleColor = (hex: string) => {
    setPreferredColors((prev) => {
      if (prev.includes(hex)) {
        return prev.length > 1 ? prev.filter((c) => c !== hex) : prev;
      }
      return prev.length >= 2 ? [prev[1], hex] : [...prev, hex];
    });
  };

  const handleOpenInEditor = (doc: LogoDocument) => {
    localProjectRepository.saveDraft(doc);
    router.push("/editor?source=draft");
  };

  const handleSaveConcept = (doc: LogoDocument) => {
    localProjectRepository.save(doc);
    addToast({
      type: "success",
      title: "Saved to My Designs",
      description: `"${doc.name}" is now available in your saved projects.`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Logo Concept Studio</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            Generate Tailored Logo Concepts
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            Describe your brand and select a visual direction. Every generated concept is pure
            editable SVG vector artwork.
          </p>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-600 max-w-sm">
          <Info className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
          <span>
            Running in <strong>Demo Concept Mode</strong> (local vector composition engine). Ready
            for live AI API integration via <code className="font-mono text-[11px]">/api/generate</code>.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Brief Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runGeneration();
          }}
          className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-5 h-fit"
        >
          {prefilledFromKit && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-[11px] font-medium text-indigo-800 flex items-center justify-between gap-2">
              <span>Pre-filled from your Account Brand Kit</span>
              <span className="font-semibold">{user?.brandKit.brandName}</span>
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Business or Brand Name *
            </label>
            <input
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="e.g. Aether Labs"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Optional Tagline
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. DESIGNED FOR SPEED"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Target Audience
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Startup founders, designers"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Brand Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what you offer, your values, or icon imagery (e.g. cloud, leaf, shield, camera)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Logo Style
            </label>
            <div className="flex flex-wrap gap-1.5">
              {LOGO_STYLES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStyle(st)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    style === st
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-700">
                Preferred Colors (pick up to 2)
              </label>
              <span className="text-[11px] text-slate-400">{preferredColors.length}/2</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {COLOR_SWATCHES.map((swatch) => {
                const active = preferredColors.includes(swatch.hex);
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => toggleColor(swatch.hex)}
                    title={swatch.name}
                    className={`relative h-8 w-8 rounded-full border-2 transition-transform ${
                      active
                        ? "border-slate-900 scale-110"
                        : "border-white shadow-sm hover:scale-105"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {active && (
                      <Check className="h-3.5 w-3.5 text-white mx-auto drop-shadow" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-slate-800 disabled:opacity-60 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating Concepts...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4 text-indigo-300" />
                Generate Logo Concepts
              </>
            )}
          </button>
        </form>

        {/* Right Concepts Grid */}
        <div className="lg:col-span-8">
          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-16 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto" />
              <p className="mt-4 text-sm font-semibold text-slate-900">
                Composing vector logo concepts...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Matching industry marks, typography weights, and color contrast
              </p>
            </div>
          ) : concepts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 sm:p-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Sparkles className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                Ready to generate your brand concepts
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                Fill in your brand name and choose a style on the left to generate 6 editable
                vector logo concepts tailored to your business.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {providerInfo && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
                  <span>
                    Showing <strong>{concepts.length} concepts</strong> for{" "}
                    <strong>{brandName}</strong> ({style})
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                    {providerInfo.label}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {concepts.map((concept, idx) => (
                  <motion.div
                    key={concept.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft"
                  >
                    <div className="aspect-square border-b border-slate-100 bg-slate-50 overflow-hidden">
                      <LogoSvgPreview document={concept.document} />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-slate-900">
                            {concept.title}
                          </h3>
                          <span className="text-[11px] font-medium text-slate-500">
                            {concept.palette.name}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {concept.rationale}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleOpenInEditor(concept.document)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Customize
                        </button>
                        <button
                          type="button"
                          onClick={() => setMockupDoc(concept.document)}
                          title="Preview on mockups"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Mockups
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveConcept(concept.document)}
                          title="Save to My Designs"
                          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          <BookmarkPlus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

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

export default function GeneratePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
              Loading AI Concept Studio...
            </div>
          }
        >
          <GenerateStudioContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
