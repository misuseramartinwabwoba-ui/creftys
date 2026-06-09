import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db/index.js';
import { validate, registerSchema, loginSchema } from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';
const router = express.Router();
router.post('/register', validate(registerSchema), async (req, res) => {
    const { phone, password, name, role } = req.body;
    const existing = db.prepare('SELECT id FROM users WHERE phone = ?').get(phone);
    if (existing)
        return res.status(409).json({ error: 'Phone registered' });
    const hash = await bcrypt.hash(password, 12);
    const result = db.prepare('INSERT INTO users (phone, password, name, role) VALUES (?,?,?,?)')
        .run(phone, hash, name, role || 'seeker');
    const token = jwt.sign({ id: result.lastInsertRowid, phone, role: role || 'seeker' }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: result.lastInsertRowid, phone, name, role: role || 'seeker' } });
});
router.post('/login', validate(loginSchema), async (req, res) => {
    const { phone, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, phone: user.phone, name: user.name, role: user.role } });
});
router.get('/me', authenticate, (req, res) => {
    const user = db.prepare(`SELECT id, phone, name, role, bio, avatar, service_areas, specialties, 
    professional_roles, onboarding_step, training_completed FROM users WHERE id = ?`)
        .get(req.user.id);
    if (user) {
        try {
            user.service_areas = JSON.parse(user.service_areas || '[]');
            user.specialties = JSON.parse(user.specialties || '[]');
            user.professional_roles = JSON.parse(user.professional_roles || '[]');
        }
        catch { }
    }
    res.json(user);
});
export default router;
