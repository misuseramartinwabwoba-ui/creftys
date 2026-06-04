import express from 'express';
import cors from 'cors';
import { seedProperties } from './seed';

const app = express();
app.use(cors());
app.use(express.json());

// Simple in-memory store
let allProperties: any[] = [];

async function main() {
  // Seed the store
  allProperties = seedProperties;
  console.log(`✅ Seed: ${allProperties.length} properties loaded into memory`);

  // Get all properties (with optional filters)
  app.get('/api/properties', (req, res) => {
    const { district, minPrice, maxPrice, intent } = req.query;
    let filtered = allProperties;
    if (district) filtered = filtered.filter(p => p.district === district);
    if (minPrice) filtered = filtered.filter(p => p.priceUgx >= Number(minPrice));
    if (maxPrice) filtered = filtered.filter(p => p.priceUgx <= Number(maxPrice));
    if (intent) filtered = filtered.filter(p => p.listingIntent === intent);
    res.json(filtered);
  });

  // Get single property by ID
  app.get('/api/properties/:id', (req, res) => {
    const property = allProperties.find(p => p.id === req.params.id);
    if (!property) return res.status(404).json({ error: 'Property not found' });
    res.json(property);
  });

  // Lead endpoint (stub for now)
  app.post('/api/leads', (req, res) => {
    console.log('Lead received:', req.body);
    res.json({ ok: true });
  });

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`🚀 OwnIt UG API running on http://localhost:${PORT}`);
  });
}

main().catch(console.error);
