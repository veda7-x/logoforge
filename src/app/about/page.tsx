import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND_CONFIG } from "@/config/brand";
import { Layers, Sparkles, Wand2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          About {BRAND_CONFIG.name}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Precision Brand Identity for Modern Teams
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          {BRAND_CONFIG.shortName} was designed to bridge the gap between instant AI-assisted brand
          exploration and true vector design control. Instead of locking founders into flat raster
          images, every concept and template in our studio is built on editable SVG geometry.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900">Vector First</h2>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              Every icon, shape, and wordmark stays crisp at any scale—from 32px favicons to
              storefront signage.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Wand2 className="h-5 w-5 text-indigo-600" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900">Modular AI Ready</h2>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              Built with a clean API abstraction so teams can connect external generative models at
              any time.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Layers className="h-5 w-5 text-indigo-600" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900">Real-World Context</h2>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              Test your identity across business cards, apparel, packaging, and digital headers
              before exporting.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/generate"
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Try Concept Generator
          </Link>
          <Link
            href="/templates"
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Explore Templates
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
