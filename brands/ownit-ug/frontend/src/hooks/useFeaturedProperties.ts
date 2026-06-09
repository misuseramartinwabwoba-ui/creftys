import { useEffect, useState } from 'react';
import { api } from '../services/api';
export function useFeaturedProperties(limit = 4) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.getFeaturedProperties(limit).then(setData).catch(() => setData([])).finally(() => setLoading(false));
  }, [limit]);
  return { data, loading };
}
