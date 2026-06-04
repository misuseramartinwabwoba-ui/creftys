import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createBusinessRouter(pool: Pool): Router {
  const router = Router();

  // Search businesses
  router.get('/search', async (req: Request, res: Response) => {
    const { q, category, district, lat, lng, radius, advertised } = req.query;
    let query = `SELECT b.*, c.name as category_name, 
      COALESCE(an.name || ', ' || an.parish || ', ' || an.district, b.address_line) as location_display
      FROM businesses b
      LEFT JOIN business_categories c ON b.category_id = c.id
      LEFT JOIN administrative_nodes an ON b.location_node_id = an.id
      WHERE b.status = 'active'`;
    const params: any[] = [];
    let paramCount = 0;

    if (q) {
      paramCount++;
      query += ` AND (b.name ILIKE $${paramCount} OR b.description ILIKE $${paramCount})`;
      params.push(`%${q}%`);
    }
    if (category) {
      paramCount++;
      query += ` AND c.name ILIKE $${paramCount}`;
      params.push(`%${category}%`);
    }
    if (district) {
      paramCount++;
      query += ` AND (an.district ILIKE $${paramCount} OR b.address_line ILIKE $${paramCount})`;
      params.push(`%${district}%`);
    }
    if (lat && lng) {
      paramCount++; paramCount++;
      query += ` AND b.geom IS NOT NULL ORDER BY b.geom <-> ST_SetSRID(ST_MakePoint($${paramCount}, $${paramCount-1}), 4326)`;
      params.push(lat, lng);
    } else if (advertised === 'true') {
      query += ` AND b.is_advertised = true ORDER BY b.ad_level DESC, b.average_rating DESC`;
    } else {
      query += ` ORDER BY b.average_rating DESC, b.review_count DESC`;
    }
    query += ` LIMIT 50`;

    const result = await pool.query(query, params);
    res.json({ count: result.rows.length, businesses: result.rows });
  });

  // Nearby businesses
  router.get('/nearby', async (req: Request, res: Response) => {
    const { lat, lng, radius = '1000', category } = req.query;
    if (!lat || !lng) return res.status(400).json({ error: 'lat and lng required' });

    let query = `SELECT b.*, c.name as category_name,
      ST_Distance(b.geom, ST_SetSRID(ST_MakePoint($1, $2), 4326)) * 111320 as distance_meters
      FROM businesses b
      LEFT JOIN business_categories c ON b.category_id = c.id
      WHERE b.status = 'active' AND b.geom IS NOT NULL
        AND ST_DWithin(b.geom, ST_SetSRID(ST_MakePoint($1, $2), 4326), $3 / 111320.0)`;
    const params: any[] = [lng, lat, parseFloat(radius as string)];

    if (category) {
      query += ` AND c.name ILIKE $4`;
      params.push(`%${category}%`);
    }
    query += ` ORDER BY b.is_advertised DESC, distance_meters LIMIT 30`;

    const result = await pool.query(query, params);
    res.json({
      center: { lat: parseFloat(lat as string), lng: parseFloat(lng as string) },
      radius: parseFloat(radius as string),
      count: result.rows.length,
      businesses: result.rows,
    });
  });

  // Get single business
  router.get('/:id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT b.*, c.name as category_name,
        COALESCE(an.name || ', ' || an.parish || ', ' || an.district, b.address_line) as location_display
       FROM businesses b
       LEFT JOIN business_categories c ON b.category_id = c.id
       LEFT JOIN administrative_nodes an ON b.location_node_id = an.id
       WHERE b.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });

    // Increment view count
    await pool.query(`UPDATE businesses SET view_count = view_count + 1 WHERE id = $1`, [req.params.id]);

    // Get reviews
    const reviews = await pool.query(
      `SELECT * FROM reviews WHERE business_id = $1 ORDER BY created_at DESC LIMIT 20`,
      [req.params.id]
    );

    res.json({ business: result.rows[0], reviews: reviews.rows });
  });

  // Claim business
  router.post('/:id/claim', async (req: Request, res: Response) => {
    const { phone } = req.body;
    await pool.query(
      `UPDATE businesses SET claimed_by = $1, updated_at = NOW() WHERE id = $2 AND claimed_by IS NULL`,
      [phone, req.params.id]
    );
    res.json({ status: 'claimed' });
  });

  // Submit business
  router.post('/', async (req: Request, res: Response) => {
    const { name, category, description, phone, whatsapp, address_line, district, parish, latitude, longitude, photos } = req.body;
    
    // Find or create location node
    let locationNodeId = null;
    if (parish && district) {
      const nodeResult = await pool.query(
        `SELECT id FROM administrative_nodes WHERE district ILIKE $1 AND parish ILIKE $2 LIMIT 1`,
        [district, parish]
      );
      if (nodeResult.rows.length > 0) locationNodeId = nodeResult.rows[0].id;
    }

    const result = await pool.query(
      `INSERT INTO businesses (name, category_id, description, phone, whatsapp, address_line, location_node_id, latitude, longitude, geom, photos, status)
       VALUES ($1, (SELECT id FROM business_categories WHERE name ILIKE $2 LIMIT 1), $3, $4, $5, $6, $7, $8, $9,
         CASE WHEN $8 IS NOT NULL THEN ST_SetSRID(ST_MakePoint($9, $8), 4326) ELSE NULL END, $10, 'pending')
       RETURNING id`,
      [name, category || 'Other', description, phone, whatsapp || phone, address_line, locationNodeId, latitude, longitude, photos || []]
    );
    res.status(201).json({ id: result.rows[0].id, status: 'pending_review' });
  });

  // Submit review
  router.post('/:id/reviews', async (req: Request, res: Response) => {
    const { phone, rating, comment } = req.body;
    await pool.query(
      `INSERT INTO reviews (business_id, user_phone, rating, comment) VALUES ($1, $2, $3, $4)`,
      [req.params.id, phone, rating, comment]
    );
    // Update average
    await pool.query(
      `UPDATE businesses SET average_rating = (SELECT AVG(rating) FROM reviews WHERE business_id = $1), review_count = (SELECT COUNT(*) FROM reviews WHERE business_id = $1) WHERE id = $1`,
      [req.params.id]
    );
    res.status(201).json({ status: 'posted' });
  });

  // Advertise business
  router.post('/:id/advertise', async (req: Request, res: Response) => {
    const { level, start_date, end_date } = req.body;
    await pool.query(
      `UPDATE businesses SET is_advertised = true, ad_level = $1, ad_start_date = $2, ad_end_date = $3 WHERE id = $4`,
      [level, start_date, end_date, req.params.id]
    );
    res.json({ status: 'ad_activated' });
  });

  // Save/favorite place
  router.post('/favorite', async (req: Request, res: Response) => {
    const { phone, place_type, place_id } = req.body;
    await pool.query(
      `INSERT INTO saved_places (user_phone, place_type, place_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
      [phone, place_type, place_id]
    );
    res.json({ status: 'saved' });
  });

  return router;
}