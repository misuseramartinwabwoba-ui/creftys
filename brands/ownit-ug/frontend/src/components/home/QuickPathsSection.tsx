import { Link } from 'react-router-dom';
import { Home, Key, TrendingUp, Users, Wallet, Plane, Sprout, Building2, Sparkles } from 'lucide-react';

const QUICK_PATHS = [
  { label: 'Buy', icon: Home, to: '/search?intent=FOR_SALE', color: 'bg-blue-50 text-blue-600' },
  { label: 'Rent', icon: Key, to: '/search?intent=FOR_RENT', color: 'bg-purple-50 text-purple-600' },
  { label: 'Invest', icon: TrendingUp, to: '/investments', color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Fractional', icon: Users, to: '/fractional', color: 'bg-indigo-50 text-indigo-600' },
  { label: 'Installments', icon: Wallet, to: '/installments', color: 'bg-amber-50 text-amber-600' },
  { label: 'Diaspora', icon: Plane, to: '/search?diaspora=true', color: 'bg-cyan-50 text-cyan-600' },
  { label: 'Farmlands', icon: Sprout, to: '/search?type=FARM_LAND', color: 'bg-green-50 text-green-600' },
  { label: 'Commercial', icon: Building2, to: '/search?type=COMMERCIAL', color: 'bg-slate-50 text-slate-600' },
];

export function QuickPathsSection() {
  return (
    <div className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header with badge - matching other sections */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-xs font-medium text-blue-700 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quick Start</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            What are you looking for?
          </h2>
          <p className="text-slate-500 text-sm mt-2 max-w-2xl mx-auto">
            Find properties, investment opportunities, and financing options
          </p>
        </div>

        {/* Quick links chips */}
        <div className="flex flex-wrap justify-center gap-2">
          {QUICK_PATHS.map(path => (
            <Link 
              key={path.label} 
              to={path.to}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${path.color} hover:shadow-sm hover:-translate-y-0.5`}
            >
              <path.icon className="w-3.5 h-3.5" />
              <span>{path.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuickPathsSection;
