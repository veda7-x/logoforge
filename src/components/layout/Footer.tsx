import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { BrandMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <BrandMark />
              <span className="font-display text-base font-bold tracking-tight text-slate-900">
                {BRAND_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed max-w-xs">
              Modern vector logo studio combining curated design templates, smart concept
              generation, and real-time brand mockups.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Product
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/generate" className="hover:text-slate-900 transition-colors">
                  AI Concept Generator
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-slate-900 transition-colors">
                  Template Library
                </Link>
              </li>
              <li>
                <Link href="/editor" className="hover:text-slate-900 transition-colors">
                  Logo Editor
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-slate-900 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-slate-900 transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Company
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-slate-900 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-slate-900 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/designs" className="hover:text-slate-900 transition-colors">
                  My Designs
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-slate-900 transition-colors">
                  Account &amp; Brand Kit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Legal & Connect
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/privacy" className="hover:text-slate-900 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-slate-900 transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li className="pt-1 flex items-center gap-3">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-900 transition-colors"
                >
                  X / Twitter
                </a>
                <span className="text-slate-300">·</span>
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-900 transition-colors"
                >
                  Dribbble
                </a>
                <span className="text-slate-300">·</span>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-900 transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>Built with scalable SVG vector architecture · Local demo storage enabled</p>
        </div>
      </div>
    </footer>
  );
}
