import { useEffect, useState } from 'react';
import { api } from '../services/api';
export function useTrendingLocations(limit = 6) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.getTrendingLocations(limit).then(setData).catch(() => setData([])).finally(() => setLoading(false));
  }, [limit]);
  return { data, loading };
}
