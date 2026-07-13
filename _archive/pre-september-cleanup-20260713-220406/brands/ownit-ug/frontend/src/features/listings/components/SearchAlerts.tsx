import { useState, useEffect } from 'react';
import { Bell, BellOff } from 'lucide-react';

interface SearchAlertsProps {
  query: string;
  district: string;
  propType: string;
  intent: string;
  maxPrice: string;
}

export function SearchAlerts({ query, district, propType, intent, maxPrice }: SearchAlertsProps) {
  const [alertSet, setAlertSet] = useState(false);
  const key = `alert-${[query, district, propType, intent, maxPrice].filter(Boolean).join('-')}`;

  useEffect(() => {
    setAlertSet(localStorage.getItem(key) === 'true');
  }, [key]);

  const toggleAlert = () => {
    const next = !alertSet;
    setAlertSet(next);
    if (next) {
      localStorage.setItem(key, 'true');
      localStorage.setItem(`alert-data-${key}`, JSON.stringify({ query, district, propType, intent, maxPrice }));
    } else {
      localStorage.removeItem(key);
      localStorage.removeItem(`alert-data-${key}`);
    }
  };

  return (
    <button onClick={toggleAlert}
      className={`flex items-center gap-1 text-xs px-3 py-1 rounded-full border transition ${alertSet ? 'bg-[#1A56DB] text-white border-[#1A56DB]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}>
      {alertSet ? <BellOff className="w-3 h-3" /> : <Bell className="w-3 h-3" />}
      {alertSet ? 'Alert set' : 'Get alerts'}
    </button>
  );
}
