import express from 'express';
import { db } from '../db/index.js';
const router = express.Router();
router.get('/training/videos', (req, res) => {
    const videos = db.prepare('SELECT * FROM training_videos ORDER BY order_num').all();
    res.json(videos);
});
router.get('/whatsapp/groups', (req, res) => {
    const groups = db.prepare('SELECT * FROM whatsapp_groups WHERE is_active=1').all();
    res.json(groups);
});
export default router;
