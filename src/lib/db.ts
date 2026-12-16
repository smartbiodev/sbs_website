import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  BENTO_SECTION,
  BOTTOM_CTA,
  FAQ_SECTION,
  FEATURED_DEVICES_SECTION,
  FOOTER_DATA,
  HERO_DATA,
  IMPACT_SECTION,
  NEWS_SECTION,
  PARTNER_LOGOS,
  SHOWCASE_SECTION,
  SITE_CONFIG,
  TESTIMONIALS_SECTION,
  VIDEO_SECTION,
} from "@/data/home";
import {
  PRODUCT_COMPARISON,
  PRODUCT_FAQS,
  PRODUCT_FEATURES,
  PRODUCT_GALLERY,
  PRODUCT_HERO,
  PRODUCT_QUICK_SPECS,
  PRODUCT_TECH_SPECS,
  PRODUCT_USE_CASES,
  PRODUCT_VARIANTS,
} from "@/data/product";
import { BLOG_POSTS, FEATURED_BLOG_POST, type BlogPost } from "@/data/blogs";

export interface CmsContent {
  site: typeof SITE_CONFIG;
  hero: typeof HERO_DATA;
  partners: typeof PARTNER_LOGOS;
  showcase: typeof SHOWCASE_SECTION;
  devices: typeof FEATURED_DEVICES_SECTION;
  video: typeof VIDEO_SECTION;
  impact: typeof IMPACT_SECTION;
  testimonials: typeof TESTIMONIALS_SECTION;
  bento: typeof BENTO_SECTION;
  news: typeof NEWS_SECTION;
  faq: typeof FAQ_SECTION;
  bottomCta: typeof BOTTOM_CTA;
  footer: typeof FOOTER_DATA;
  productPage: {
    hero: typeof PRODUCT_HERO;
    gallery: typeof PRODUCT_GALLERY;
    variants: typeof PRODUCT_VARIANTS;
    quickSpecs: typeof PRODUCT_QUICK_SPECS;
    features: typeof PRODUCT_FEATURES;
    techSpecs: typeof PRODUCT_TECH_SPECS;
    useCases: typeof PRODUCT_USE_CASES;
    faqs: typeof PRODUCT_FAQS;
    comparison: typeof PRODUCT_COMPARISON;
  };
  blogsPage: {
    featuredPost: BlogPost;
    posts: BlogPost[];
  };
}

export type CmsSectionKey = keyof CmsContent;

export interface InquiryRecord {
  id: number;
  name: string;
  email: string;
  quantity: number | null;
  product: string | null;
  source: string;
  created_at: string;
}

export interface LeadRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
  email_status: string;
  whatsapp_status: string;
  created_at: string;
}

export interface SiteContentMeta {
  section_key: string;
  updated_at: string;
  size_bytes: number;
}

export interface DatabaseConnectionRecord {
  id: number;
  name: string;
  provider: string;
  host: string;
  port: string;
  database_name: string;
  username: string;
  connection_string: string;
  is_active: number;
  status: string;
  updated_at: string;
}

export function getDefaultCmsContent(): CmsContent {
  return {
    site: SITE_CONFIG,
    hero: HERO_DATA,
    partners: PARTNER_LOGOS,
    showcase: SHOWCASE_SECTION,
    devices: FEATURED_DEVICES_SECTION,
    video: VIDEO_SECTION,
    impact: IMPACT_SECTION,
    testimonials: TESTIMONIALS_SECTION,
    bento: BENTO_SECTION,
    news: NEWS_SECTION,
    faq: FAQ_SECTION,
    bottomCta: BOTTOM_CTA,
    footer: FOOTER_DATA,
    productPage: {
      hero: PRODUCT_HERO,
      gallery: PRODUCT_GALLERY,
      variants: PRODUCT_VARIANTS,
      quickSpecs: PRODUCT_QUICK_SPECS,
      features: PRODUCT_FEATURES,
      techSpecs: PRODUCT_TECH_SPECS,
      useCases: PRODUCT_USE_CASES,
      faqs: PRODUCT_FAQS,
      comparison: PRODUCT_COMPARISON,
    },
    blogsPage: {
      featuredPost: FEATURED_BLOG_POST,
      posts: BLOG_POSTS,
    },
  };
}

interface SqliteStatement {
  run: (...args: unknown[]) => { lastInsertRowid?: number | bigint };
  get: (...args: unknown[]) => unknown;
  all: (...args: unknown[]) => unknown[];
}

interface SqliteDb {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

interface FallbackStore {
  content: CmsContent;
  updatedAt: Record<string, string>;
  inquiries: InquiryRecord[];
  leads: LeadRecord[];
  connections: DatabaseConnectionRecord[];
  nextId: number;
}

function getWritableDataDir(): string {
  if (process.env.VERCEL === "1" || process.env.VERCEL_ENV) {
    return path.join(os.tmpdir(), "sbs-data");
  }
  const localDir = path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    fs.accessSync(localDir, fs.constants.W_OK);
    return localDir;
  } catch {
    return path.join(os.tmpdir(), "sbs-data");
  }
}

let dbInstance: SqliteDb | null = null;
let sqliteUnavailable = false;
let fallbackStore: FallbackStore | null = null;

function getFallbackStore(): FallbackStore {
  if (fallbackStore) return fallbackStore;

  const dataDir = getWritableDataDir();
  const jsonPath = path.join(dataDir, "sbs-fallback.json");

  try {
    if (fs.existsSync(jsonPath)) {
      const raw = fs.readFileSync(jsonPath, "utf8");
      fallbackStore = JSON.parse(raw) as FallbackStore;
      return fallbackStore;
    }
  } catch {
    // ignore read errors
  }

  const now = new Date().toISOString();
  const defaults = getDefaultCmsContent();
  const updatedAt: Record<string, string> = {};
  for (const key of Object.keys(defaults)) {
    updatedAt[key] = now;
  }

  fallbackStore = {
    content: defaults,
    updatedAt,
    inquiries: [],
    leads: [],
    connections: [
      {
        id: 1,
        name: "Primary Serverless Store",
        provider: "SQLite / Temp Store",
        host: "localhost",
        port: "—",
        database_name: "sbs.db",
        username: "local",
        connection_string: `file:${path.join(dataDir, "sbs.db")}`,
        is_active: 1,
        status: "Connected",
        updated_at: now,
      },
    ],
    nextId: 2,
  };
  persistFallbackStore();
  return fallbackStore;
}

function persistFallbackStore(): void {
  if (!fallbackStore) return;
  try {
    const dataDir = getWritableDataDir();
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(
      path.join(dataDir, "sbs-fallback.json"),
      JSON.stringify(fallbackStore),
      "utf8"
    );
  } catch {
    // keep in-memory store even if disk write fails
  }
}

function getDb(): SqliteDb | null {
  if (sqliteUnavailable) return null;
  if (dbInstance) return dbInstance;

  try {
    // Use process.getBuiltinModule so Webpack never bundles node:sqlite and Node 20 falls back cleanly
    const getBuiltin = (
      process as unknown as {
        getBuiltinModule?: (id: string) => { DatabaseSync?: new (filename: string) => SqliteDb } | undefined;
      }
    ).getBuiltinModule;
    const sqliteMod = getBuiltin?.("node:sqlite");
    if (!sqliteMod?.DatabaseSync) {
      sqliteUnavailable = true;
      return null;
    }
    const { DatabaseSync } = sqliteMod;

    const dataDir = getWritableDataDir();
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const dbPath = path.join(dataDir, "sbs.db");
    const db = new DatabaseSync(dbPath);

    db.exec(`
      CREATE TABLE IF NOT EXISTS site_content (
        section_key TEXT PRIMARY KEY,
        data TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        quantity INTEGER,
        product TEXT,
        source TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        company TEXT NOT NULL,
        interest TEXT NOT NULL,
        message TEXT NOT NULL,
        email_status TEXT NOT NULL,
        whatsapp_status TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS database_connections (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        provider TEXT NOT NULL,
        host TEXT NOT NULL,
        port TEXT NOT NULL,
        database_name TEXT NOT NULL,
        username TEXT NOT NULL,
        connection_string TEXT NOT NULL,
        is_active INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);

    const connCount = db
      .prepare(`SELECT COUNT(*) AS cnt FROM database_connections`)
      .get() as { cnt: number };
    if (connCount.cnt === 0) {
      db.prepare(
        `INSERT INTO database_connections (name, provider, host, port, database_name, username, connection_string, is_active, status, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        "Primary Local SQLite",
        "SQLite (Local)",
        "localhost",
        "—",
        "sbs.db",
        "local",
        `file:${dbPath}`,
        1,
        "Connected",
        new Date().toISOString()
      );
    }

    const defaults = getDefaultCmsContent();
    const now = new Date().toISOString();
    const insertStmt = db.prepare(
      `INSERT OR IGNORE INTO site_content (section_key, data, updated_at) VALUES (?, ?, ?)`
    );
    for (const [key, value] of Object.entries(defaults)) {
      insertStmt.run(key, JSON.stringify(value), now);
    }

    dbInstance = db;
    return db;
  } catch {
    sqliteUnavailable = true;
    return null;
  }
}

export function getAllSiteContent(): CmsContent {
  try {
    const db = getDb();
    if (!db) {
      return getFallbackStore().content;
    }

    const defaults = getDefaultCmsContent();
    const rows = db
      .prepare(`SELECT section_key, data FROM site_content`)
      .all() as { section_key: string; data: string }[];

    const result: Record<string, unknown> = { ...defaults };
    for (const row of rows) {
      try {
        result[row.section_key] = JSON.parse(row.data);
      } catch {
        // keep default on parse error
      }
    }
    return result as unknown as CmsContent;
  } catch {
    return getDefaultCmsContent();
  }
}

export function updateSiteSection<K extends CmsSectionKey>(
  key: K,
  data: CmsContent[K]
): void {
  const now = new Date().toISOString();
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    store.content[key] = data;
    store.updatedAt[key] = now;
    persistFallbackStore();
    return;
  }

  db.prepare(
    `INSERT INTO site_content (section_key, data, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(section_key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
  ).run(key, JSON.stringify(data), now);
}

export function resetAllSiteContent(): CmsContent {
  const defaults = getDefaultCmsContent();
  const now = new Date().toISOString();
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    store.content = defaults;
    for (const key of Object.keys(defaults)) {
      store.updatedAt[key] = now;
    }
    persistFallbackStore();
    return defaults;
  }

  const upsert = db.prepare(
    `INSERT INTO site_content (section_key, data, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(section_key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
  );
  for (const [key, value] of Object.entries(defaults)) {
    upsert.run(key, JSON.stringify(value), now);
  }
  return defaults;
}

export function listInquiries(): InquiryRecord[] {
  const db = getDb();
  if (!db) {
    return getFallbackStore().inquiries.map((r) => ({ ...r }));
  }
  const rows = db
    .prepare(
      `SELECT id, name, email, quantity, product, source, created_at FROM inquiries ORDER BY id DESC`
    )
    .all() as InquiryRecord[];
  return rows.map((r) => ({ ...r }));
}

export function createInquiry(input: {
  name: string;
  email: string;
  quantity?: number | null;
  product?: string | null;
  source: string;
}): InquiryRecord {
  const now = new Date().toISOString();
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    const record: InquiryRecord = {
      id: store.nextId++,
      name: input.name,
      email: input.email,
      quantity: input.quantity ?? null,
      product: input.product ?? null,
      source: input.source,
      created_at: now,
    };
    store.inquiries.unshift(record);
    persistFallbackStore();
    return record;
  }

  const res = db
    .prepare(
      `INSERT INTO inquiries (name, email, quantity, product, source, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.name,
      input.email,
      input.quantity ?? null,
      input.product ?? null,
      input.source,
      now
    );

  return {
    id: Number(res.lastInsertRowid),
    name: input.name,
    email: input.email,
    quantity: input.quantity ?? null,
    product: input.product ?? null,
    source: input.source,
    created_at: now,
  };
}

export function deleteInquiry(id: number): void {
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    store.inquiries = store.inquiries.filter((i) => i.id !== id);
    persistFallbackStore();
    return;
  }
  db.prepare(`DELETE FROM inquiries WHERE id = ?`).run(id);
}

export function listSiteContentMeta(): SiteContentMeta[] {
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    return Object.entries(store.content).map(([section_key, value]) => ({
      section_key,
      updated_at: store.updatedAt[section_key] ?? new Date().toISOString(),
      size_bytes: JSON.stringify(value).length,
    }));
  }
  const rows = db
    .prepare(
      `SELECT section_key, updated_at, LENGTH(data) AS size_bytes FROM site_content ORDER BY section_key ASC`
    )
    .all() as SiteContentMeta[];
  return rows.map((r) => ({ ...r }));
}

export function listLeads(): LeadRecord[] {
  const db = getDb();
  if (!db) {
    return getFallbackStore().leads.map((r) => ({ ...r }));
  }
  const rows = db
    .prepare(
      `SELECT id, name, email, phone, company, interest, message, email_status, whatsapp_status, created_at FROM leads ORDER BY id DESC`
    )
    .all() as LeadRecord[];
  return rows.map((r) => ({ ...r }));
}

export function createLead(input: {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
  email_status: string;
  whatsapp_status: string;
}): LeadRecord {
  const now = new Date().toISOString();
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    const record: LeadRecord = {
      id: store.nextId++,
      ...input,
      created_at: now,
    };
    store.leads.unshift(record);
    persistFallbackStore();
    return record;
  }

  const res = db
    .prepare(
      `INSERT INTO leads (name, email, phone, company, interest, message, email_status, whatsapp_status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.name,
      input.email,
      input.phone,
      input.company,
      input.interest,
      input.message,
      input.email_status,
      input.whatsapp_status,
      now
    );

  return {
    id: Number(res.lastInsertRowid),
    ...input,
    created_at: now,
  };
}

export function deleteLead(id: number): void {
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    store.leads = store.leads.filter((l) => l.id !== id);
    persistFallbackStore();
    return;
  }
  db.prepare(`DELETE FROM leads WHERE id = ?`).run(id);
}

export function listDatabaseConnections(): DatabaseConnectionRecord[] {
  const db = getDb();
  if (!db) {
    return getFallbackStore().connections.map((r) => ({ ...r }));
  }
  const rows = db
    .prepare(
      `SELECT id, name, provider, host, port, database_name, username, connection_string, is_active, status, updated_at FROM database_connections ORDER BY is_active DESC, id ASC`
    )
    .all() as DatabaseConnectionRecord[];
  return rows.map((r) => ({ ...r }));
}

export function upsertDatabaseConnection(input: {
  id?: number;
  name: string;
  provider: string;
  host: string;
  port: string;
  database_name: string;
  username: string;
  connection_string: string;
  is_active?: boolean;
  status?: string;
}): DatabaseConnectionRecord {
  const now = new Date().toISOString();
  const status = input.status ?? "Configured";
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    if (input.is_active) {
      store.connections.forEach((c) => {
        c.is_active = 0;
      });
    }
    if (input.id) {
      const idx = store.connections.findIndex((c) => c.id === input.id);
      if (idx >= 0) {
        store.connections[idx] = {
          ...store.connections[idx],
          ...input,
          is_active: input.is_active ? 1 : store.connections[idx].is_active,
          status,
          updated_at: now,
        };
        persistFallbackStore();
        return { ...store.connections[idx] };
      }
    }
    const created: DatabaseConnectionRecord = {
      id: store.nextId++,
      name: input.name,
      provider: input.provider,
      host: input.host,
      port: input.port,
      database_name: input.database_name,
      username: input.username,
      connection_string: input.connection_string,
      is_active: input.is_active ? 1 : 0,
      status,
      updated_at: now,
    };
    store.connections.push(created);
    persistFallbackStore();
    return created;
  }

  if (input.is_active) {
    db.prepare(`UPDATE database_connections SET is_active = 0`).run();
  }

  if (input.id) {
    db.prepare(
      `UPDATE database_connections
       SET name = ?, provider = ?, host = ?, port = ?, database_name = ?, username = ?, connection_string = ?, is_active = COALESCE(?, is_active), status = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.name,
      input.provider,
      input.host,
      input.port,
      input.database_name,
      input.username,
      input.connection_string,
      input.is_active ? 1 : null,
      status,
      now,
      input.id
    );
    const updated = db
      .prepare(`SELECT * FROM database_connections WHERE id = ?`)
      .get(input.id) as DatabaseConnectionRecord;
    return { ...updated };
  }

  const res = db
    .prepare(
      `INSERT INTO database_connections (name, provider, host, port, database_name, username, connection_string, is_active, status, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.name,
      input.provider,
      input.host,
      input.port,
      input.database_name,
      input.username,
      input.connection_string,
      input.is_active ? 1 : 0,
      status,
      now
    );

  const inserted = db
    .prepare(`SELECT * FROM database_connections WHERE id = ?`)
    .get(Number(res.lastInsertRowid)) as DatabaseConnectionRecord;
  return { ...inserted };
}

export function setActiveDatabaseConnection(id: number): void {
  const now = new Date().toISOString();
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    store.connections.forEach((c) => {
      c.is_active = c.id === id ? 1 : 0;
      if (c.id === id) {
        c.status = "Connected";
        c.updated_at = now;
      }
    });
    persistFallbackStore();
    return;
  }
  db.prepare(`UPDATE database_connections SET is_active = 0`).run();
  db.prepare(
    `UPDATE database_connections SET is_active = 1, status = 'Connected', updated_at = ? WHERE id = ?`
  ).run(now, id);
}

export function deleteDatabaseConnection(id: number): void {
  const db = getDb();
  if (!db) {
    const store = getFallbackStore();
    store.connections = store.connections.filter(
      (c) => !(c.id === id && c.is_active === 0)
    );
    persistFallbackStore();
    return;
  }
  db.prepare(`DELETE FROM database_connections WHERE id = ? AND is_active = 0`).run(id);
}
