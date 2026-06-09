import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const db = new Database(path.join(__dirname, '../../ownit.db'));

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      phone TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT,
      role TEXT CHECK(role IN ('broker', 'agency', 'buyer')) DEFAULT 'broker',
      agency_id TEXT,
      email TEXT,
      bio TEXT,
      avatar TEXT,
      service_areas TEXT,
      specialties TEXT,
      professional_roles TEXT,
      onboarding_step TEXT,
      training_completed INTEGER DEFAULT 0,
      listing_limit INTEGER DEFAULT 20,
      listing_limit_reset TEXT,
      free_trial_end TEXT,
      saved_properties TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS properties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      price INTEGER NOT NULL,
      currency TEXT DEFAULT 'UGX',
      location TEXT NOT NULL,
      district TEXT,
      bedrooms INTEGER,
      bathrooms INTEGER,
      area REAL,
      type TEXT,
      purpose TEXT CHECK(purpose IN ('SALE','RENT')),
      images TEXT,
      agent_id INTEGER REFERENCES users(id),
      status TEXT DEFAULT 'active',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const userCount = (db.prepare('SELECT COUNT(*) c FROM users').get() as any).c;
  if (userCount === 0) {
    const hash = bcrypt.hashSync('demo123', 10);
    const trialEnd = new Date(Date.now() + 30*24*60*60*1000).toISOString();
    db.prepare(`
      INSERT INTO users (phone, password_hash, name, role, free_trial_end, listing_limit)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run('+256700000000', hash, 'Demo Broker', 'broker', trialEnd, 100);
  }

  console.log('✅ Database ready with unified schema');
}
