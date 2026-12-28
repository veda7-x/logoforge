"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock, Info, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useToastStore } from "@/store/toast-store";

interface PlanFeature {
  label: string;
  availability: "available" | "upcoming";
}

interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  ctaLabel: string;
  highlighted?: boolean;
  features: PlanFeature[];
}

const PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    description: "Everything you need to explore templates, customize vectors, and export logos.",
    ctaLabel: "Start Creating Free",
    features: [
      { label: "Basic & curated SVG templates", availability: "available" },
      { label: "Full vector text, icon & shape editing", availability: "available" },
      { label: "Standard PNG & SVG downloads", availability: "available" },
      { label: "Local browser project saving", availability: "available" },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Most Popular",
    monthlyPrice: 19,
    annualPrice: 15,
    description: "For founders and creators building a cohesive brand identity kit.",
    ctaLabel: "Try Pro Workspace (Demo)",
    highlighted: true,
    features: [
      { label: "All 25+ premium studio templates", availability: "available" },
      { label: "Advanced typography, spacing & rotation", availability: "available" },
      { label: "High-resolution 2048px & 4096px PNGs", availability: "available" },
      { label: "Transparent alpha PNG exports", availability: "available" },
      { label: "Cloud sync & unlimited saved projects", availability: "upcoming" },
    ],
  },
  {
    id: "business",
    name: "Business",
    monthlyPrice: 49,
    annualPrice: 39,
    description: "For agencies, studios, and teams managing multiple client brand systems.",
    ctaLabel: "Select Business (Demo)",
    features: [
      { label: "Full 7-surface brand mockup previews", availability: "available" },
      { label: "Multiple brand workspaces in My Designs", availability: "available" },
      { label: "Expanded vector & ultra-HD exports", availability: "available" },
      { label: "Live AI image/vector API generation", availability: "upcoming" },
      { label: "Team collaboration & brand guidelines PDF", availability: "upcoming" },
    ],
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const [selectedDemoPlan, setSelectedDemoPlan] = useState<string | null>(null);
  const addToast = useToastStore((s) => s.addToast);

  const handlePlanSelect = (plan: PricingPlan) => {
    setSelectedDemoPlan(plan.id);
    if (plan.id === "free") {
      addToast({
        type: "success",
        title: "Free plan active",
        description: "All core studio features are unlocked right now in your browser.",
      });
    } else {
      addToast({
        type: "info",
        title: `${plan.name} Plan (Demo Preview)`,
        description:
          "Demo pricing only—no payment required. Studio tools are unlocked for evaluation.",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Transparent Demo Pricing
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Simple Plans for Every Stage of Your Brand
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Currently running in interactive demo mode—all available editor, mockup, and export
            features can be tested immediately without a credit card.
          </p>

          {/* Billing Toggle */}
          <div className="mt-7 inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-soft">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                !annual ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                annual ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Annual <span className="text-indigo-400 ml-1">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            const isSelected = selectedDemoPlan === plan.id;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-3xl border p-7 transition-shadow ${
                  plan.highlighted
                    ? "border-slate-900 bg-white shadow-card ring-1 ring-slate-900"
                    : "border-slate-200 bg-white shadow-soft"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white">
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>
                  <p className="mt-1.5 text-sm text-slate-500 min-h-[40px]">{plan.description}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-slate-900">
                      ${price}
                    </span>
                    <span className="text-xs font-medium text-slate-500">/ month</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {price === 0
                      ? "Free forever for local studio use"
                      : annual
                      ? "Billed annually (demo preview)"
                      : "Billed monthly (demo preview)"}
                  </p>
                </div>

                <ul className="mt-7 space-y-3 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat.label} className="flex items-start justify-between gap-2 text-sm">
                      <span className="flex items-start gap-2.5 text-slate-700">
                        {feat.availability === "available" ? (
                          <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Clock className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            feat.availability === "upcoming" ? "text-slate-500" : "text-slate-700"
                          }
                        >
                          {feat.label}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                          feat.availability === "available"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {feat.availability === "available" ? "Available" : "Planned"}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handlePlanSelect(plan)}
                    className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      plan.highlighted
                        ? "bg-slate-900 text-white hover:bg-slate-800"
                        : "border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {isSelected ? "Selected (Demo Active)" : plan.ctaLabel}
                  </button>
                  <Link
                    href="/editor"
                    className="block text-center text-xs font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    Open Logo Editor →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transparency Banner */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3 max-w-3xl mx-auto">
          <Info className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-900">About Demo Pricing:</strong> Payments and cloud
            database syncing are intentionally not wired to a billing processor in this release.
            Features marked <em>Available</em> work fully in your browser today, while features
            marked <em>Planned</em> indicate upcoming cloud-tier integrations.
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
