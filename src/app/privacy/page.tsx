import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Legal</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-500">Effective Date: {BRAND_CONFIG.copyrightYear}</p>

        <div className="mt-8 space-y-6 text-sm text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-slate-900">1. Local-First Storage</h2>
            <p className="mt-1.5">
              In this initial version of {BRAND_CONFIG.name}, saved logo projects, active canvas
              drafts, and demo profile preferences are stored locally inside your web browser&apos;s{" "}
              <code className="font-mono text-xs">localStorage</code>. We do not transmit your
              saved designs to an external server unless an external AI API integration is
              explicitly configured.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">2. Export Rendering</h2>
            <p className="mt-1.5">
              SVG and PNG exports are generated client-side inside your browser using vector SVG
              serialization and the HTML5 Canvas API.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">3. Contact</h2>
            <p className="mt-1.5">
              For privacy inquiries, contact {BRAND_CONFIG.supportEmail}.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
