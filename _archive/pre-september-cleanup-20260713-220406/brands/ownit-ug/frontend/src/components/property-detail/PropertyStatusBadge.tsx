export const PropertyStatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, any> = {
    'FOR SALE': { label: 'FOR SALE', color: 'bg-primary-600' },
    'UNDER OFFER': { label: 'UNDER OFFER', color: 'bg-amber-600' },
    'SOLD': { label: 'SOLD', color: 'bg-neutral-600' },
    'NEW LISTING': { label: 'NEW LISTING', color: 'bg-green-600' },
    'PRICE REDUCED': { label: 'PRICE REDUCED', color: 'bg-red-600' },
    'FOR RENT': { label: 'FOR RENT', color: 'bg-blue-600' },
    'FOR LEASE': { label: 'FOR LEASE', color: 'bg-purple-600' },
  };
  const { label, color } = config[status] || { label: 'FOR SALE', color: 'bg-primary-600' };
  return <div className={`${color} text-white px-3 py-1 rounded-full text-xs font-bold shadow`}>{label}</div>;
};
