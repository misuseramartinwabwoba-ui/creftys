import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db/index.js';
import { validate, registerSchema, loginSchema } from '../middleware/validate.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', validate(registerSchema), async (req, res) => {
  const { phone, password, name, role, agencyId } = req.body;

  const existing = db.prepare('SELECT id FROM users WHERE phone = ?').get(phone);
  if (existing) return res.status(409).json({ error: 'Phone already registered' });

  const hash = await bcrypt.hash(password, 12);
  const stmt = db.prepare(`
    INSERT INTO users (phone, password_hash, name, role, agency_id)
    VALUES (?, ?, ?, ?, ?)
  `);
  const result = stmt.run(phone, hash, name || null, role || 'broker', agencyId || null);

  const token = jwt.sign(
    { id: result.lastInsertRowid, phone, role: role || 'broker' },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  );

  const user = db.prepare('SELECT id, phone, name, role, free_trial_end FROM users WHERE id = ?')
    .get(result.lastInsertRowid);

  res.json({ token, user });
});

router.post('/login', validate(loginSchema), async (req, res) => {
  const { phone, password } = req.body;
  const user = db.prepare(`
    SELECT id, phone, name, role, password_hash, free_trial_end
    FROM users WHERE phone = ?
  `).get(phone) as any;

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid phone or password' });
  }

  const token = jwt.sign(
    { id: user.id, phone: user.phone, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  );

  delete user.password_hash;
  res.json({ token, user });
});

router.get('/me', authenticate, (req: AuthRequest, res) => {
  const user = db.prepare(`
    SELECT id, phone, name, role, email, bio, avatar, service_areas,
           specialties, professional_roles, onboarding_step, training_completed,
           free_trial_end, saved_properties
    FROM users WHERE id = ?
  `).get(req.user!.id) as any;

  if (!user) return res.status(404).json({ error: 'User not found' });

  try {
    user.service_areas = JSON.parse(user.service_areas || '[]');
    user.specialties = JSON.parse(user.specialties || '[]');
    user.professional_roles = JSON.parse(user.professional_roles || '[]');
    user.saved_properties = JSON.parse(user.saved_properties || '[]');
  } catch {}
  res.json(user);
});

export default router;
