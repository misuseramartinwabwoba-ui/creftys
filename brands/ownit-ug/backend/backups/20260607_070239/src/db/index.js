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
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT CHECK(role IN ('broker','agency','admin')) DEFAULT 'broker',
      full_name TEXT,
      phone TEXT,
      free_trial_end TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS properties (
      id TEXT PRIMARY KEY,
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
      agent_id TEXT REFERENCES users(id),
      status TEXT DEFAULT 'active',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
    // seed demo user if needed
    const userCount = db.prepare('SELECT COUNT(*) c FROM users').get().c;
    if (userCount === 0) {
        const hash = bcrypt.hashSync('demo123', 10);
        const trialEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
        db.prepare('INSERT INTO users (id, email, password_hash, role, full_name, free_trial_end) VALUES (?,?,?,?,?,?)')
            .run('user_demo', 'demo@ownit.ug', hash, 'broker', 'Demo Broker', trialEnd);
    }
    console.log('✅ Database ready');
}
