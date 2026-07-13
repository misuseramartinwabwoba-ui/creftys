import express from 'express';
import { db } from '../db/index.js';
import { authenticate, AuthRequest, requireRole } from '../middleware/auth.js';
import { validate, propertySchema } from '../middleware/validate.js';
import { randomUUID } from 'crypto';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// GET /api/properties - list properties
router.get('/', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
  const offset = (page-1)*limit;
  
  const rows = db.prepare("SELECT * FROM properties WHERE status = 'active' ORDER BY created_at DESC LIMIT ? OFFSET ?")
    .all(limit, offset) as any[];
  
  const data = rows.map(r => ({ ...r, images: JSON.parse(r.images || '[]') }));
  res.json({ data, page, limit });
});

// GET /api/properties/:id - get single property
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM properties WHERE id = ?').get(req.params.id) as any;
  if (!row) return res.status(404).json({ error: 'Not found' });
  row.images = JSON.parse(row.images || '[]');
  res.json(row);
});

// Middleware: check listing limit
const checkLimit = (req: AuthRequest, res: any, next: any) => {
  const user = db.prepare('SELECT role, free_trial_end FROM users WHERE id = ?').get(req.user!.id) as any;
  if (new Date(user.free_trial_end) < new Date()) {
    return res.status(403).json({ error: 'Trial expired' });
  }
  const limit = user.role === 'agency' ? 100 : 20;
  const count = (db.prepare("SELECT COUNT(*) c FROM properties WHERE agent_id=? AND status='active'").get(req.user!.id) as any).c;
  if (count >= limit) return res.status(403).json({ error: `Limit ${limit} reached` });
  next();
};

// POST /api/properties - create a property
router.post('/', authenticate, requireRole('broker','agency'), checkLimit, validate(propertySchema), (req: AuthRequest, res) => {
  const id = 'prop_' + randomUUID().slice(0,8);
  const p = req.body;
  
  db.prepare(`INSERT INTO properties (id, title, price, currency, location, district, bedrooms, bathrooms, area, type, purpose, images, agent_id)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
      id, p.title, p.price, p.currency||'UGX', p.location, p.district, p.bedrooms, p.bathrooms, 
      p.area, p.type, p.purpose, JSON.stringify(p.images||[]), req.user!.id
    );
  
  res.json({ success: true, id });
});

// POST /api/properties/broker/properties/with-images - upload property with images
router.post('/broker/properties/with-images', authenticate, upload.array('images', 10), (req, res) => {
  const property = JSON.parse(req.body.data);
  const images = (req.files as Express.Multer.File[]).map(f => `/uploads/${f.filename}`);
  const id = `broker_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  property.id = id;
  property.images = images;
  property.status = 'pending';
  property.agent_id = req.user!.id;
  const stmt = db.prepare(`
    INSERT INTO properties (id, title, price, currency, location, bedrooms, bathrooms, area, type, purpose, images, agent_id, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    id, property.title, property.price, property.currency, property.location,
    property.bedrooms, property.bathrooms, property.area, property.type, property.purpose,
    JSON.stringify(images), req.user!.id, 'pending'
  );
  res.json({ success: true, id });
});

router.get("/recently-verified", (req, res) => { const rows = db.prepare("SELECT id, title, location, images, verifiedAt FROM properties WHERE status='active' AND verifiedAt IS NOT NULL ORDER BY verifiedAt DESC LIMIT 4").all() as any[]; rows.forEach(r => { r.images = JSON.parse(r.images || "[]"); }); res.json({ data: rows }); });
export default router;

router.get('/batch', (req, res) => {
  const idsParam = req.query.ids;
  if (!idsParam) return res.json([]);
  const ids = String(idsParam).split(',').map(Number).filter(Number.isFinite);
  if (ids.length === 0) return res.json([]);
  const placeholders = ids.map(() => '?').join(',');
  const rows = db.prepare(`SELECT * FROM properties WHERE id IN (${placeholders})`).all(ids);
  rows.forEach(r => r.images = JSON.parse(r.images || '[]'));
  res.json(rows);
});

router.get('/recently-verified', (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 4, 12);
  // Check if verified column exists; fallback to created_at
  let column = 'verified_at';
  try { db.prepare('SELECT verified_at FROM properties LIMIT 1').get(); } catch(e) { column = 'created_at'; }
  const rows = db.prepare(`SELECT id, title, location, price, images, ${column} as verified_at FROM properties WHERE verified = 1 ORDER BY ${column} DESC LIMIT ?`).all(limit);
  rows.forEach(r => r.images = JSON.parse(r.images || '[]'));
  res.json(rows);
});
