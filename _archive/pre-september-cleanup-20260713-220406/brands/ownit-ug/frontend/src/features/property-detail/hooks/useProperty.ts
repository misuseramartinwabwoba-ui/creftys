import { useQuery } from '@tanstack/react-query';

const API = '/api';

const fetchProperty = async (id: string) => {
  const res = await fetch(`${API}/properties/${id}`);
  if (!res.ok) throw new Error("Property not found");
  return res.json();
};

export const useProperty = (id: string | undefined) => {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id!),
    enabled: !!id,
  });
};
