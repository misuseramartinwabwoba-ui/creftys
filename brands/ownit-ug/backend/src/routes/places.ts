import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createPlacesRouter(pool: Pool): Router {
  const router = Router();

  router.get('/', async (_req: Request, res: Response) => {
    const result = await pool.query(`SELECT id, name, type, district, latitude, longitude FROM administrative_nodes LIMIT 50`);
    res.json({ places: result.rows });
  });

  router.get('/district/:district', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT id, name, type, district, parish, latitude, longitude FROM administrative_nodes WHERE district ILIKE $1 ORDER BY name`,
      [req.params.district]
    );
    res.json({ district: req.params.district, places: result.rows });
  });

  router.get('/:id', async (req: Request, res: Response) => {
    const result = await pool.query(`SELECT * FROM administrative_nodes WHERE id = $1`, [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });
    const row = result.rows[0];
    res.json({
      id: row.id,
      name: row.name,
      type: row.type,
      hierarchy: {
        district: row.district,
        municipality: row.municipality || row.division,
        parish: row.parish || row.ward,
        village: row.village,
      },
      coordinates: { lat: row.latitude, lng: row.longitude },
      canonicalAddress: [row.name, row.parish, row.district, 'Uganda'].filter(Boolean).join(', '),
      spatialRefs: {
        a5: row.a5_cell_hex,
        s2: row.s2_cell_id,
        h3: row.h3_cell_index,
      },
      aliases: row.aliases,
    });
  });

  return router;
}
// Add this route to the existing places router
router.get('/nearby', async (req: Request, res: Response) => {
  const { lat, lng, radius = '500' } = req.query;
  if (!lat || !lng) return res.status(400).json({ error: 'lat and lng required' });

  const result = await pool.query(`
    SELECT id, name, type, district, parish, latitude, longitude,
      ST_Distance(geom, ST_SetSRID(ST_MakePoint($1, $2), 4326)) * 111320 as distance_meters
    FROM administrative_nodes
    WHERE geom IS NOT NULL
      AND ST_DWithin(geom, ST_SetSRID(ST_MakePoint($1, $2), 4326), $3 / 111320.0)
    ORDER BY distance_meters
    LIMIT 50
  `, [lng, lat, parseFloat(radius as string)]);

  res.json({
    center: { lat: parseFloat(lat as string), lng: parseFloat(lng as string) },
    radius: parseFloat(radius as string),
    count: result.rows.length,
    places: result.rows,
  });
});