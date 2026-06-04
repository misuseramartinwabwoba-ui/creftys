import { Router } from 'express';
import { SearchCore } from '../engines/search-core';
import { InMemoryPropertyRepository } from '@creftys/property-core';

const router = Router();
const propertyRepo = new InMemoryPropertyRepository();

// Helper to get all properties (extend later with proper query)
async function getAllProperties() {
  const store = (propertyRepo as any).store;
  if (!store) return [];
  return Array.from(store.values());
}

router.get('/', async (req, res) => {
  try {
    const { district, minPrice, maxPrice, minBeds, propertyType, lat, lng, radius, sortBy, limit, offset } = req.query;
    let properties = await getAllProperties();
    
    // Basic filters (matching existing fields)
    if (district) {
      properties = properties.filter(p => p.parcels?.[0]?.district?.toLowerCase().includes((district as string).toLowerCase()));
    }
    if (minPrice) properties = properties.filter(p => p.priceUgx >= Number(minPrice));
    if (maxPrice) properties = properties.filter(p => p.priceUgx <= Number(maxPrice));
    if (minBeds) properties = properties.filter(p => (p as any).bedrooms >= Number(minBeds));
    if (propertyType && propertyType !== 'ALL') properties = properties.filter(p => p.type === propertyType);
    
    // Add distance if lat/lng provided
    function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
      const R = 6371;
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) *
                Math.sin(dLon/2) * Math.sin(dLon/2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      return R * c;
    }
    
    if (lat && lng) {
      properties = properties.map(p => {
        const geom = p.parcels?.[0]?.geometry?.[0];
        const distance = geom ? haversine(Number(lat), Number(lng), geom.lat, geom.lng) : undefined;
        return { ...p, distance };
      });
      if (radius) {
        properties = properties.filter(p => p.distance !== undefined && p.distance <= Number(radius));
      }
    }
    
    // Add mock sponsorBoost and trustScore for demo
    const enriched = properties.map(p => ({
      ...p,
      sponsorBoost: Math.random() > 0.8 ? 0.5 : 0, // 20% chance sponsored
      agentTrustScore: 0.7 + Math.random() * 0.3,
      views: Math.floor(Math.random() * 500),
    }));
    
    const ranked = await SearchCore.rank(enriched, {
      district: district as string,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      minBeds: minBeds ? Number(minBeds) : undefined,
      propertyType: propertyType as string,
      lat: lat ? Number(lat) : undefined,
      lng: lng ? Number(lng) : undefined,
      radius: radius ? Number(radius) : undefined,
      sortBy: sortBy as any,
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
    });
    
    res.json({ properties: ranked, hasMore: ranked.length === (limit ? Number(limit) : 20) });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

export default router;
