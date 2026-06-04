import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createSearchRouter(pool: Pool): Router {
  const router = Router();

  // Fulltext search
  router.get('/', async (req: Request, res: Response) => {
    const q = (req.query.q as string || '').trim();
    if (!q) return res.json({ query: q, results: [] });

    const result = await pool.query(`
      SELECT id, name, type, district, municipality, division, sub_county, parish, village,
             latitude, longitude, aliases,
             CONCAT_WS(', ', name, COALESCE(parish, division), district, 'Uganda') as "canonicalAddress"
      FROM administrative_nodes
      WHERE normalized_name ILIKE $1
         OR $1 = ANY(aliases)
         OR district ILIKE $1
         OR parish ILIKE $1
         OR municipality ILIKE $1
      ORDER BY 
        CASE WHEN tier = 'VILLAGE' THEN 1 WHEN tier = 'PARISH' THEN 2 ELSE 3 END,
        name
      LIMIT 20
    `, [`%${q}%`]);

    res.json({ query: q, results: result.rows });
  });

  // Hierarchy picker
  router.get('/districts', async (_req: Request, res: Response) => {
    const result = await pool.query(`SELECT DISTINCT district FROM administrative_nodes ORDER BY district`);
    res.json(result.rows.map((r: any) => r.district));
  });

  router.get('/subcounties', async (req: Request, res: Response) => {
    const { district } = req.query;
    if (!district) return res.status(400).json({ error: 'district required' });
    const result = await pool.query(
      `SELECT DISTINCT COALESCE(sub_county, division, municipality) as name FROM administrative_nodes WHERE district = $1 AND COALESCE(sub_county, division, municipality) IS NOT NULL ORDER BY name`,
      [district]
    );
    res.json(result.rows);
  });

  router.get('/parishes', async (req: Request, res: Response) => {
    const { district, subcounty } = req.query;
    if (!district || !subcounty) return res.status(400).json({ error: 'district and subcounty required' });
    const result = await pool.query(
      `SELECT DISTINCT COALESCE(parish, ward) as name FROM administrative_nodes WHERE district = $1 AND (sub_county = $2 OR division = $2 OR municipality = $2) AND COALESCE(parish, ward) IS NOT NULL ORDER BY name`,
      [district, subcounty]
    );
    res.json(result.rows);
  });

  return router;
}