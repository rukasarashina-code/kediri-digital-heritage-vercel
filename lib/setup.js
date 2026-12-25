import bcrypt from 'bcryptjs';
import { q, one } from '@/lib/db';
import { SITES, TIMELINE, ARTICLES, EVENTS, FAQ, GALLERY } from '@/lib/seed';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, username VARCHAR(40) NOT NULL UNIQUE, email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, role VARCHAR(10) NOT NULL DEFAULT 'user' CHECK (role IN ('admin','user')),
    failed_count INT NOT NULL DEFAULT 0, locked_until TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
  `CREATE TABLE IF NOT EXISTS sites (
    id SERIAL PRIMARY KEY, name VARCHAR(150) NOT NULL, slug VARCHAR(170) NOT NULL UNIQUE, category VARCHAR(30) NOT NULL, era VARCHAR(40) NOT NULL,
    year_label VARCHAR(60), kecamatan VARCHAR(80) NOT NULL, address VARCHAR(200), latitude DOUBLE PRECISION, longitude DOUBLE PRECISION,
    summary VARCHAR(400) NOT NULL, description TEXT NOT NULL, summary_en VARCHAR(400), description_en TEXT,
    image VARCHAR(400), alt_text VARCHAR(200), is_featured BOOLEAN NOT NULL DEFAULT FALSE, views INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
  `CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY, title VARCHAR(200) NOT NULL, slug VARCHAR(220) NOT NULL UNIQUE, title_en VARCHAR(200),
    excerpt VARCHAR(400) NOT NULL, body TEXT NOT NULL, body_en TEXT, image VARCHAR(400), alt_text VARCHAR(200),
    status VARCHAR(10) NOT NULL DEFAULT 'published' CHECK (status IN ('published','draft')),
    author_id INT REFERENCES users(id) ON DELETE SET NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
  `CREATE TABLE IF NOT EXISTS timeline (
    id SERIAL PRIMARY KEY, year_label VARCHAR(40) NOT NULL, sort_year INT NOT NULL, era VARCHAR(40) NOT NULL,
    title VARCHAR(160) NOT NULL, description TEXT NOT NULL, title_en VARCHAR(160), description_en TEXT)`,
  `CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY, title VARCHAR(160) NOT NULL, event_date DATE NOT NULL, location VARCHAR(160), description TEXT,
    image VARCHAR(400), alt_text VARCHAR(200))`,
  `CREATE TABLE IF NOT EXISTS gallery (
    id SERIAL PRIMARY KEY, title VARCHAR(160) NOT NULL, category VARCHAR(30) NOT NULL DEFAULT 'Lainnya', image VARCHAR(400) NOT NULL, alt_text VARCHAR(200),
    site_id INT REFERENCES sites(id) ON DELETE CASCADE, article_id INT REFERENCES articles(id) ON DELETE CASCADE, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY, site_id INT NOT NULL REFERENCES sites(id) ON DELETE CASCADE, user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5), comment VARCHAR(1000) NOT NULL, is_visible BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
  `CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(120) NOT NULL, type VARCHAR(30) NOT NULL DEFAULT 'Kontak',
    message TEXT NOT NULL, is_read BOOLEAN NOT NULL DEFAULT FALSE, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`,
  `CREATE TABLE IF NOT EXISTS faq (
    id SERIAL PRIMARY KEY, question VARCHAR(250) NOT NULL, answer TEXT NOT NULL, question_en VARCHAR(250), answer_en TEXT, sort_order INT NOT NULL DEFAULT 0)`,
  'CREATE INDEX IF NOT EXISTS idx_sites_cat ON sites (category)',
  'CREATE INDEX IF NOT EXISTS idx_sites_kec ON sites (kecamatan)',
  'CREATE INDEX IF NOT EXISTS idx_gallery_site ON gallery (site_id)',
  'CREATE INDEX IF NOT EXISTS idx_gallery_article ON gallery (article_id)',
];

async function isEmpty(table) {
  const r = await one(`SELECT COUNT(*)::int AS n FROM ${table}`);
  return r.n === 0;
}

export async function runSetup({ reset = false } = {}) {
  const log = [];
  if (reset) {
    await q('DROP TABLE IF EXISTS reviews, gallery, messages, faq, events, timeline, articles, sites, users CASCADE');
    log.push('RESET: semua tabel lama dihapus.');
  }
  for (const s of SCHEMA) await q(s);
  log.push('Skema database siap.');

  // Akun percobaan
  const adminPw = process.env.ADMIN_PASSWORD || 'Admin@Kediri2026';
  const demoPw = process.env.DEMO_PASSWORD || 'User@Kediri2026';
  await q(
    `INSERT INTO users (name, username, email, password, role) VALUES ($1,$2,$3,$4,'admin') ON CONFLICT (username) DO NOTHING`,
    ['Administrator', 'admin', 'admin@kediri-heritage.example', bcrypt.hashSync(adminPw, 10)]
  );
  await q(
    `INSERT INTO users (name, username, email, password, role) VALUES ($1,$2,$3,$4,'user') ON CONFLICT (username) DO NOTHING`,
    ['Pengunjung Demo', 'pengunjung', 'pengunjung@kediri-heritage.example', bcrypt.hashSync(demoPw, 10)]
  );
  log.push('Akun percobaan siap (admin dan pengunjung).');

  if (await isEmpty('sites')) {
    for (const s of SITES) {
      await q(
        `INSERT INTO sites (name, slug, category, era, year_label, kecamatan, address, latitude, longitude, summary, description, summary_en, description_en, image, alt_text, is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
        [s.name, s.slug, s.category, s.era, s.year_label ?? null, s.kecamatan, s.address ?? null, s.latitude ?? null, s.longitude ?? null,
         s.summary, s.description, s.summary_en ?? null, s.description_en ?? null, s.image ?? null, s.alt_text ?? null, !!s.is_featured]
      );
    }
    log.push(`${SITES.length} situs dimasukkan.`);
  }
  if (await isEmpty('timeline')) {
    for (const t of TIMELINE) {
      await q(`INSERT INTO timeline (year_label, sort_year, era, title, description, title_en, description_en) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [t.year_label, t.sort_year, t.era, t.title, t.description, t.title_en ?? null, t.description_en ?? null]);
    }
    log.push(`${TIMELINE.length} peristiwa linimasa dimasukkan.`);
  }
  if (await isEmpty('articles')) {
    const admin = await one(`SELECT id FROM users WHERE username = 'admin'`);
    for (const a of ARTICLES) {
      await q(`INSERT INTO articles (title, slug, title_en, excerpt, body, status, author_id) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [a.title, a.slug, a.title_en ?? null, a.excerpt, a.body, a.status ?? 'published', admin ? admin.id : null]);
    }
    log.push(`${ARTICLES.length} artikel dimasukkan.`);
  }
  if (await isEmpty('events')) {
    for (const e of EVENTS) await q(`INSERT INTO events (title, event_date, location, description) VALUES ($1,$2,$3,$4)`, [e.title, e.event_date, e.location ?? null, e.description ?? null]);
    log.push(`${EVENTS.length} agenda dimasukkan.`);
  }
  if (await isEmpty('faq')) {
    for (const f of FAQ) await q(`INSERT INTO faq (question, answer, question_en, answer_en, sort_order) VALUES ($1,$2,$3,$4,$5)`, [f.question, f.answer, f.question_en ?? null, f.answer_en ?? null, f.sort_order ?? 0]);
    log.push(`${FAQ.length} FAQ dimasukkan.`);
  }
  if (await isEmpty('gallery')) {
    for (const g of GALLERY) await q(`INSERT INTO gallery (title, category, image, alt_text) VALUES ($1,$2,$3,$4)`, [g.title, g.category, g.image, g.alt_text ?? null]);
    log.push(`${GALLERY.length} foto galeri dimasukkan.`);
  }
  return { log, adminPw, demoPw };
}
