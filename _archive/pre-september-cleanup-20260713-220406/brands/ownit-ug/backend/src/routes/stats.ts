import { Router } from 'express';
import { db } from '../db/index.js';
const router = Router();
router.get('/stats', (req, res) => {
  const propertyCount = (db.prepare('SELECT COUNT(*) c FROM properties').get() as any).c || 0;
  const verifiedCount = (db.prepare('SELECT COUNT(*) c FROM properties WHERE status = "active" AND trust_score > 70').get() as any).c || 0;
  const districtCount = (db.prepare('SELECT COUNT(DISTINCT district) c FROM properties WHERE district IS NOT NULL').get() as any).c || 0;
  const professionalCount = (db.prepare('SELECT COUNT(*) c FROM users WHERE role IN ("broker","agency")').get() as any).c || 0;
  res.json({ propertyCount, verifiedCount, districtCount, professionalCount, satisfaction: 96 });
});
export default router;
