import { readFileSync, writeFileSync } from 'fs';

const c = readFileSync('src/index.ts', 'utf8');

let updated = c;

// OTP store
updated = updated.replace('(kernel as any).eventStore = eventStore;',
  '(kernel as any).otpStore = {};\n  (kernel as any).eventStore = eventStore;');

// Auth endpoints before "// ── Property routes"
updated = updated.replace('// ── Property routes ──',
`// ── Auth routes ──
  app.post('/api/auth/request-otp', (req, res) => {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'phone required' });
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    console.log(\`OTP for \${phone}: \${otp}\`);
    (kernel as any).otpStore[phone] = otp;
    res.json({ ok: true });
  });
  app.post('/api/auth/verify-otp', (req, res) => {
    const { phone, otp } = req.body;
    const store = (kernel as any).otpStore || {};
    if (store[phone] && store[phone] === otp) { delete store[phone]; res.json({ name: 'Agent ' + phone.slice(-4) }); }
    else res.status(401).json({ error: 'Invalid OTP' });
  });

  // ── Property routes ──`);

// Add agent and intent to query destructuring
updated = updated.replace('const { type, tenure, district, minPrice, maxPrice, minBeds } = req.query;',
  'const { type, tenure, district, minPrice, maxPrice, minBeds, agent, intent } = req.query;');

// Add agent and intent filters after minBeds
updated = updated.replace('if (minBeds) filtered = filtered.filter((p: any) => p.bedrooms >= Number(minBeds));',
  'if (minBeds) filtered = filtered.filter((p: any) => p.bedrooms >= Number(minBeds));\n    if (agent) filtered = filtered.filter((p: any) => p.agentPhone === agent);\n    if (intent) filtered = filtered.filter((p: any) => p.listingIntent === intent);');

// Add GET /api/properties/counts before /api/properties/:id
updated = updated.replace("app.get('/api/properties/:id',",
`app.get('/api/properties/counts', (req, res) => {
    const all = projection.getAll();
    const counts = {};
    for (const p of all) { const d = p.district || 'Unknown'; counts[d] = (counts[d] || 0) + 1; }
    res.json(counts);
  });
  app.get('/api/properties/:id',`);

// Add GET /api/leads before GET /api/leads/:id
updated = updated.replace("app.get('/api/leads/:id/status',",
`app.get('/api/leads', (req, res) => {
    const agentPhone = req.query.agent;
    const allEvents = eventStore.getAllEvents();
    const leadCreated = allEvents.filter((e) => e.type === 'LeadCreated');
    const results = leadCreated.map((e) => ({ leadId: e.payload.leadId, propertyId: e.payload.propertyId, buyerName: e.payload.buyerName }));
    results.forEach((lead) => {
      const claimed = allEvents.find((e) => e.type === 'LeadClaimed' && e.payload.leadId === lead.leadId);
      if (claimed) { lead.agentPhone = claimed.payload.agentPhone; lead.agentName = claimed.payload.agentName; }
    });
    res.json(agentPhone ? results.filter(lead => lead.agentPhone === agentPhone) : results);
  });
  app.get('/api/leads/:id/status',`);

writeFileSync('src/index.ts', updated);
console.log('Backend index.ts updated');
