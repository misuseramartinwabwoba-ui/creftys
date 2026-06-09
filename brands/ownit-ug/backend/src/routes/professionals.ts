import { Router } from 'express';
import { db } from '../db/index.js';
const router = Router();
router.get('/top', (req, res) => {
  const limit = parseInt(req.query.limit as string) || 4;
  const rows = db.prepare(`
    SELECT id, name, role, district, rating, review_count FROM users 
    WHERE role IN ('broker','agency') AND rating IS NOT NULL 
    ORDER BY rating DESC LIMIT ?
  `).all(limit);
  res.json(rows);
});
export default router;
