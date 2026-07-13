import { Router } from 'express';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/request', authenticate, (req, res) => {
  const { propertyId, targetBrokerId, commissionSplit, message } = req.body;
  const stmt = db.prepare(`
    INSERT INTO cobroking_requests (property_id, requesting_broker_id, target_broker_id, commission_split, message)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run(propertyId, req.user!.id, targetBrokerId, commissionSplit, message);
  res.json({ success: true });
});

router.post('/respond', authenticate, (req, res) => {
  const { requestId, accept } = req.body;
  const status = accept ? 'accepted' : 'rejected';
  const result = db.prepare(`
    UPDATE cobroking_requests SET status = ? WHERE id = ? AND target_broker_id = ?
  `).run(status, requestId, req.user!.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Request not found' });
  res.json({ success: true });
});

export default router;
