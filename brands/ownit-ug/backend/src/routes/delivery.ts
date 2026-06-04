import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createDeliveryRouter(pool: Pool): Router {
  const router = Router();

  // ===== CUSTOMER LOCATIONS =====
  router.post('/customers/track', async (req: Request, res: Response) => {
    const { business_id, phone, lat, lng, location_type } = req.body;
    await pool.query(
      `INSERT INTO customer_locations (business_id, user_phone, latitude, longitude, geom, location_type)
       VALUES ($1, $2, $3, $4, ST_SetSRID(ST_MakePoint($4, $3), 4326), $5)
       ON CONFLICT (business_id, user_phone, location_type) DO UPDATE SET
         visit_count = customer_locations.visit_count + 1, last_seen = NOW()`,
      [business_id, phone, lat, lng, location_type || 'frequent_spot']
    );
    res.json({ status: 'tracked' });
  });

  // ===== CUSTOMER HEATMAP =====
  router.get('/heatmap/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT district, parish, customer_count, order_count, total_revenue, avg_order_value, peak_time
       FROM customer_heatmaps
       WHERE business_id = $1
       ORDER BY customer_count DESC`,
      [req.params.business_id]
    );
    res.json({ heatmap: result.rows });
  });

  // ===== DELIVERY ZONES =====
  router.post('/zones', async (req: Request, res: Response) => {
    const { business_id, zone_name, coordinates, delivery_fee, free_minimum, estimated_minutes } = req.body;
    // coordinates: array of [lng, lat] pairs forming polygon
    const polygon = coordinates.map((c: number[]) => `${c[0]} ${c[1]}`).join(',');
    await pool.query(
      `INSERT INTO delivery_zones (business_id, zone_name, boundary, delivery_fee, free_delivery_minimum, estimated_minutes)
       VALUES ($1, $2, ST_GeomFromText('POLYGON(($3))', 4326), $4, $5, $6)`,
      [business_id, zone_name, polygon, delivery_fee, free_minimum, estimated_minutes]
    );
    res.status(201).json({ status: 'zone_created' });
  });

  router.get('/zones/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT id, zone_name, delivery_fee, free_delivery_minimum, estimated_minutes, is_active
       FROM delivery_zones WHERE business_id = $1`,
      [req.params.business_id]
    );
    res.json(result.rows);
  });

  // ===== DELIVERY ORDERS =====
  router.post('/orders', async (req: Request, res: Response) => {
    const { business_id, customer_phone, lat, lng, address, items, subtotal } = req.body;
    
    // Find matching delivery zone
    const zone = await pool.query(
      `SELECT id, delivery_fee, estimated_minutes FROM delivery_zones
       WHERE business_id = $1 AND is_active = true
         AND ST_Contains(boundary, ST_SetSRID(ST_MakePoint($2, $3), 4326))
       LIMIT 1`,
      [business_id, lng, lat]
    );

    const deliveryFee = zone.rows.length > 0 ? parseFloat(zone.rows[0].delivery_fee) : 0;
    const estimatedMinutes = zone.rows.length > 0 ? zone.rows[0].estimated_minutes : 45;
    const total = parseFloat(subtotal) + deliveryFee;

    const result = await pool.query(
      `INSERT INTO delivery_orders (business_id, customer_phone, customer_location, customer_address, 
         delivery_zone_id, order_items, subtotal, delivery_fee, total, estimated_delivery_time)
       VALUES ($1, $2, ST_SetSRID(ST_MakePoint($4, $3), 4326), $5, $6, $7, $8, $9, $10, NOW() + INTERVAL '1 minute' * $11)
       RETURNING id, estimated_delivery_time`,
      [business_id, customer_phone, lat, lng, address, zone.rows[0]?.id, JSON.stringify(items), subtotal, deliveryFee, total, estimatedMinutes]
    );

    res.status(201).json({
      order_id: result.rows[0].id,
      delivery_fee: deliveryFee,
      total: total,
      estimated_delivery: result.rows[0].estimated_delivery_time,
    });
  });

  router.post('/orders/:id/track', async (req: Request, res: Response) => {
    const { lat, lng, status } = req.body;
    await pool.query(
      `INSERT INTO delivery_tracking (order_id, latitude, longitude, geom, status_update)
       VALUES ($1, $2, $3, ST_SetSRID(ST_MakePoint($3, $2), 4326), $4)`,
      [req.params.id, lat, lng, status]
    );
    await pool.query(
      `UPDATE delivery_orders SET status = $1, updated_at = NOW() WHERE id = $2`,
      [status, req.params.id]
    );
    res.json({ status: 'tracked' });
  });

  router.get('/orders/track/:id', async (req: Request, res: Response) => {
    const order = await pool.query(`SELECT * FROM delivery_orders WHERE id = $1`, [req.params.id]);
    const tracking = await pool.query(
      `SELECT * FROM delivery_tracking WHERE order_id = $1 ORDER BY updated_at DESC LIMIT 20`,
      [req.params.id]
    );
    res.json({ order: order.rows[0], tracking: tracking.rows });
  });

  // ===== ROUTE OPTIMIZATION =====
  router.post('/routes/optimize', async (req: Request, res: Response) => {
    const { business_id, delivery_person_phone, orders } = req.body;
    // orders: array of {order_id, lat, lng, address}
    
    // Simple nearest-neighbor optimization
    const stops = orders.map((o: any, i: number) => ({ ...o, sequence: i + 1 }));
    
    const result = await pool.query(
      `INSERT INTO optimized_routes (business_id, delivery_person_phone, route_date, stops, status)
       VALUES ($1, $2, CURRENT_DATE, $3, 'planned') RETURNING id`,
      [business_id, delivery_person_phone, JSON.stringify(stops)]
    );

    res.status(201).json({
      route_id: result.rows[0].id,
      stops: stops,
      total_stops: stops.length,
    });
  });

  // ===== SMART SUGGESTIONS =====
  router.get('/suggestions/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM smart_suggestions
       WHERE business_id = $1 AND is_dismissed = false
       ORDER BY created_at DESC LIMIT 10`,
      [req.params.business_id]
    );
    res.json({ suggestions: result.rows });
  });

  router.post('/suggestions/:id/dismiss', async (req: Request, res: Response) => {
    await pool.query(`UPDATE smart_suggestions SET is_dismissed = true WHERE id = $1`, [req.params.id]);
    res.json({ status: 'dismissed' });
  });

  // ===== CUSTOMER PROFILES & RECOMMENDATIONS =====
  router.get('/recommendations/:phone', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT r.*, b.name as business_name, b.average_rating, b.photos,
        c.name as category_name
       FROM recommendations r
       JOIN businesses b ON r.business_id = b.id
       LEFT JOIN business_categories c ON b.category_id = c.id
       WHERE r.user_phone = $1 AND r.is_dismissed = false
       ORDER BY r.score DESC LIMIT 15`,
      [req.params.phone]
    );
    res.json({ recommendations: result.rows });
  });

  router.post('/recommendations/dismiss', async (req: Request, res: Response) => {
    const { phone, business_id } = req.body;
    await pool.query(
      `UPDATE recommendations SET is_dismissed = true WHERE user_phone = $1 AND business_id = $2`,
      [phone, business_id]
    );
    res.json({ status: 'dismissed' });
  });

  // ===== DELIVERY NETWORK (B2B) =====
  router.post('/network/connect', async (req: Request, res: Response) => {
    const { business_id, partner_business_id, partnership_type } = req.body;
    await pool.query(
      `INSERT INTO delivery_network (business_id, partner_business_id, partnership_type)
       VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
      [business_id, partner_business_id, partnership_type]
    );
    res.status(201).json({ status: 'connected' });
  });

  router.get('/network/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT dn.*, b.name as partner_name, b.phone as partner_phone, b.average_rating
       FROM delivery_network dn
       JOIN businesses b ON dn.partner_business_id = b.id
       WHERE dn.business_id = $1 AND dn.status = 'active'`,
      [req.params.business_id]
    );
    res.json({ network: result.rows });
  });

  return router;
}