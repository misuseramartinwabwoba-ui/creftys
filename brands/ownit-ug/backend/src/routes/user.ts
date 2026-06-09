import { Router } from 'express';
import { db } from '../db/index.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/user/me – returns full user profile (same shape as auth.ts /me)
router.get('/me', authenticate, (req: AuthRequest, res) => {
  const user = db.prepare(`
    SELECT id, phone, name, role, email, bio, avatar, service_areas,
           specialties, professional_roles, onboarding_step, training_completed,
           free_trial_end, saved_properties, listing_limit, listing_limit_reset
    FROM users WHERE id = ?
  `).get(req.user!.id) as any;

  if (!user) return res.status(404).json({ error: 'User not found' });

  // Parse JSON fields
  try {
    user.service_areas = JSON.parse(user.service_areas || '[]');
    user.specialties = JSON.parse(user.specialties || '[]');
    user.professional_roles = JSON.parse(user.professional_roles || '[]');
    user.saved_properties = JSON.parse(user.saved_properties || '[]');
  } catch {}
  res.json(user);
});

// PUT /api/user/profile – update profile fields
router.put('/profile', authenticate, (req: AuthRequest, res) => {
  const { bio, avatar, serviceAreas, specialties, professionalRoles } = req.body;
  const stmt = db.prepare(`
    UPDATE users SET bio = ?, avatar = ?, service_areas = ?, specialties = ?, professional_roles = ?
    WHERE id = ?
  `);
  stmt.run(bio, avatar, JSON.stringify(serviceAreas), JSON.stringify(specialties), JSON.stringify(professionalRoles), req.user!.id);
  res.json({ success: true });
});

// POST /api/user/complete-onboarding – update onboarding step
router.post('/complete-onboarding', authenticate, (req: AuthRequest, res) => {
  db.prepare('UPDATE users SET onboarding_step = ? WHERE id = ?').run(req.body.step, req.user!.id);
  res.json({ success: true });
});

// POST /api/user/training-complete – mark training completed
router.post('/training-complete', authenticate, (req: AuthRequest, res) => {
  db.prepare('UPDATE users SET training_completed = 1 WHERE id = ?').run(req.user!.id);
  res.json({ success: true });
});

// POST /api/user/join-whatsapp-group – track WhatsApp group join
router.post('/join-whatsapp-group', authenticate, (req: AuthRequest, res) => {
  db.prepare('UPDATE users SET whatsapp_group_joined = 1 WHERE id = ?').run(req.user!.id);
  res.json({ success: true });
});

// GET /api/user/limits – get remaining listing limit and reset date
router.get('/limits', authenticate, (req: AuthRequest, res) => {
  const user = db.prepare('SELECT role, listing_limit, listing_limit_reset, free_trial_end FROM users WHERE id = ?').get(req.user!.id) as any;
  const now = new Date();
  let remaining = user.listing_limit;
  if (user.listing_limit_reset && new Date(user.listing_limit_reset) < now) {
    remaining = user.role === 'agency' ? 100 : 20;
    const resetDate = new Date();
    resetDate.setDate(resetDate.getDate() + 30);
    db.prepare('UPDATE users SET listing_limit = ?, listing_limit_reset = ? WHERE id = ?').run(remaining, resetDate.toISOString().split('T')[0], req.user!.id);
    return res.json({ remaining, resetDate: resetDate.toISOString().split('T')[0] });
  }
  res.json({ remaining: user.listing_limit, resetDate: user.listing_limit_reset });
});

export default router;