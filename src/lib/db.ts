import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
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

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "sbs.db");

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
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

  // Seed default primary SQLite connection if empty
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
      "file:./data/sbs.db",
      1,
      "Connected",
      new Date().toISOString()
    );
  }

  // Seed missing section keys with defaults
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
}

export function getAllSiteContent(): CmsContent {
  const db = getDb();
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
}

export function updateSiteSection<K extends CmsSectionKey>(
  key: K,
  data: CmsContent[K]
): void {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO site_content (section_key, data, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(section_key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
  ).run(key, JSON.stringify(data), now);
}

export function resetAllSiteContent(): CmsContent {
  const db = getDb();
  const defaults = getDefaultCmsContent();
  const now = new Date().toISOString();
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
  const rows = db
    .prepare(
      `SELECT id, name, email, quantity, product, source, created_at FROM inquiries ORDER BY id DESC`
    )
    .all() as unknown as InquiryRecord[];
  return rows.map((r) => ({ ...r }));
}

export function createInquiry(input: {
  name: string;
  email: string;
  quantity?: number | null;
  product?: string | null;
  source: string;
}): InquiryRecord {
  const db = getDb();
  const now = new Date().toISOString();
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
  db.prepare(`DELETE FROM inquiries WHERE id = ?`).run(id);
}

export function listSiteContentMeta(): SiteContentMeta[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT section_key, updated_at, LENGTH(data) AS size_bytes FROM site_content ORDER BY section_key ASC`
    )
    .all() as unknown as SiteContentMeta[];
  return rows.map((r) => ({ ...r }));
}

export function listLeads(): LeadRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, name, email, phone, company, interest, message, email_status, whatsapp_status, created_at FROM leads ORDER BY id DESC`
    )
    .all() as unknown as LeadRecord[];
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
  const db = getDb();
  const now = new Date().toISOString();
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
  db.prepare(`DELETE FROM leads WHERE id = ?`).run(id);
}

export function listDatabaseConnections(): DatabaseConnectionRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, name, provider, host, port, database_name, username, connection_string, is_active, status, updated_at FROM database_connections ORDER BY is_active DESC, id ASC`
    )
    .all() as unknown as DatabaseConnectionRecord[];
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
  const db = getDb();
  const now = new Date().toISOString();
  const status = input.status ?? "Configured";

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
      .get(input.id) as unknown as DatabaseConnectionRecord;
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
    .get(Number(res.lastInsertRowid)) as unknown as DatabaseConnectionRecord;
  return { ...inserted };
}

export function setActiveDatabaseConnection(id: number): void {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`UPDATE database_connections SET is_active = 0`).run();
  db.prepare(
    `UPDATE database_connections SET is_active = 1, status = 'Connected', updated_at = ? WHERE id = ?`
  ).run(now, id);
}

export function deleteDatabaseConnection(id: number): void {
  const db = getDb();
  db.prepare(`DELETE FROM database_connections WHERE id = ? AND is_active = 0`).run(id);
}
