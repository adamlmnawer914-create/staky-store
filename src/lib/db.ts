import fs from "fs";
import path from "path";
import type {
  StoreData,
  Service,
  PackageItem,
  ProjectOrder,
  FAQItem,
  PortfolioItem,
  SiteSettings,
  ProjectLanguageOption,
  LanguageSuggestion,
} from "@/types/store";
import { SEED_SERVICES } from "@/data/seed-services";
import { SEED_PACKAGES } from "@/data/seed-packages";
import { SEED_FAQS, SEED_PORTFOLIO, SEED_SETTINGS } from "@/data/seed-content";
import { SEED_PROJECT_LANGUAGES } from "@/data/seed-languages";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

// In-memory fallback for read-only serverless environments (e.g., Vercel without external DB yet)
let memoryCache: StoreData | null = null;

export function buildInitialStore(): StoreData {
  return {
    settings: SEED_SETTINGS,
    services: SEED_SERVICES,
    packages: SEED_PACKAGES,
    portfolio: SEED_PORTFOLIO,
    faqs: SEED_FAQS,
    orders: [],
    projectLanguages: SEED_PROJECT_LANGUAGES,
    languageSuggestions: [],
    updatedAt: new Date().toISOString(),
  };
}

export function readStore(): StoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf8");
      const parsed = JSON.parse(raw) as StoreData;
      if (parsed && Array.isArray(parsed.services) && Array.isArray(parsed.packages)) {
        const hydrated: StoreData = {
          ...parsed,
          projectLanguages:
            Array.isArray(parsed.projectLanguages) && parsed.projectLanguages.length > 0
              ? parsed.projectLanguages
              : SEED_PROJECT_LANGUAGES,
          languageSuggestions: Array.isArray(parsed.languageSuggestions)
            ? parsed.languageSuggestions
            : [],
        };
        memoryCache = hydrated;
        return hydrated;
      }
    }
  } catch {
    // Fall through to seed/memory
  }

  if (memoryCache) {
    return memoryCache;
  }

  const initial = buildInitialStore();
  memoryCache = initial;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf8");
  } catch {
    // Read-only filesystem (e.g., Vercel serverless): keep in memory
  }
  return initial;
}

export function writeStore(nextData: StoreData): StoreData {
  const stamped: StoreData = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  memoryCache = stamped;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(stamped, null, 2), "utf8");
    fs.renameSync(tmpPath, STORE_PATH);
  } catch {
    // Ignore write errors on read-only serverless filesystems; memoryCache stays fresh
  }
  return stamped;
}

export function getPublicStoreData() {
  const store = readStore();
  const comingSoonServiceIds = new Set(
    store.services.filter((s) => s.isComingSoon).map((s) => s.id)
  );
  // Never expose customer orders to public endpoints; hide packages of Coming Soon services and hidden packages without deleting them
  return {
    settings: store.settings,
    services: store.services,
    packages: store.packages.filter(
      (p) => p.isVisible && !comingSoonServiceIds.has(p.serviceId)
    ),
    portfolio: store.portfolio.filter((p) => p.isVisible),
    faqs: store.faqs,
    projectLanguages: (store.projectLanguages || SEED_PROJECT_LANGUAGES)
      .filter((l) => l.isActive)
      .sort((a, b) => a.order - b.order),
    updatedAt: store.updatedAt,
  };
}

export function getPublicPackageBySlug(slug: string): PackageItem | null {
  const publicData = getPublicStoreData();
  return publicData.packages.find((p) => p.slug === slug) ?? null;
}

export function updateServiceById(id: string, patch: Partial<Pick<Service, "isComingSoon" | "comingSoonMessage">>): Service | null {
  const store = readStore();
  const idx = store.services.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  const updated: Service = {
    ...store.services[idx],
    ...patch,
    id: store.services[idx].id, // immutable
  };
  const services = [...store.services];
  services[idx] = updated;
  writeStore({ ...store, services });
  return updated;
}

export function updatePackageById(id: string, patch: Partial<PackageItem>): PackageItem | null {
  const store = readStore();
  const idx = store.packages.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated: PackageItem = {
    ...store.packages[idx],
    ...patch,
    id: store.packages[idx].id, // immutable
  };
  const packages = [...store.packages];
  packages[idx] = updated;
  writeStore({ ...store, packages });
  return updated;
}

export function createOrder(order: ProjectOrder): ProjectOrder {
  const store = readStore();
  const orders = [order, ...store.orders];
  writeStore({ ...store, orders });
  return order;
}

export function updateOrderStatus(id: string, status: ProjectOrder["status"], notes?: string): ProjectOrder | null {
  const store = readStore();
  const idx = store.orders.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  const updated: ProjectOrder = {
    ...store.orders[idx],
    status,
    ...(notes !== undefined ? { notes } : {}),
  };
  const orders = [...store.orders];
  orders[idx] = updated;
  writeStore({ ...store, orders });
  return updated;
}

export function upsertPortfolioItem(item: PortfolioItem): PortfolioItem {
  const store = readStore();
  const idx = store.portfolio.findIndex((p) => p.id === item.id);
  const portfolio = [...store.portfolio];
  if (idx === -1) {
    portfolio.unshift(item);
  } else {
    portfolio[idx] = item;
  }
  writeStore({ ...store, portfolio });
  return item;
}

export function deletePortfolioItem(id: string): boolean {
  const store = readStore();
  const filtered = store.portfolio.filter((p) => p.id !== id);
  if (filtered.length === store.portfolio.length) return false;
  writeStore({ ...store, portfolio: filtered });
  return true;
}

export function upsertFaqItem(item: FAQItem): FAQItem {
  const store = readStore();
  const idx = store.faqs.findIndex((f) => f.id === item.id);
  const faqs = [...store.faqs];
  if (idx === -1) {
    faqs.push(item);
  } else {
    faqs[idx] = item;
  }
  writeStore({ ...store, faqs });
  return item;
}

export function deleteFaqItem(id: string): boolean {
  const store = readStore();
  const filtered = store.faqs.filter((f) => f.id !== id);
  if (filtered.length === store.faqs.length) return false;
  writeStore({ ...store, faqs: filtered });
  return true;
}

export function updateSettings(patch: Partial<SiteSettings>): SiteSettings {
  const store = readStore();
  const settings = { ...store.settings, ...patch };
  writeStore({ ...store, settings });
  return settings;
}

export function upsertProjectLanguage(item: ProjectLanguageOption): ProjectLanguageOption {
  const store = readStore();
  const list = [...(store.projectLanguages || SEED_PROJECT_LANGUAGES)];
  const idx = list.findIndex((l) => l.id === item.id);
  if (idx === -1) {
    list.push(item);
  } else {
    list[idx] = item;
  }
  writeStore({ ...store, projectLanguages: list });
  return item;
}

export function updateProjectLanguageById(
  id: string,
  patch: Partial<ProjectLanguageOption>
): ProjectLanguageOption | null {
  const store = readStore();
  const list = [...(store.projectLanguages || SEED_PROJECT_LANGUAGES)];
  const idx = list.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  const updated: ProjectLanguageOption = {
    ...list[idx],
    ...patch,
    id: list[idx].id,
  };
  list[idx] = updated;
  writeStore({ ...store, projectLanguages: list });
  return updated;
}

export function deleteProjectLanguage(id: string): boolean {
  const store = readStore();
  const list = store.projectLanguages || SEED_PROJECT_LANGUAGES;
  const filtered = list.filter((l) => l.id !== id);
  if (filtered.length === list.length) return false;
  writeStore({ ...store, projectLanguages: filtered });
  return true;
}

export function createLanguageSuggestion(item: LanguageSuggestion): LanguageSuggestion {
  const store = readStore();
  const suggestions = [item, ...(store.languageSuggestions || [])];
  writeStore({ ...store, languageSuggestions: suggestions });
  return item;
}

export function updateLanguageSuggestion(
  id: string,
  patch: Partial<LanguageSuggestion>
): LanguageSuggestion | null {
  const store = readStore();
  const list = [...(store.languageSuggestions || [])];
  const idx = list.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  const updated: LanguageSuggestion = {
    ...list[idx],
    ...patch,
    id: list[idx].id,
  };
  list[idx] = updated;
  writeStore({ ...store, languageSuggestions: list });
  return updated;
}
