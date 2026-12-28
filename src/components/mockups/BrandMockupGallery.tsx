"use client";

import { useEffect, useState } from "react";
import { LogoDocument } from "@/types/logo";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import { isDarkColor } from "@/lib/utilities";
import { useUserStore } from "@/store/user-store";

type MockupFilter =
  | "All"
  | "Business Cards"
  | "Apparel"
  | "Website"
  | "Packaging"
  | "Shopping Bag"
  | "Store Signage"
  | "Social Profile";

const FILTERS: MockupFilter[] = [
  "All",
  "Business Cards",
  "Apparel",
  "Website",
  "Packaging",
  "Shopping Bag",
  "Store Signage",
  "Social Profile",
];

interface BrandMockupGalleryProps {
  document: LogoDocument;
}

export function BrandMockupGallery({ document }: BrandMockupGalleryProps) {
  const [filter, setFilter] = useState<MockupFilter>("All");
  const { user, hydrate } = useUserStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const isDarkBg = !document.canvas.transparentBackground && isDarkColor(document.canvas.backgroundColor);
  const displayOwner = user?.name || "Jordan Rivera";
  const displayRole = user?.role || "Creative Director";
  const displayEmail =
    user?.email ||
    `hello@${(document.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "brand").slice(0, 14)}.co`;
  const displayDomain =
    user?.brandKit.websiteUrl ||
    `https://${(document.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "brand").slice(0, 18)}.studio`;

  const show = (name: MockupFilter) => filter === "All" || filter === name;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filter === item
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Business Cards */}
        {show("Business Cards") && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 flex flex-col justify-between">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                01 · Business Cards
              </span>
              <span className="text-[11px] text-slate-400">3.5 × 2 in Matte Stock</span>
            </div>
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 py-4">
              {/* Front */}
              <div
                className="w-56 h-32 rounded-xl shadow-card border border-slate-200/80 flex items-center justify-center p-4"
                style={{
                  backgroundColor: isDarkBg ? document.canvas.backgroundColor : "#FFFFFF",
                }}
              >
                <div className="w-24 h-24">
                  <LogoSvgPreview document={document} forceTransparent />
                </div>
              </div>
              {/* Back */}
              <div className="w-56 h-32 rounded-xl bg-slate-900 text-white shadow-card p-4 flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-indigo-300 truncate">
                    {document.name}
                  </span>
                  <div className="w-6 h-6 rounded bg-white/10 p-1 shrink-0">
                    <LogoSvgPreview document={document} forceTransparent />
                  </div>
                </div>
                <div className="space-y-0.5 text-[10px] text-slate-300 min-w-0">
                  <p className="font-semibold text-white truncate">{displayOwner}</p>
                  <p className="truncate">{displayRole}</p>
                  <p className="text-slate-400 truncate">{displayEmail}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. T-Shirt Apparel */}
        {show("Apparel") && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 flex flex-col justify-between">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                02 · Apparel & T-Shirt
              </span>
              <span className="text-[11px] text-slate-400">Heavyweight Cotton Tee</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <div className="relative w-64 h-56 flex items-center justify-center">
                <svg viewBox="0 0 240 220" className="w-full h-full drop-shadow-md">
                  <path
                    d="M62 24 L92 14 C104 26 136 26 148 14 L178 24 L224 60 L200 94 L178 78 V204 H62 V78 L40 94 L16 60 Z"
                    fill={isDarkBg ? "#1E293B" : "#FFFFFF"}
                    stroke="#CBD5E1"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M92 14 C104 32 136 32 148 14"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />
                </svg>
                <div className="absolute top-[64px] w-20 h-20">
                  <LogoSvgPreview document={document} forceTransparent />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Website Header */}
        {show("Website") && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 flex flex-col justify-between">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                03 · Website Header
              </span>
              <span className="text-[11px] text-slate-400">Desktop Browser Frame</span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white shadow-soft overflow-hidden">
              <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <div className="ml-2 flex-1 rounded bg-white border border-slate-200 px-2.5 py-0.5 text-[10px] text-slate-400 truncate">
                  {displayDomain}
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-100">
                    <LogoSvgPreview document={document} />
                  </div>
                  <span className="text-xs font-bold text-slate-900">{document.name}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-slate-500">
                  <span>Products</span>
                  <span>About</span>
                  <span className="rounded-md bg-slate-900 px-2 py-1 text-white font-medium">
                    Start
                  </span>
                </div>
              </div>
              <div className="px-6 py-7 text-center bg-slate-50/60">
                <div className="mx-auto w-14 h-14 mb-2">
                  <LogoSvgPreview document={document} forceTransparent />
                </div>
                <p className="text-sm font-bold text-slate-900">Welcome to {document.name}</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Built with modern design precision.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. Product Packaging */}
        {show("Packaging") && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 flex flex-col justify-between">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                04 · Product Packaging
              </span>
              <span className="text-[11px] text-slate-400">Rigid Retail Box</span>
            </div>
            <div className="flex items-center justify-center py-4">
              <div className="relative flex items-end">
                <div
                  className="w-40 h-44 rounded-l-xl border border-slate-200 shadow-card flex flex-col items-center justify-center p-4"
                  style={{
                    backgroundColor: isDarkBg ? document.canvas.backgroundColor : "#FFFFFF",
                  }}
                >
                  <div className="w-24 h-24">
                    <LogoSvgPreview document={document} forceTransparent />
                  </div>
                  <span
                    className={`mt-2 text-[9px] uppercase tracking-[0.25em] font-semibold ${
                      isDarkBg ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    LIMITED EDITION
                  </span>
                </div>
                <div className="w-10 h-44 rounded-r-xl bg-slate-800 border-y border-r border-slate-700 shadow-card flex items-center justify-center">
                  <span className="-rotate-90 whitespace-nowrap text-[9px] tracking-widest text-slate-300 uppercase">
                    {document.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. Shopping Bag */}
        {show("Shopping Bag") && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 flex flex-col justify-between">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                05 · Boutique Shopping Bag
              </span>
              <span className="text-[11px] text-slate-400">Kraft & Matte Tote</span>
            </div>
            <div className="flex items-center justify-center py-3">
              <div className="relative flex flex-col items-center">
                <div className="w-16 h-7 rounded-t-full border-4 border-b-0 border-slate-400 -mb-1 z-0" />
                <div
                  className="relative z-10 w-44 h-44 rounded-b-xl rounded-t-sm border border-slate-300 shadow-card flex flex-col items-center justify-center p-5"
                  style={{
                    backgroundColor: isDarkBg ? document.canvas.backgroundColor : "#F5F0E8",
                  }}
                >
                  <div className="w-24 h-24">
                    <LogoSvgPreview document={document} forceTransparent />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. Store Signage */}
        {show("Store Signage") && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 flex flex-col justify-between">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                06 · Storefront Signage
              </span>
              <span className="text-[11px] text-slate-400">Architectural Plaque</span>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 p-7 flex items-center justify-center shadow-inner">
              <div
                className="w-56 h-36 rounded-xl border border-white/20 shadow-float flex items-center justify-center p-4"
                style={{
                  backgroundColor: document.canvas.transparentBackground
                    ? "#FFFFFF"
                    : document.canvas.backgroundColor,
                }}
              >
                <div className="w-28 h-28">
                  <LogoSvgPreview document={document} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7. Social Media Profile */}
        {show("Social Profile") && (
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-6 flex flex-col justify-between md:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                07 · Social Media Profile & Avatar
              </span>
              <span className="text-[11px] text-slate-400">Avatar + Cover Lockup</span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-soft max-w-xl mx-auto w-full">
              <div className="h-24 bg-slate-900 relative flex items-center justify-center px-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-medium">
                  {document.name} · Official Brand Page
                </p>
              </div>
              <div className="px-5 pb-5">
                <div className="-mt-10 flex items-end justify-between">
                  <div
                    className="h-20 w-20 rounded-full border-4 border-white shadow-card overflow-hidden flex items-center justify-center"
                    style={{
                      backgroundColor: document.canvas.transparentBackground
                        ? "#FFFFFF"
                        : document.canvas.backgroundColor,
                    }}
                  >
                    <div className="w-16 h-16">
                      <LogoSvgPreview document={document} />
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-900 px-3.5 py-1 text-xs font-medium text-white">
                    Follow
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-sm font-bold text-slate-900">{document.name}</p>
                  <p className="text-xs text-slate-500">
                    @{document.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "logoforge"} · Design & Identity
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
