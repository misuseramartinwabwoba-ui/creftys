import { Router } from 'express';
import { db } from '../db/index.js';

const router = Router();

router.get('/training/videos', (req, res) => {
  const videos = db.prepare('SELECT * FROM training_videos ORDER BY order_num').all();
  res.json(videos);
});

router.get('/whatsapp/groups', (req, res) => {
  const groups = db.prepare('SELECT * FROM whatsapp_groups WHERE is_active = 1').all();
  res.json(groups);
});

router.get('/professionals/search', (req, res) => {
  const q = `%${req.query.q || ''}%`;
  const results = db.prepare(`
    SELECT id, name, role, bio, service_areas, specialties
    FROM users
    WHERE (role = 'broker' OR role = 'agency') AND (name LIKE ? OR bio LIKE ?)
  `).all(q, q);
  res.json(results);
});

export default router;
