import { create } from "zustand";
import { UserAccount, UserBrandKit } from "@/types/logo";
import {
  getDemoUser,
  registerLocalAccount,
  setDemoUser,
  signInLocalAccount,
  updateLocalBrandKit,
} from "@/lib/storage";

interface UserState {
  user: UserAccount | null;
  hydrated: boolean;
  hydrate: () => void;
  signInWithDemoPreset: (name?: string, email?: string, brandName?: string) => UserAccount;
  signInWithCredentials: (
    email: string,
    password: string
  ) => { ok: true; user: UserAccount } | { ok: false; error: string };
  registerAccount: (input: {
    name: string;
    email: string;
    password: string;
    role?: string;
    company?: string;
    brandName?: string;
  }) => { ok: true; user: UserAccount } | { ok: false; error: string };
  updateProfile: (patch: Partial<Pick<UserAccount, "name" | "email" | "role" | "company" | "password">>) => void;
  updateBrandKit: (patch: Partial<UserBrandKit>) => void;
  signOut: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  hydrated: false,

  hydrate: () => {
    const existing = getDemoUser();
    set({ user: existing, hydrated: true });
  },

  signInWithDemoPreset: (
    name = "Alex Mercer",
    email = "alex@northstar.studio",
    brandName = "Northstar"
  ) => {
    const user: UserAccount = {
      id: "demo_user_1",
      name,
      email,
      role: "Founder & Brand Lead",
      company: brandName,
      plan: "Free",
      createdAt: new Date().toISOString(),
      brandKit: {
        brandName,
        tagline: "DESIGN & INNOVATION",
        industry: "Technology",
        websiteUrl: "https://northstar.studio",
        primaryColor: "#0F172A",
        accentColor: "#4F46E5",
        preferredStyle: "Modern",
        applyToTemplates: true,
      },
    };
    setDemoUser(user);
    set({ user, hydrated: true });
    return user;
  },

  signInWithCredentials: (email, password) => {
    const res = signInLocalAccount(email, password);
    if (res.ok) {
      set({ user: res.user, hydrated: true });
    }
    return res;
  },

  registerAccount: (input) => {
    const res = registerLocalAccount(input);
    if (res.ok) {
      set({ user: res.user, hydrated: true });
    }
    return res;
  },

  updateProfile: (patch) => {
    const current = get().user;
    if (!current) return;
    const next: UserAccount = { ...current, ...patch };
    setDemoUser(next);
    set({ user: next });
  },

  updateBrandKit: (patch) => {
    const current = get().user;
    if (!current) return;
    const next = updateLocalBrandKit(current, patch);
    set({ user: next });
  },

  signOut: () => {
    setDemoUser(null);
    set({ user: null });
  },
}));
