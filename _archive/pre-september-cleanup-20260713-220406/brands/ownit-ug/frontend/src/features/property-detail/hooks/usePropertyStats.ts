import { useQuery } from '@tanstack/react-query';

// This must call your real backend endpoint
const fetchPropertyStats = async (id: string) => {
  const res = await fetch(`/api/properties/${id}/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
};

export const usePropertyStats = (id: string | undefined) => {
  return useQuery({
    queryKey: ['stats', id],
    queryFn: () => fetchPropertyStats(id!),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
    // No mock fallback – if request fails, component will handle null
  });
};
