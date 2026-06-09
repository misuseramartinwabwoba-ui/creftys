import { Router } from 'express';
import { db } from '../db/index.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/requests', authenticate, (req, res) => {
  const requests = db.prepare(`
    SELECT ar.*, u.name as broker_name, u.phone as broker_phone
    FROM agency_requests ar
    JOIN users u ON ar.broker_id = u.id
    WHERE ar.agency_id = ? AND ar.status = 'pending'
  `).all(req.user!.id);
  res.json(requests);
});

router.post('/respond-request', authenticate, (req, res) => {
  const { requestId, accept } = req.body;
  const status = accept ? 'accepted' : 'rejected';
  const result = db.prepare(`
    UPDATE agency_requests SET status = ? WHERE id = ? AND agency_id = ?
  `).run(status, requestId, req.user!.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Request not found' });
  if (accept) {
    const reqData = db.prepare('SELECT broker_id FROM agency_requests WHERE id = ?').get(requestId);
    db.prepare('UPDATE users SET agency_id = ? WHERE id = ?').run(req.user!.id, reqData.broker_id);
  }
  res.json({ success: true });
});

export default router;
