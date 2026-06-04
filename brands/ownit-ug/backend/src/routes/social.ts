import { Router, Request, Response } from 'express';
import { Pool } from 'pg';

export function createSocialRouter(pool: Pool): Router {
  const router = Router();

  // ===== SHARING =====
  router.post('/share', async (req: Request, res: Response) => {
    const { phone, share_type, target_type, target_id } = req.body;
    await pool.query(
      `INSERT INTO shares (user_phone, share_type, target_type, target_id) VALUES ($1, $2, $3, $4)`,
      [phone, share_type, target_type, target_id]
    );
    // Update share count on business
    if (target_type === 'business') {
      await pool.query(`UPDATE businesses SET click_count = click_count + 1 WHERE id = $1`, [target_id]);
    }
    // Update user reputation
    await pool.query(
      `INSERT INTO user_reputation (user_phone, total_shares) VALUES ($1, 1)
       ON CONFLICT (user_phone) DO UPDATE SET total_shares = user_reputation.total_shares + 1`,
      [phone]
    );
    res.json({ status: 'shared' });
  });

  // Generate TikTok share link
  router.get('/tiktok-link/:type/:id', async (req: Request, res: Response) => {
    const { type, id } = req.params;
    let name = '', district = '', category = '';
    
    if (type === 'business') {
      const result = await pool.query(
        `SELECT b.name, COALESCE(an.district, b.address_line) as district, c.name as category
         FROM businesses b
         LEFT JOIN administrative_nodes an ON b.location_node_id = an.id
         LEFT JOIN business_categories c ON b.category_id = c.id
         WHERE b.id = $1`, [id]
      );
      if (result.rows.length > 0) {
        name = result.rows[0].name;
        district = result.rows[0].district;
        category = result.rows[0].category;
      }
    } else {
      const result = await pool.query(`SELECT name, district FROM administrative_nodes WHERE id = $1`, [id]);
      if (result.rows.length > 0) {
        name = result.rows[0].name;
        district = result.rows[0].district;
      }
    }

    const deepLink = `https://places.ownitug.com/${type}/${id}`;
    const shareText = encodeURIComponent(`📍 ${name}\n📍 ${district}, Uganda\n\nDiscover more on OwnIt Places 👇\n${deepLink}`);
    
    res.json({
      tiktok_share_url: `https://www.tiktok.com/share?text=${shareText}`,
      whatsapp_share_url: `https://wa.me/?text=${shareText}`,
      instagram_share_url: `https://www.instagram.com/share?text=${shareText}`,
      copy_text: `📍 ${name}\n📍 ${district}, Uganda\n\nDiscover more on OwnIt Places 👇\n${deepLink}`,
      deep_link: deepLink,
    });
  });

  // ===== CREATORS =====
  router.post('/creators/register', async (req: Request, res: Response) => {
    const { phone, tiktok_handle, instagram_handle, category } = req.body;
    await pool.query(
      `INSERT INTO creator_partnerships (creator_phone, tiktok_handle, instagram_handle, category)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (creator_phone) DO UPDATE SET tiktok_handle = $2, instagram_handle = $3`,
      [phone, tiktok_handle, instagram_handle, category]
    );
    res.status(201).json({ status: 'registered' });
  });

  router.post('/creators/tag', async (req: Request, res: Response) => {
    const { phone, business_id, platform, content_url, views } = req.body;
    const creator = await pool.query(`SELECT id FROM creator_partnerships WHERE creator_phone = $1`, [phone]);
    if (creator.rows.length === 0) return res.status(404).json({ error: 'Creator not registered' });

    await pool.query(
      `INSERT INTO creator_tags (creator_id, business_id, platform, content_url, views_generated)
       VALUES ($1, $2, $3, $4, $5)`,
      [creator.rows[0].id, business_id, platform, content_url, views || 0]
    );
    await pool.query(
      `UPDATE creator_partnerships SET businesses_tagged = businesses_tagged + 1, total_views_generated = total_views_generated + $1 WHERE id = $2`,
      [views || 0, creator.rows[0].id]
    );
    res.status(201).json({ status: 'tagged' });
  });

  router.get('/creators/leaderboard', async (_req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM creator_partnerships ORDER BY total_views_generated DESC LIMIT 20`
    );
    res.json(result.rows);
  });

  // ===== SUCCESS STORIES =====
  router.post('/stories', async (req: Request, res: Response) => {
    const { phone, business_id, story_title, story_text, before_photo, after_photo } = req.body;
    await pool.query(
      `INSERT INTO success_stories (business_id, user_phone, story_title, story_text, before_photo, after_photo)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [business_id, phone, story_title, story_text, before_photo, after_photo]
    );
    res.status(201).json({ status: 'story_shared' });
  });

  router.get('/stories', async (_req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT ss.*, b.name as business_name, b.photos as business_photos
       FROM success_stories ss
       JOIN businesses b ON ss.business_id = b.id
       WHERE ss.is_featured = true
       ORDER BY ss.likes DESC LIMIT 10`
    );
    res.json(result.rows);
  });

  router.post('/stories/:id/like', async (req: Request, res: Response) => {
    await pool.query(`UPDATE success_stories SET likes = likes + 1 WHERE id = $1`, [req.params.id]);
    res.json({ status: 'liked' });
  });

  // ===== BADGES =====
  router.get('/badges', async (_req: Request, res: Response) => {
    const result = await pool.query(`SELECT * FROM badges ORDER BY category, id`);
    res.json(result.rows);
  });

  router.get('/badges/:phone', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT b.*, ub.earned_at FROM user_badges ub JOIN badges b ON ub.badge_id = b.id WHERE ub.user_phone = $1`,
      [req.params.phone]
    );
    res.json(result.rows);
  });

  // ===== BUSINESS SUCCESS SCORE =====
  router.get('/success-score/:business_id', async (req: Request, res: Response) => {
    const result = await pool.query(
      `SELECT * FROM business_success_scores WHERE business_id = $1`,
      [req.params.business_id]
    );
    res.json(result.rows[0] || { overall_score: 0, success_tier: 'emerging' });
  });

  return router;
}