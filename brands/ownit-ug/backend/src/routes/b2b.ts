import { Router, Request, Response } from 'express';
import { Pool } from 'pg';
import crypto from 'crypto';

export function createB2BRouter(pool: Pool): Router {
  const router = Router();

  // ===== VERIFICATION =====
  router.post('/verify', async (req: Request, res: Response) => {
    const { business_id, tin_number, registration_number, license_number } = req.body;
    await pool.query(
      `INSERT INTO business_verifications (business_id, verification_level, tin_number, registration_number, license_number)
       VALUES ($1, 'basic', $2, $3, $4)
       ON CONFLICT (business_id) DO UPDATE SET
         verification_level = 'basic', tin_number = $2, registration_number = $3, license_number = $4, verified_at = NOW()`,
      [business_id, tin_number, registration_number, license_number]
    );
    await pool.query(`UPDATE businesses SET verified = true WHERE id = $1`, [business_id]);
    res.json({ status: 'verified', trust_score: 50 });
  });

  // ===== B2B LISTINGS =====
  router.get('/listings', async (req: Request, res: Response) => {
    const { category, district, q, page = '1' } = req.query;
    const limit = 20;
    const offset = (parseInt(page as string) - 1) * limit;
    
    let query = `SELECT bl.*, b.name as business_name, b.phone, b.whatsapp, b.verified,
      bc2.name as b2b_category_name, b.average_rating
      FROM b2b_listings bl
      JOIN businesses b ON bl.business_id = b.id
      JOIN b2b_categories bc2 ON bl.b2b_category_id = bc2.id
      WHERE bl.status = 'active' AND b.status = 'active'`;
    const params: any[] = [];
    let count = 0;

    if (category) {
      count++;
      query += ` AND bc2.name ILIKE $${count}`;
      params.push(`%${category}%`);
    }
    if (district) {
      count++;
      query += ` AND $${count} = ANY(bl.coverage_districts)`;
      params.push(district);
    }
    if (q) {
      count++;
      query += ` AND (b.name ILIKE $${count} OR bl.service_description ILIKE $${count})`;
      params.push(`%${q}%`);
    }
    
    query += ` ORDER BY bl.is_featured DESC, b.average_rating DESC LIMIT $${++count} OFFSET $${++count}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);
    res.json({ page: parseInt(page as string), count: result.rows.length, listings: result.rows });
  });

  // ===== LEADS / INQUIRIES =====
  router.post('/leads', async (req: Request, res: Response) => {
    const { from_business_id, to_business_id, inquiry_type, message, quantity, budget_range, deadline, contact_name, contact_phone, contact_email } = req.body;
    const result = await pool.query(
      `INSERT INTO b2b_leads (from_business_id, to_business_id, inquiry_type, message, quantity, budget_range, deadline, contact_name, contact_phone, contact_email)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id`,
      [from_business_id, to_business_id, inquiry_type, message, quantity, budget_range, deadline, contact_name, contact_phone, contact_email]
    );
    // Notify the receiving business (via WhatsApp/SMS in production)
    res.status(201).json({ lead_id: result.rows[0].id, status: 'sent' });
  });

  router.get('/leads/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT bl.*, b.name as from_business_name, b.phone as from_phone
       FROM b2b_leads bl
       LEFT JOIN businesses b ON bl.from_business_id = b.id
       WHERE bl.to_business_id = $1
       ORDER BY bl.created_at DESC LIMIT 50`,
      [req.params.business_id]
    );
    res.json(result.rows);
  });

  // ===== API SUBSCRIPTIONS =====
  router.post('/api/subscribe', async (req: Request, res: Response) => {
    const { business_id, plan_id } = req.body;
    const apiKey = 'ownit_' + crypto.randomBytes(24).toString('hex');
    const result = await pool.query(
      `INSERT INTO api_subscribers (business_id, plan_id, api_key, expires_at)
       VALUES ($1, $2, $3, NOW() + INTERVAL '1 month') RETURNING api_key`,
      [business_id, plan_id, apiKey]
    );
    res.status(201).json({ api_key: result.rows[0].api_key, plan_id });
  });

  router.get('/api/usage/:api_key', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT s.*, p.name as plan_name, p.requests_per_month
       FROM api_subscribers s
       JOIN api_plans p ON s.plan_id = p.id
       WHERE s.api_key = $1 AND s.status = 'active'`,
      [req.params.api_key]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Invalid API key' });
    const sub = result.rows[0];
    res.json({
      plan: sub.plan_name,
      limit: sub.requests_per_month,
      used: sub.requests_used,
      remaining: sub.requests_per_month - sub.requests_used,
      expires: sub.expires_at,
    });
  });

  // ===== ANALYTICS =====
  router.get('/analytics/:district', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM location_analytics WHERE district ILIKE $1 ORDER BY business_count DESC`,
      [req.params.district]
    );
    res.json(result.rows);
  });

  router.get('/analytics/hotspots', async (_req: Request, res: Response) => {
    const result = await pool.query(`
      SELECT district, SUM(business_count) as total_businesses, 
        ROUND(AVG(avg_rating), 1) as avg_area_rating,
        MAX(competitor_density) as top_density
      FROM location_analytics
      GROUP BY district
      ORDER BY total_businesses DESC
    `);
    res.json(result.rows);
  });

  // ===== DATA EXPORTS =====
  router.post('/export', async (req: Request, res: Response) => {
    const { business_id, export_type, filters } = req.body;
    const result = await pool.query(
      `INSERT INTO data_exports (ordered_by_business_id, export_type, filters, status)
       VALUES ($1, $2, $3, 'pending') RETURNING id`,
      [business_id, export_type, JSON.stringify(filters || {})]
    );
    res.status(201).json({ export_id: result.rows[0].id, status: 'queued' });
  });

  // ===== EMBEDDED MAPS =====
  router.post('/embed', async (req: Request, res: Response) => {
    const { business_id, widget_type, config } = req.body;
    const embedId = crypto.randomBytes(8).toString('hex');
    const embedCode = `<div id="ownit-map-${embedId}"></div><script src="https://places.ownitug.com/embed.js" data-id="${embedId}"></script>`;
    await pool.query(
      `INSERT INTO embedded_maps (business_id, widget_type, config, embed_code) VALUES ($1, $2, $3, $4)`,
      [business_id, widget_type, JSON.stringify(config || {}), embedCode]
    );
    res.status(201).json({ embed_code: embedCode });
  });

  // ===== SAVED LEADS / CRM =====
  router.post('/crm/save', async (req: Request, res: Response) => {
    const { business_id, lead_type, lead_id, notes, tags } = req.body;
    await pool.query(
      `INSERT INTO saved_leads (business_id, lead_type, lead_id, notes, tags) VALUES ($1, $2, $3, $4, $5)`,
      [business_id, lead_type, lead_id, notes, tags || []]
    );
    res.status(201).json({ status: 'saved' });
  });

  router.get('/crm/leads/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM saved_leads WHERE business_id = $1 ORDER BY created_at DESC`,
      [req.params.business_id]
    );
    res.json(result.rows);
  });

  // ===== WHOLESALE B2B SEARCH =====
  router.get('/wholesale', async (req: Request, res: Response) => {
    const { product, district } = req.query;
    let query = `SELECT bl.*, b.name, b.phone, b.whatsapp, b.verified, bc2.name as b2b_category
      FROM b2b_listings bl
      JOIN businesses b ON bl.business_id = b.id
      JOIN b2b_categories bc2 ON bl.b2b_category_id = bc2.id
      WHERE bl.status = 'active'`;
    const params: any[] = [];
    let count = 0;

    if (product) {
      count++;
      query += ` AND bl.service_description ILIKE $${count}`;
      params.push(`%${product}%`);
    }
    if (district) {
      count++;
      query += ` AND $${count} = ANY(bl.coverage_districts)`;
      params.push(district);
    }
    query += ` ORDER BY b.verified DESC, bl.is_featured DESC LIMIT 30`;

    const result = await pool.query(query, params);
    res.json({ count: result.rows.length, wholesalers: result.rows });
  });

  return router;
}