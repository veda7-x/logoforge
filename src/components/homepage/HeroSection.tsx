"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Wand2 } from "lucide-react";
import { LOGO_TEMPLATES } from "@/data/templates";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import { applyBrandKitToDocument, templateToDocument } from "@/lib/utilities";
import { useUserStore } from "@/store/user-store";

const HERO_INDUSTRIES = [
  "Technology",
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
];

export function HeroSection() {
  const router = useRouter();
  const { user, hydrate } = useUserStore();
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("Technology");
  const [description, setDescription] = useState("");

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (user?.brandKit.brandName && !businessName) {
      setBusinessName(user.brandKit.brandName);
      if (user.brandKit.industry && HERO_INDUSTRIES.includes(user.brandKit.industry)) {
        setIndustry(user.brandKit.industry);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const previewTemplates = LOGO_TEMPLATES.slice(0, 6);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (businessName.trim()) params.set("name", businessName.trim());
    params.set("industry", industry);
    if (description.trim()) params.set("description", description.trim());
    router.push(`/generate?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Headline + Creation Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span>Vector SVG Studio · Instant Mockups & HD Exports</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Your Brand Deserves a Logo That Stands Out.
            </h1>

            <p className="mt-5 max-w-2xl text-base text-slate-600 sm:text-lg leading-relaxed">
              Create beautiful, memorable, professional logos in minutes. No design experience
              required.
            </p>

            {/* Prominent Creation Input Card */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-card"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="hero-brand-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Business Name
                  </label>
                  <input
                    id="hero-brand-name"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Northstar Labs"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hero-industry"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Industry / Category
                  </label>
                  <select
                    id="hero-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 transition-all"
                  >
                    {HERO_INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="hero-description"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Describe your brand
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="hero-description"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. Modern cloud security platform for engineering teams"
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 transition-all"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-slate-800 transition-colors shrink-0"
                  >
                    <Wand2 className="h-4 w-4 text-indigo-300" />
                    Create My Logo
                  </button>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>Generates multiple vector concepts ready for customization</span>
                <Link
                  href="/editor"
                  className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Or start from blank canvas
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </form>
          </motion.div>

          {/* Right Column: Curated Live SVG Previews */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3.5">
                {previewTemplates.map((tpl) => {
                  const baseDoc = templateToDocument(tpl);
                  const doc =
                    user?.brandKit.brandName && user.brandKit.applyToTemplates
                      ? applyBrandKitToDocument(baseDoc, user.brandKit)
                      : baseDoc;
                  return (
                    <Link
                      key={tpl.id}
                      href={`/editor?templateId=${tpl.id}`}
                      className="group relative aspect-square overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
                    >
                      <LogoSvgPreview document={doc} />
                      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-slate-900/85 px-3 py-2 text-[11px] font-medium text-white transition-transform duration-200 group-hover:translate-y-0 flex items-center justify-between">
                        <span className="truncate">{tpl.name}</span>
                        <span className="text-indigo-300 shrink-0">Edit →</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
