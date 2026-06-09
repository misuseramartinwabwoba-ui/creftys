import { useEffect, useState } from 'react';
export function useRecentlyVerified() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/api/properties/recently-verified?limit=4')
      .then(res => res.ok ? res.json() : [])
      .then(data => setData(data))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);
  return { data, loading };
}
