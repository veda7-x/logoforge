"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Cpu,
  Download,
  Dumbbell,
  Eye,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Palette,
  Shirt,
  Sliders,
  Sparkles,
  Utensils,
} from "lucide-react";
import { LOGO_TEMPLATES } from "@/data/templates";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import { templateToDocument } from "@/lib/utilities";
import { BrandMockupsModal } from "@/components/mockups/BrandMockupsModal";
import { LogoDocument } from "@/types/logo";

const POPULAR_CATEGORIES = [
  { name: "Technology", query: "Technology", icon: Cpu, count: "SaaS, AI & Dev" },
  { name: "Fashion", query: "Fashion", icon: Shirt, count: "Apparel & Atelier" },
  { name: "Food and Restaurants", query: "Food", icon: Utensils, count: "Cafes & Dining" },
  { name: "Education", query: "Education", icon: GraduationCap, count: "EdTech & Schools" },
  { name: "Healthcare", query: "Healthcare", icon: HeartPulse, count: "Clinics & Care" },
  { name: "Gaming", query: "Gaming", icon: Gamepad2, count: "Esports & Indie" },
  { name: "Finance", query: "Finance", icon: Landmark, count: "Fintech & Capital" },
  { name: "Fitness", query: "Fitness", icon: Dumbbell, count: "Gyms & Training" },
  { name: "Photography", query: "Photography", icon: Camera, count: "Studios & Film" },
  { name: "Real Estate", query: "Real Estate", icon: Building2, count: "Property & Homes" },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Enter your brand details",
    description:
      "Share your business name, industry, optional tagline, and a quick description of what makes your brand unique.",
  },
  {
    step: "02",
    title: "Choose your preferred style",
    description:
      "Pick from minimalist, luxury, geometric, vintage, futuristic, or playful directions to generate tailored concepts.",
  },
  {
    step: "03",
    title: "Customize your logo",
    description:
      "Refine fonts, vector icons, geometric shapes, spacing, rotation, and colors inside the interactive SVG studio.",
  },
  {
    step: "04",
    title: "Download your design",
    description:
      "Preview your mark across real-world mockups and export crisp SVG or high-resolution transparent PNG files.",
  },
];

const PLATFORM_FEATURES = [
  {
    icon: Sparkles,
    title: "AI-powered logo concepts",
    description:
      "Turn a brief brand description into structured vector lockups with smart icon, palette, and typography pairings.",
  },
  {
    icon: Palette,
    title: "Professional templates",
    description:
      "Explore 25+ handcrafted, original SVG logo templates spanning tech, fashion, food, finance, gaming, and more.",
  },
  {
    icon: Sliders,
    title: "Advanced customization",
    description:
      "Direct canvas drag, resize, rotation, snap guides, custom fonts, layer ordering, and full undo/redo history.",
  },
  {
    icon: Eye,
    title: "Instant previews",
    description:
      "Inspect your logo on light, dark, and transparent canvases plus realistic business cards, apparel, websites, and signage.",
  },
  {
    icon: Download,
    title: "High-quality downloads",
    description:
      "Export clean scalable SVG files and crisp PNGs up to 4096×4096 px with optional transparent alpha backgrounds.",
  },
  {
    icon: CheckCircle2,
    title: "Saved workspace projects",
    description:
      "Save, duplicate, rename, and reopen your brand concepts anytime in My Designs—zero design experience needed.",
  },
];

export function HomeSections() {
  const [mockupDoc, setMockupDoc] = useState<LogoDocument | null>(null);
  const featuredTemplates = LOGO_TEMPLATES.slice(0, 8);

  return (
    <>
      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Browse By Industry
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Popular Categories
            </h2>
          </div>
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            View all templates
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {POPULAR_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={`/templates?category=${encodeURIComponent(cat.query)}`}
                className="group rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">{cat.name}</h3>
                <p className="mt-0.5 text-xs text-slate-500">{cat.count}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Templates */}
      <section className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Curated Studio Library
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Featured Logo Templates
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Every template is built with editable SVG vector shapes, icons, and typography.
              </p>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors self-start sm:self-auto"
            >
              Explore 25+ Templates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTemplates.map((tpl) => {
              const doc = templateToDocument(tpl);
              return (
                <div
                  key={tpl.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-card"
                >
                  <div className="relative aspect-square overflow-hidden border-b border-slate-100 bg-slate-50">
                    <LogoSvgPreview document={doc} />
                    <div className="absolute inset-0 bg-slate-900/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4">
                      <Link
                        href={`/editor?templateId=${tpl.id}`}
                        className="w-full max-w-[180px] text-center rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
                      >
                        Customize in Editor
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMockupDoc(doc)}
                        className="w-full max-w-[180px] rounded-xl border border-white/30 bg-slate-900/70 px-4 py-2 text-xs font-medium text-white hover:bg-slate-900 transition-colors"
                      >
                        Preview Mockups
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 truncate">{tpl.name}</h3>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 shrink-0">
                        {tpl.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-1">{tpl.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Simple 4-Step Workflow
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            How It Works
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Go from brand idea to launch-ready vector identity in a few focused minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
            >
              <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                STEP {item.step}
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Built For Precision
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Everything You Need to Launch Your Brand
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-indigo-600 shadow-soft">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">{feat.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-12">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to craft your brand mark?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
              Generate tailored logo concepts with AI-assisted presets or jump straight into the
              vector SVG studio.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/generate"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <Sparkles className="h-4 w-4 text-indigo-600" />
                Generate Concepts
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
              >
                Browse Templates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {mockupDoc && (
        <BrandMockupsModal
          open={Boolean(mockupDoc)}
          document={mockupDoc}
          onClose={() => setMockupDoc(null)}
        />
      )}
    </>
  );
}
