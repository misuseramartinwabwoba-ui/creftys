import express from 'express';
import { db } from '../db/index.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = express.Router();

router.post('/request', authenticate, (req: AuthRequest, res) => {
  const { propertyId, targetBrokerId, commissionSplit, message } = req.body;
  db.prepare(`INSERT INTO cobroking_requests (property_id, requesting_broker_id, target_broker_id, commission_split, message) VALUES (?,?,?,?,?)`).run(propertyId, req.user!.id, targetBrokerId, commissionSplit, message);
  res.json({ success: true });
});

router.post('/respond', authenticate, (req: AuthRequest, res) => {
  const { requestId, accept } = req.body;
  const status = accept ? 'accepted' : 'rejected';
  const result = db.prepare('UPDATE cobroking_requests SET status=? WHERE id=? AND target_broker_id=?').run(status, requestId, req.user!.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true });
});

export default router;
