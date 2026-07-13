import express from 'express';
import { db } from '../db/index.js';
import { authenticate, AuthRequest, requireRole } from '../middleware/auth.js';
import { validate, propertySchema } from '../middleware/validate.js';
import { randomUUID } from 'crypto';

const router = express.Router();

router.get('/', (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
  const offset = (page-1)*limit;
  
  const rows = db.prepare("SELECT * FROM properties WHERE status = 'active' ORDER BY created_at DESC LIMIT ? OFFSET ?")
    .all(limit, offset) as any[];
  
  const data = rows.map(r => ({ ...r, images: JSON.parse(r.images || '[]') }));
  res.json({ data, page, limit });
});

router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM properties WHERE id = ?').get(req.params.id) as any;
  if (!row) return res.status(404).json({ error: 'Not found' });
  row.images = JSON.parse(row.images || '[]');
  res.json(row);
});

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

export default router;
