import { useQuery } from "@tanstack/react-query";
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ListingCard } from "../components/listings/ListingCard";

interface CategoryPageProps { title: string; description: string; filters: Record<string,string>; }

const fetchFilteredProperties = async (filters: Record<string,string>) => {
  const params = new URLSearchParams(filters).toString();
  const res = await fetch("/api/properties?"+params);
  const data = await res.json();
  return Array.isArray(data) ? data : data.properties || [];
};

export default function CategoryPage({ title, description, filters }: CategoryPageProps) {
  const { data: properties = [], isLoading } = useQuery({ queryKey: ["category", filters], queryFn: () => fetchFilteredProperties(filters) });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-8"><h1 className="text-3xl font-bold">{title}</h1><p className="text-slate-500 mt-2">{description}</p></div>
      {isLoading ? <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-[#1A56DB] border-t-transparent rounded-full animate-spin" /></div> :
      properties.length===0 ? <p className="text-slate-500">No properties found.</p> :
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{properties.map((p) => <ListingCard key={p.id} property={p} />)}</div>}
    </div>
  );
}