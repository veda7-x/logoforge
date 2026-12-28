import { BRAND_CONFIG } from "@/config/brand";
import { LogoDocument, UserAccount, UserBrandKit } from "@/types/logo";
import { cloneDocument, createDefaultBrandKit, createId } from "./utilities";

export type DemoUser = UserAccount;

/**
 * Storage abstraction so localStorage can be swapped for a database API
 * (e.g. Supabase / Postgres / REST) without changing UI components.
 */
export interface ProjectRepository {
  list(): LogoDocument[];
  getById(id: string): LogoDocument | null;
  save(doc: LogoDocument): LogoDocument;
  rename(id: string, newName: string): LogoDocument | null;
  duplicate(id: string): LogoDocument | null;
  remove(id: string): void;
  saveDraft(doc: LogoDocument): void;
  loadDraft(): LogoDocument | null;
  clearDraft(): void;
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readProjectsRaw(): LogoDocument[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(BRAND_CONFIG.storageKeys.projects);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LogoDocument[]) : [];
  } catch {
    return [];
  }
}

function writeProjectsRaw(projects: LogoDocument[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(BRAND_CONFIG.storageKeys.projects, JSON.stringify(projects));
}

export const localProjectRepository: ProjectRepository = {
  list() {
    return readProjectsRaw().sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  },

  getById(id: string) {
    return readProjectsRaw().find((p) => p.id === id) ?? null;
  },

  save(doc: LogoDocument) {
    const projects = readProjectsRaw();
    const now = new Date().toISOString();
    const nextDoc: LogoDocument = {
      ...cloneDocument(doc),
      updatedAt: now,
      createdAt: doc.createdAt || now,
    };
    const idx = projects.findIndex((p) => p.id === nextDoc.id);
    if (idx >= 0) {
      projects[idx] = nextDoc;
    } else {
      projects.unshift(nextDoc);
    }
    writeProjectsRaw(projects);
    return nextDoc;
  },

  rename(id: string, newName: string) {
    const trimmed = newName.trim();
    if (!trimmed) return null;
    const projects = readProjectsRaw();
    const idx = projects.findIndex((p) => p.id === id);
    if (idx < 0) return null;
    projects[idx] = {
      ...projects[idx],
      name: trimmed,
      updatedAt: new Date().toISOString(),
    };
    writeProjectsRaw(projects);
    return projects[idx];
  },

  duplicate(id: string) {
    const existing = this.getById(id);
    if (!existing) return null;
    const now = new Date().toISOString();
    const copy: LogoDocument = {
      ...cloneDocument(existing),
      id: createId("proj"),
      name: `${existing.name} (Copy)`,
      createdAt: now,
      updatedAt: now,
    };
    const projects = readProjectsRaw();
    projects.unshift(copy);
    writeProjectsRaw(projects);
    return copy;
  },

  remove(id: string) {
    const projects = readProjectsRaw().filter((p) => p.id !== id);
    writeProjectsRaw(projects);
  },

  saveDraft(doc: LogoDocument) {
    if (!isBrowser()) return;
    try {
      window.localStorage.setItem(BRAND_CONFIG.storageKeys.draft, JSON.stringify(doc));
    } catch {
      // Ignore quota errors gracefully
    }
  },

  loadDraft() {
    if (!isBrowser()) return null;
    try {
      const raw = window.localStorage.getItem(BRAND_CONFIG.storageKeys.draft);
      return raw ? (JSON.parse(raw) as LogoDocument) : null;
    } catch {
      return null;
    }
  },

  clearDraft() {
    if (!isBrowser()) return;
    window.localStorage.removeItem(BRAND_CONFIG.storageKeys.draft);
  },
};

function normalizeUserAccount(raw: Partial<UserAccount>): UserAccount {
  return {
    id: raw.id || createId("user"),
    name: raw.name || "Studio Creator",
    email: raw.email || "creator@logoforge.studio",
    password: raw.password,
    role: raw.role || "Founder",
    company: raw.company || "",
    plan: raw.plan || "Free",
    createdAt: raw.createdAt || new Date().toISOString(),
    brandKit: {
      ...createDefaultBrandKit(raw.company || ""),
      ...(raw.brandKit || {}),
    },
  };
}

function readAccountsRaw(): UserAccount[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(BRAND_CONFIG.storageKeys.accounts);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map((item) => normalizeUserAccount(item as Partial<UserAccount>))
      : [];
  } catch {
    return [];
  }
}

function writeAccountsRaw(accounts: UserAccount[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(BRAND_CONFIG.storageKeys.accounts, JSON.stringify(accounts));
}

export function getDemoUser(): UserAccount | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(BRAND_CONFIG.storageKeys.user);
    return raw ? normalizeUserAccount(JSON.parse(raw) as Partial<UserAccount>) : null;
  } catch {
    return null;
  }
}

export function setDemoUser(user: UserAccount | null): void {
  if (!isBrowser()) return;
  if (!user) {
    window.localStorage.removeItem(BRAND_CONFIG.storageKeys.user);
    return;
  }
  const normalized = normalizeUserAccount(user);
  window.localStorage.setItem(BRAND_CONFIG.storageKeys.user, JSON.stringify(normalized));

  const accounts = readAccountsRaw();
  const idx = accounts.findIndex(
    (a) => a.id === normalized.id || a.email.toLowerCase() === normalized.email.toLowerCase()
  );
  if (idx >= 0) {
    accounts[idx] = normalized;
  } else {
    accounts.push(normalized);
  }
  writeAccountsRaw(accounts);
}

export function registerLocalAccount(input: {
  name: string;
  email: string;
  password: string;
  role?: string;
  company?: string;
  brandName?: string;
}): { ok: true; user: UserAccount } | { ok: false; error: string } {
  const email = input.email.trim().toLowerCase();
  const accounts = readAccountsRaw();
  if (accounts.some((a) => a.email.toLowerCase() === email)) {
    return { ok: false, error: "An account with this email already exists. Please sign in." };
  }

  const brandName = (input.brandName || input.company || "").trim();
  const user = normalizeUserAccount({
    id: createId("user"),
    name: input.name.trim(),
    email,
    password: input.password,
    role: input.role?.trim() || "Founder",
    company: input.company?.trim() || brandName,
    plan: "Free",
    createdAt: new Date().toISOString(),
    brandKit: createDefaultBrandKit(brandName),
  });

  setDemoUser(user);
  return { ok: true, user };
}

export function signInLocalAccount(
  email: string,
  password: string
): { ok: true; user: UserAccount } | { ok: false; error: string } {
  const cleanEmail = email.trim().toLowerCase();
  const accounts = readAccountsRaw();
  const found = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
  if (!found) {
    return {
      ok: false,
      error: "No local account found for that email. Switch to Create Account or use Quick Demo.",
    };
  }
  if (found.password && found.password !== password) {
    return { ok: false, error: "Incorrect password for this local account." };
  }
  setDemoUser(found);
  return { ok: true, user: found };
}

export function updateLocalBrandKit(
  user: UserAccount,
  patch: Partial<UserBrandKit>
): UserAccount {
  const updated: UserAccount = {
    ...user,
    brandKit: {
      ...user.brandKit,
      ...patch,
    },
  };
  setDemoUser(updated);
  return updated;
}
