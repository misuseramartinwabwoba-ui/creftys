// Define types inline to avoid import issues
interface Property { id: string; title: string; image: string; price: string; location: string; verified: boolean; }
interface Professional { id: string; name: string; role: string; avatar: string; verified: boolean; }
interface TrendingLocation { name: string; count: number; slug: string; }
interface PopularSearch { label: string; query: string; count?: number; }

const API_BASE = import.meta.env.VITE_API_BASE || '/api';
export const api = {
  getFeaturedProperties: (limit = 4): Promise<Property[]> =>
    fetch(`${API_BASE}/properties/featured?limit=${limit}`).then(res => res.json()),
  getTrendingLocations: (limit = 6): Promise<TrendingLocation[]> =>
    fetch(`${API_BASE}/locations/trending?limit=${limit}`).then(res => res.json()),
  getTopProfessionals: (limit = 4): Promise<Professional[]> =>
    fetch(`${API_BASE}/professionals/top?limit=${limit}`).then(res => res.json()),
  getPopularSearches: (limit = 6): Promise<PopularSearch[]> =>
    fetch(`${API_BASE}/searches/popular?limit=${limit}`).then(res => res.json()),
};
