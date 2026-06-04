import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createDiscoveryRouter(pool: Pool): Router {
  const router = Router();

  // ===== TRENDING =====
  router.get('/trending', async (req: Request, res: Response) => {
    const { district, category } = req.query;
    let query = `SELECT tb.*, b.name, b.photos, b.average_rating, b.review_count,
      c.name as category_name, b.address_line
      FROM trending_businesses tb
      JOIN businesses b ON tb.business_id = b.id
      LEFT JOIN business_categories c ON b.category_id = c.id
      WHERE b.status = 'active'`;
    const params: any[] = [];
    let count = 0;

    if (district) {
      count++;
      query += ` AND tb.district ILIKE $${count}`;
      params.push(`%${district}%`);
    }
    if (category) {
      count++;
      query += ` AND c.name ILIKE $${count}`;
      params.push(`%${category}%`);
    }
    query += ` ORDER BY tb.trend_score DESC LIMIT 20`;

    const result = await pool.query(query, params);
    res.json({ trending: result.rows });
  });

  // ===== NEW OPENINGS =====
  router.get('/new', async (req: Request, res: Response) => {
    const { district } = req.query;
    let query = `SELECT b.*, c.name as category_name
      FROM businesses b
      LEFT JOIN business_categories c ON b.category_id = c.id
      WHERE b.status = 'active' AND b.created_at > NOW() - INTERVAL '30 days'`;
    const params: any[] = [];
    
    if (district) {
      query += ` AND (SELECT an.district FROM administrative_nodes an WHERE an.id = b.location_node_id) ILIKE $1`;
      params.push(`%${district}%`);
    }
    query += ` ORDER BY b.created_at DESC LIMIT 20`;

    const result = await pool.query(query, params);
    res.json({ new_openings: result.rows });
  });

  // ===== EVENTS =====
  router.get('/events', async (req: Request, res: Response) => {
    const { district, type, this_weekend } = req.query;
    let query = `SELECT e.*, b.name as business_name, b.photos as business_photos,
      b.latitude, b.longitude
      FROM events e
      JOIN businesses b ON e.business_id = b.id
      WHERE e.status IN ('upcoming', 'active')`;
    const params: any[] = [];
    let count = 0;

    if (district) {
      count++;
      query += ` AND b.location_node_id IN (SELECT id FROM administrative_nodes WHERE district ILIKE $${count})`;
      params.push(`%${district}%`);
    }
    if (type) {
      count++;
      query += ` AND e.event_type = $${count}`;
      params.push(type);
    }
    if (this_weekend === 'true') {
      query += ` AND e.start_date BETWEEN NOW() AND NOW() + INTERVAL '3 days'`;
    }
    query += ` ORDER BY e.start_date LIMIT 30`;

    const result = await pool.query(query, params);
    res.json({ events: result.rows });
  });

  // ===== COLLECTIONS =====
  router.get('/collections', async (_req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT c.*, COUNT(ci.business_id) as item_count
       FROM collections c
       LEFT JOIN collection_items ci ON c.id = ci.collection_id
       WHERE c.is_active = true
       GROUP BY c.id
       ORDER BY c.created_at DESC`
    );
    res.json({ collections: result.rows });
  });

  router.get('/collections/:id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT b.*, c2.name as category_name, ci.sort_order
       FROM collection_items ci
       JOIN businesses b ON ci.business_id = b.id
       LEFT JOIN business_categories c2 ON b.category_id = c2.id
       WHERE ci.collection_id = $1
       ORDER BY ci.sort_order`,
      [req.params.id]
    );
    res.json(result.rows);
  });

  // ===== DEALS =====
  router.get('/deals', async (req: Request, res: Response) => {
    const { district, category } = req.query;
    let query = `SELECT d.*, b.name as business_name, b.photos as business_photos
      FROM deals d
      JOIN businesses b ON d.business_id = b.id
      WHERE d.status = 'active' AND d.valid_until > NOW()
        AND (d.redemption_limit IS NULL OR d.redeemed_count < d.redemption_limit)`;
    const params: any[] = [];
    let count = 0;

    if (district) {
      count++;
      query += ` AND b.location_node_id IN (SELECT id FROM administrative_nodes WHERE district ILIKE $${count})`;
      params.push(`%${district}%`);
    }
    query += ` ORDER BY d.created_at DESC LIMIT 20`;

    const result = await pool.query(query, params);
    res.json({ deals: result.rows });
  });

  router.post('/deals/:id/redeem', async (req: Request, res: Response) => {
    const { phone } = req.body;
    const code = 'OWNIT' + Math.random().toString(36).substring(2, 8).toUpperCase();
    await pool.query(
      `INSERT INTO deal_redemptions (deal_id, user_phone, redemption_code) VALUES ($1, $2, $3)`,
      [req.params.id, phone, code]
    );
    await pool.query(`UPDATE deals SET redeemed_count = redeemed_count + 1 WHERE id = $1`, [req.params.id]);
    res.json({ code, status: 'redeemed' });
  });

  // ===== CHECK-INS =====
  router.post('/checkin', async (req: Request, res: Response) => {
    const { phone, business_id, note, photo } = req.body;
    await pool.query(
      `INSERT INTO check_ins (user_phone, business_id, note, photo) VALUES ($1, $2, $3, $4)`,
      [phone, business_id, note, photo]
    );
    // Update reputation
    await pool.query(
      `INSERT INTO user_reputation (user_phone, total_check_ins) VALUES ($1, 1)
       ON CONFLICT (user_phone) DO UPDATE SET total_check_ins = user_reputation.total_check_ins + 1`,
      [phone]
    );
    res.status(201).json({ status: 'checked_in' });
  });

  // ===== ACTIVITY FEED =====
  router.get('/feed/:phone', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM activity_feed WHERE user_phone = $1 ORDER BY created_at DESC LIMIT 50`,
      [req.params.phone]
    );
    res.json(result.rows);
  });

  // ===== NOTIFICATIONS =====
  router.get('/notifications/:phone', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM notifications WHERE user_phone = $1 ORDER BY created_at DESC LIMIT 30`,
      [req.params.phone]
    );
    res.json(result.rows);
  });

  router.post('/notifications/read', async (req: Request, res: Response) => {
    const { phone, notification_id } = req.body;
    await pool.query(`UPDATE notifications SET is_read = true WHERE id = $1 AND user_phone = $2`, [notification_id, phone]);
    res.json({ status: 'read' });
  });

  // ===== USER REPUTATION =====
  router.get('/reputation/:phone', async (req: Request, res: Response) => {
    const result = await pool.query(`SELECT * FROM user_reputation WHERE user_phone = $1`, [req.params.phone]);
    res.json(result.rows[0] || { reputation_level: 'newcomer', badges: [] });
  });

  // ===== BUSINESS INSIGHTS (for owners) =====
  router.get('/insights/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM business_insights WHERE business_id = $1 ORDER BY insight_date DESC LIMIT 30`,
      [req.params.business_id]
    );
    res.json(result.rows);
  });

  return router;
}