import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-xs text-slate-500">Effective Date: {BRAND_CONFIG.copyrightYear}</p>

        <div className="mt-8 space-y-6 text-sm text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-slate-900">1. Studio Usage</h2>
            <p className="mt-1.5">
              {BRAND_CONFIG.name} provides a browser-based vector logo design workspace and starter
              SVG template library for designing and exporting brand marks.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">2. Demo Pricing Notice</h2>
            <p className="mt-1.5">
              Pricing tiers displayed on the Pricing page represent demonstration plans. No real
              financial transactions or subscriptions are processed in this demo release.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">3. Brand Assets</h2>
            <p className="mt-1.5">
              You retain responsibility for verifying trademark availability in your jurisdiction
              before registering or commercially deploying any finalized logo mark.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
