import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const formatUGX = (amount: number) => `UGX ${amount.toLocaleString()}`;

export const PriceBenchmark = ({ price, district }: { price: number; district: string }) => {
  const [areaAverage, setAreaAverage] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(`/api/properties/average-price?district=${district}`)
      .then(res => res.json())
      .then(data => setAreaAverage(data.average))
      .catch(() => setAreaAverage(null))
      .finally(() => setLoading(false));
  }, [district]);
  if (loading) return <div className="bg-white rounded-xl border p-5 animate-pulse h-32" />;
  if (!areaAverage) return null;
  const diff = price - areaAverage;
  const percent = ((diff / areaAverage) * 100).toFixed(0);
  const isHigher = diff > 0;
  return (
    <div className="bg-white rounded-xl border p-5">
      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary-600" /> Price benchmark</h3>
      <div className="flex justify-between items-baseline">
        <div><p className="text-xs text-neutral-500">This property</p><p className="text-xl font-bold">{formatUGX(price)}</p></div>
        <div className="text-center"><p className="text-xs text-neutral-500">Area avg ({district})</p><p className="text-lg font-semibold">{formatUGX(areaAverage)}</p></div>
        <div className={`text-right ${isHigher ? 'text-red-600' : 'text-green-600'}`}>
          <p className="text-xs">Difference</p>
          <p className="text-lg font-bold">{isHigher ? '+' : ''}{percent}%</p>
          {isHigher ? <TrendingUp className="inline w-4 h-4" /> : <TrendingDown className="inline w-4 h-4" />}
        </div>
      </div>
    </div>
  );
};
