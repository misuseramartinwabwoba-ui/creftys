import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDb } from './db/index.js';
import professionalsRoutes from "./routes/professionals.js";
import statsRoutes from "./routes/stats.js";
import authRoutes from './routes/auth.js';
import propertyRoutes from './routes/properties.js';
import userRoutes from './routes/user.js';
import cobrokingRoutes from './routes/cobroking.js';
import agencyRoutes from './routes/agency.js';
import metaRoutes from './routes/meta.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET missing');

app.use(helmet());
app.use(cors({ 
  origin: process.env.WEB_ORIGIN?.split(',') || true, 
  credentials: true 
}));
app.use(express.json({ limit: '10mb' }));

app.use('/api/', rateLimit({ windowMs: 15*60*1000, max: 100 }));
app.use('/api/auth', rateLimit({ windowMs: 15*60*1000, max: 20 }));
app.use("/api", statsRoutes);

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

initDb();

app.use('/api/auth', authRoutes);
app.use("/api", statsRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/user', userRoutes);
app.use('/api/cobroking', cobrokingRoutes);
app.use('/api', metaRoutes);
app.use('/api/agency', agencyRoutes);

app.get('/health', (_, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`🚀 OwnIt UG API running on http://localhost:${PORT}`);
});
