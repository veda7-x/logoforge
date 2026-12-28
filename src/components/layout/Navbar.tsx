"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  FolderHeart,
  LogOut,
  Menu,
  Palette,
  Sparkles,
  User as UserIcon,
  X,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { SignInModal } from "@/components/shared/SignInModal";
import { useToastStore } from "@/store/toast-store";
import { useUserStore } from "@/store/user-store";

export function BrandMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0F172A" />
      <polygon points="16,6 25,11 25,21 16,26 7,21 7,11" stroke="#818CF8" strokeWidth="2.2" />
      <polygon points="16,6 25,11 16,16 7,11" fill="#6366F1" />
      <line x1="16" y1="16" x2="16" y2="26" stroke="#C7D2FE" strokeWidth="2" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Templates", href: "/templates" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const { user, hydrate, signOut } = useUserStore();
  const addToast = useToastStore((s) => s.addToast);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = () => {
    signOut();
    setMenuOpen(false);
    addToast({ type: "info", title: "Signed out" });
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5 xl:gap-7 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <BrandMark />
              <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
                {BRAND_CONFIG.name}
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.includes("#") && pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`rounded-lg px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-slate-100 text-slate-900"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/designs"
                className={`rounded-lg px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  pathname.startsWith("/designs")
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <FolderHeart className="h-3.5 w-3.5 shrink-0" />
                My Designs
              </Link>
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
            {user ? (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-slate-900 text-[10px] font-bold text-white">
                    {user.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="max-w-[110px] truncate">{user.name}</span>
                  {user.brandKit.brandName && (
                    <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                      {user.brandKit.brandName}
                    </span>
                  )}
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-float z-50">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-xs font-semibold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    </div>
                    <div className="py-1 space-y-0.5">
                      <Link
                        href="/account"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <UserIcon className="h-3.5 w-3.5 text-indigo-600" />
                        Account & Brand Kit
                      </Link>
                      <Link
                        href="/designs"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <FolderHeart className="h-3.5 w-3.5 text-slate-500" />
                        My Saved Designs
                      </Link>
                      <Link
                        href="/templates"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Palette className="h-3.5 w-3.5 text-slate-500" />
                        Personalized Templates
                      </Link>
                    </div>
                    <div className="pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSignInOpen(true)}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Sign In
              </button>
            )}

            <Link
              href="/editor"
              className="hidden xl:inline-flex rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap transition-colors"
            >
              Open Editor
            </Link>

            <Link
              href="/generate"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-medium text-white shadow-soft hover:bg-slate-800 whitespace-nowrap transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-300 shrink-0" />
              Get Started
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/designs"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              My Designs
            </Link>
            <Link
              href="/account"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Account & Brand Kit
            </Link>
            <Link
              href="/editor"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Logo Editor
            </Link>
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    handleSignOut();
                    setMobileOpen(false);
                  }}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700"
                >
                  Sign Out ({user.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSignInOpen(true);
                  }}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700"
                >
                  Sign In
                </button>
              )}
              <Link
                href="/generate"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    </>
  );
}
