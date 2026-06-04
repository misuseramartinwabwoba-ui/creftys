import { Router } from 'express';
const router = Router();

// In-memory store for leads (replace with DB later)
const leads: any[] = [];
const bookings: any[] = [];

router.post('/leads', (req, res) => {
  const { propertyId, name, phone, message } = req.body;
  if (!propertyId || !name || !phone) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const lead = {
    id: `lead-${Date.now()}`,
    propertyId,
    name,
    phone,
    message,
    createdAt: new Date(),
  };
  leads.push(lead);
  console.log(`[LEAD] ${name} (${phone}) inquired about property ${propertyId}`);
  // TODO: Send WhatsApp notification to agent
  res.status(201).json({ success: true, lead });
});

router.post('/book-viewing', (req, res) => {
  const { propertyId, name, phone, preferredDate, message } = req.body;
  if (!propertyId || !name || !phone) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const booking = {
    id: `booking-${Date.now()}`,
    propertyId,
    name,
    phone,
    preferredDate,
    message,
    createdAt: new Date(),
  };
  bookings.push(booking);
  console.log(`[BOOKING] ${name} (${phone}) requested viewing for property ${propertyId} on ${preferredDate}`);
  // TODO: Send WhatsApp notification to agent and confirmation to user
  res.status(201).json({ success: true, booking });
});

export default router;
