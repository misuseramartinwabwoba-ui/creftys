interface Property {
  id: string;
  priceUgx: number;
  type: string;
  bedrooms?: number;
  distance?: number;
  createdAt: Date;
  views: number;
  sponsorBoost?: number;
  agentTrustScore?: number;
  tags?: string[];
}

interface SearchParams {
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  propertyType?: string;
  lat?: number;
  lng?: number;
  radius?: number;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'newest';
  limit?: number;
  offset?: number;
  userId?: string;
}

interface ScoredProperty extends Property {
  score: number;
}

export class SearchCore {
  static async rank(properties: Property[], params: SearchParams, userHistory?: any): Promise<ScoredProperty[]> {
    const now = new Date();
    const scored = properties.map(p => {
      // Freshness: days since creation (max 30 days)
      const ageDays = (now.getTime() - new Date(p.createdAt).getTime()) / (1000 * 3600 * 24);
      const freshness = Math.max(0, 1 - ageDays / 30);
      
      // Sponsor boost: 0 to 1
      const sponsor = p.sponsorBoost ?? 0;
      
      // Trust boost: agent trust score (0-1)
      const trust = p.agentTrustScore ?? 0.5;
      
      // Engagement: views (normalized, max 1000 views)
      const engagement = Math.min(p.views / 1000, 1);
      
      // Distance boost: if lat/lng provided
      let distanceBoost = 1;
      if (params.lat && params.lng && p.distance !== undefined) {
        distanceBoost = Math.max(0, 1 - p.distance / 20); // 20km radius
      }
      
      // Relevance: match user's budget preferences (if any)
      let relevance = 1;
      if (userHistory?.avgBudget && p.priceUgx) {
        const ratio = p.priceUgx / userHistory.avgBudget;
        relevance = ratio <= 1.2 ? 1 : Math.max(0, 1 - (ratio - 1.2) / 2);
      }
      
      // Final score formula
      const score = 
        relevance * 0.3 +
        sponsor * 0.25 +
        trust * 0.2 +
        freshness * 0.15 +
        engagement * 0.05 +
        distanceBoost * 0.05;
      
      return { ...p, score };
    });
    
    // Sort by score or price
    if (params.sortBy === 'price_asc') scored.sort((a,b) => a.priceUgx - b.priceUgx);
    else if (params.sortBy === 'price_desc') scored.sort((a,b) => b.priceUgx - a.priceUgx);
    else if (params.sortBy === 'newest') scored.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    else scored.sort((a,b) => b.score - a.score); // relevance default
    
    const limit = params.limit ?? 20;
    const offset = params.offset ?? 0;
    return scored.slice(offset, offset + limit);
  }
}
