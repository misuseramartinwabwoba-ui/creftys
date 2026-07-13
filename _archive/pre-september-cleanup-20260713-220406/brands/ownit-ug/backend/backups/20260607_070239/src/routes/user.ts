import express from 'express';
import { db } from '../db/index.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = express.Router();

router.put('/profile', authenticate, (req: AuthRequest, res) => {
  const { bio, avatar, serviceAreas, specialties, professionalRoles } = req.body;
  db.prepare(`UPDATE users SET bio=?, avatar=?, service_areas=?, specialties=?, professional_roles=? WHERE id=?`)
    .run(bio, avatar, JSON.stringify(serviceAreas||[]), JSON.stringify(specialties||[]), 
      JSON.stringify(professionalRoles||[]), req.user!.id);
  res.json({ success: true });
});

router.get('/limits', authenticate, (req: AuthRequest, res) => {
  const user = db.prepare('SELECT role, free_trial_end FROM users WHERE id=?').get(req.user!.id) as any;
  const limit = user.role === 'agency' ? 100 : 20;
  const used = (db.prepare('SELECT COUNT(*) c FROM properties WHERE agent_id=? AND status="active"').get(req.user!.id) as any).c;
  res.json({ limit, used, remaining: limit - used, trialEnd: user.free_trial_end });
});

export default router;
