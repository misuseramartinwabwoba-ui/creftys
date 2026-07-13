import { useQuery } from '@tanstack/react-query';

const API = '/api';

const fetchSimilar = async (district: string, type: string, currentId: string) => {
  const res = await fetch(`${API}/properties?district=${district}&type=${type}&_limit=5`);
  const all = await res.json();
  return all.filter((p: any) => p.id !== currentId).slice(0, 4);
};

export const useSimilarProperties = (district: string | undefined, type: string | undefined, currentId: string | undefined) => {
  return useQuery({
    queryKey: ['similar', district, type],
    queryFn: () => fetchSimilar(district!, type!, currentId!),
    enabled: !!(district && type && currentId),
  });
};
