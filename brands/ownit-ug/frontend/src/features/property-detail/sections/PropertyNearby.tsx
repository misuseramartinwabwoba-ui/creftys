import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ListingCard } from '../../../components/listings/ListingCard';
import { Loader2 } from 'lucide-react';

const API = '/api';

const NearbyProperties = ({ district, currentId }: { district: string; currentId: string }) => {
  const { data, isLoading } = useQuery({
    queryKey: ['recommendations', currentId],
    queryFn: async () => {
      const res = await fetch(`${API}/properties?district=${district}&_limit=5`);
      const all = await res.json();
      return all.filter((p: any) => p.id !== currentId).slice(0, 4);
    },
    enabled: !!currentId,
  });
  if (isLoading) return <div className="flex justify-center py-8"><Loader2 className="animate-spin" /></div>;
  if (!data?.length) return null;
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">You may also like</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((prop: any) => <ListingCard key={prop.id} property={{ ...prop, priceUgx: prop.priceUgx ?? prop.price ?? 0, images: prop.images ?? [] }} />)}
      </div>
    </div>
  );
};

const NearbyRealEstateLinks = ({ district, town }: { district: string; town?: string }) => {
  const nearbyDistricts: Record<string, string[]> = {
    'Wakiso': ['Kampala', 'Mukono', 'Mpigi', 'Entebbe', 'Kira'],
    'Mukono': ['Wakiso', 'Kampala', 'Jinja', 'Buikwe', 'Kayunga'],
    'Kampala': ['Wakiso', 'Mukono', 'Entebbe', 'Kira', 'Nansana'],
  };
  const areas = nearbyDistricts[district] || ['Kampala', 'Wakiso', 'Mukono', 'Entebbe', 'Jinja'];
  return (
    <div className="mt-16 border-t pt-8">
      <h3 className="text-xl font-bold mb-6">Nearby Real Estate</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-sm">
        <div className="space-y-2"><p className="font-semibold text-primary-600">Homes for Sale</p><Link to={`/search?district=${district}`} className="block text-neutral-600 hover:underline">Houses in {district}</Link></div>
        <div className="space-y-2"><p className="font-semibold text-primary-600">Nearby Areas</p>{areas.map(area => <Link key={area} to={`/search?district=${area}`} className="block text-neutral-600 hover:underline">{area} homes</Link>)}</div>
        <div className="space-y-2"><p className="font-semibold text-primary-600">Property Types</p><Link to={`/search?district=${district}&type=Townhouse`} className="block text-neutral-600 hover:underline">Townhomes</Link><Link to={`/search?district=${district}&type=Land`} className="block text-neutral-600 hover:underline">Land</Link></div>
        <div className="space-y-2"><p className="font-semibold text-primary-600">Rentals & Guides</p><Link to={`/rent?district=${district}`} className="block text-neutral-600 hover:underline">Rentals</Link><Link to="/guides/newest-homes" className="block text-neutral-600 hover:underline">Newest homes</Link></div>
      </div>
    </div>
  );
};

export const PropertyNearby = ({ district, currentId, town }: any) => (
  <>
    <NearbyProperties district={district} currentId={currentId} />
    <NearbyRealEstateLinks district={district} town={town} />
  </>
);
