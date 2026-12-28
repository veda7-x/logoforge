"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  FolderHeart,
  Globe,
  KeyRound,
  LogOut,
  Palette,
  Pencil,
  Save,
  Sparkles,
  User as UserIcon,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useUserStore } from "@/store/user-store";
import { useToastStore } from "@/store/toast-store";
import { SignInModal } from "@/components/shared/SignInModal";
import { LOGO_TEMPLATES } from "@/data/templates";
import { LogoSvgPreview } from "@/components/shared/LogoSvgPreview";
import { applyBrandKitToDocument, formatRelativeDate, templateToDocument } from "@/lib/utilities";
import { localProjectRepository } from "@/lib/storage";
import { LogoStyle } from "@/types/logo";

const INDUSTRIES = [
  "Technology",
  "Business",
  "Fashion",
  "Food",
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

const STYLES: LogoStyle[] = [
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

export default function AccountPage() {
  const router = useRouter();
  const { user, hydrated, hydrate, updateProfile, updateBrandKit, signOut } = useUserStore();
  const addToast = useToastStore((s) => s.addToast);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [savedCount, setSavedCount] = useState(0);

  // Local controlled form states synced from user
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [brandName, setBrandName] = useState("");
  const [tagline, setTagline] = useState("");
  const [industry, setIndustry] = useState("Technology");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#0F172A");
  const [accentColor, setAccentColor] = useState("#4F46E5");
  const [preferredStyle, setPreferredStyle] = useState<LogoStyle>("Modern");
  const [applyToTemplates, setApplyToTemplates] = useState(true);

  useEffect(() => {
    hydrate();
    setSavedCount(localProjectRepository.list().length);
  }, [hydrate]);

  useEffect(() => {
    if (!user) return;
    setName(user.name);
    setEmail(user.email);
    setRole(user.role);
    setCompany(user.company);

    setBrandName(user.brandKit.brandName);
    setTagline(user.brandKit.tagline);
    setIndustry(user.brandKit.industry || "Technology");
    setWebsiteUrl(user.brandKit.websiteUrl);
    setPrimaryColor(user.brandKit.primaryColor);
    setAccentColor(user.brandKit.accentColor);
    setPreferredStyle(user.brandKit.preferredStyle || "Modern");
    setApplyToTemplates(user.brandKit.applyToTemplates);
  }, [user]);

  const previewDocument = useMemo(() => {
    const base = templateToDocument(LOGO_TEMPLATES[0]);
    return applyBrandKitToDocument(base, {
      brandName: brandName.trim() || "YOUR BRAND",
      tagline: tagline.trim() || "DESIGN & IDENTITY",
      industry,
      websiteUrl,
      primaryColor,
      accentColor,
      preferredStyle,
      applyToTemplates: true,
    });
  }, [accentColor, brandName, industry, preferredStyle, primaryColor, tagline, websiteUrl]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || "Studio Creator",
      email: email.trim(),
      role: role.trim(),
      company: company.trim(),
      ...(newPassword.trim() ? { password: newPassword.trim() } : {}),
    });
    setNewPassword("");
    addToast({
      type: "success",
      title: "Account profile updated",
      description: "Your login and profile details are saved locally.",
    });
  };

  const handleSaveBrandKit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBrandKit({
      brandName: brandName.trim(),
      tagline: tagline.trim(),
      industry,
      websiteUrl: websiteUrl.trim(),
      primaryColor,
      accentColor,
      preferredStyle,
      applyToTemplates,
    });
    addToast({
      type: "success",
      title: "Brand Kit saved",
      description: brandName.trim()
        ? `Templates and AI concepts will now personalize for "${brandName.trim()}".`
        : "Your brand preferences have been updated.",
    });
  };

  const handleOpenPreviewInEditor = () => {
    localProjectRepository.saveDraft(previewDocument);
    router.push("/editor?source=draft");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!hydrated ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-14 text-center text-sm text-slate-500">
            Loading account workspace...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-soft my-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <UserIcon className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-slate-900">
              Sign in to Access Your Account & Brand Kit
            </h1>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
              Save your login profile, configure your business name, tagline, and brand colors, and
              preview every logo template personalized for your website.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signin");
                  setAuthModalOpen(true);
                }}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setAuthModalOpen(true);
                }}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Create Account
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Account Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-lg font-bold text-white">
                  {user.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-2xl font-bold text-slate-900">{user.name}</h1>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      {user.plan}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">
                    {user.email} · {user.role || "Creator"} · Joined{" "}
                    {formatRelativeDate(user.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/designs"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <FolderHeart className="h-3.5 w-3.5 text-indigo-600" />
                  My Designs ({savedCount})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    addToast({ type: "info", title: "Signed out" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left 7 Columns: Profile + Brand Kit Forms */}
              <div className="lg:col-span-7 space-y-6">
                {/* Login & Profile Info */}
                <form
                  onSubmit={handleSaveProfile}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <KeyRound className="h-4 w-4 text-indigo-600" />
                      <h2 className="text-base font-semibold text-slate-900">
                        Login & Profile Information
                      </h2>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">ID: {user.id}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Display Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Login Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Role / Title
                      </label>
                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="e.g. Founder, Product Lead"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your organization"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Update Password (optional, local demo credential)
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Leave blank to keep existing password"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save Profile Info
                    </button>
                  </div>
                </form>

                {/* User Brand Kit */}
                <form
                  onSubmit={handleSaveBrandKit}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-indigo-600" />
                      <h2 className="text-base font-semibold text-slate-900">
                        My Website & Brand Kit
                      </h2>
                    </div>
                    <span className="text-xs text-slate-400">Auto-fills site tools</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Brand / Website Name
                      </label>
                      <input
                        type="text"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        placeholder="e.g. Northstar Labs"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Tagline / Slogan
                      </label>
                      <input
                        type="text"
                        value={tagline}
                        onChange={(e) => setTagline(e.target.value)}
                        placeholder="e.g. BUILT FOR CREATORS"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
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
                        Preferred Style
                      </label>
                      <select
                        value={preferredStyle}
                        onChange={(e) => setPreferredStyle(e.target.value as LogoStyle)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      >
                        {STYLES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Website Domain
                    </label>
                    <div className="relative">
                      <Globe className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://yourwebsite.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-slate-700">Primary Ink</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="h-7 w-7 cursor-pointer rounded border border-slate-200"
                        />
                        <span className="font-mono text-[11px] text-slate-500 uppercase">
                          {primaryColor}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-slate-700">Accent Color</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={accentColor}
                          onChange={(e) => setAccentColor(e.target.value)}
                          className="h-7 w-7 cursor-pointer rounded border border-slate-200"
                        />
                        <span className="font-mono text-[11px] text-slate-500 uppercase">
                          {accentColor}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setApplyToTemplates(!applyToTemplates)}
                    className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs transition-colors ${
                      applyToTemplates
                        ? "border-indigo-600 bg-indigo-50/50 text-indigo-950"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <div>
                      <p className="font-semibold">Personalize template gallery automatically</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Show every template on /templates with your brand name, tagline, and accent
                        color
                      </p>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        applyToTemplates
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {applyToTemplates && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save Brand Kit
                    </button>
                  </div>
                </form>
              </div>

              {/* Right 5 Columns: Live Personalized Preview */}
              <div className="lg:col-span-5">
                <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900">
                        Live Brand Kit Preview
                      </h2>
                      <p className="text-xs text-slate-500">
                        Instant preview of your personalized vector identity
                      </p>
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {preferredStyle}
                    </span>
                  </div>

                  <div className="aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                    <LogoSvgPreview document={previewDocument} />
                  </div>

                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={handleOpenPreviewInEditor}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Open Brand Preview in Editor
                    </button>
                    <Link
                      href="/templates"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Browse Personalized Templates
                    </Link>
                    <Link
                      href="/generate"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 px-4 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 transition-colors"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Generate AI Concepts for {brandName.trim() || "My Brand"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />

      <SignInModal
        open={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
}
