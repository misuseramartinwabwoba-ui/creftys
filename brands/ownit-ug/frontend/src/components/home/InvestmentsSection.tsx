import { Link } from 'react-router-dom';
import { 
  TrendingUp, Briefcase, PieChart, Landmark, Building2, 
  Sprout, Plane, Wallet, ChevronRight, Sparkles, Shield, 
  Clock, BarChart3, Users, DollarSign
} from 'lucide-react';

const INVESTMENT_CATEGORIES = [
  {
    title: 'Land Banking',
    icon: TrendingUp,
    description: 'Buy undeveloped land in growth corridors',
    roi: '15-25% annual',
    minInvestment: '5M UGX',
    term: '3-7 years',
    color: 'from-emerald-600 to-teal-600',
    to: '/land-banking',
    features: ['Title guaranteed', 'High appreciation', 'Passive income'],
  },
  {
    title: 'Fractional Ownership',
    icon: Users,
    description: 'Co-own property with other investors',
    roi: '12-18% annual',
    minInvestment: '5M UGX',
    term: 'Flexible exit',
    color: 'from-indigo-600 to-purple-600',
    to: '/fractional',
    features: ['Blockchain secured', 'Dividend payments', 'Professional management'],
  },
  {
    title: 'Rental Income Properties',
    icon: Building2,
    description: 'Generate monthly cash flow',
    roi: '10-15% annual',
    minInvestment: '20M UGX',
    term: 'Long-term',
    color: 'from-blue-600 to-cyan-600',
    to: '/search?intent=FOR_RENT&investment=true',
    features: ['Monthly returns', 'Property management', 'Tenant ready'],
  },
  {
    title: 'Farmland Investment',
    icon: Sprout,
    description: 'Agricultural land with income potential',
    roi: '18-30% annual',
    minInvestment: '10M UGX',
    term: '5-10 years',
    color: 'from-green-600 to-emerald-600',
    to: '/search?type=FARM_LAND&investment=true',
    features: ['Crop revenue', 'Land appreciation', 'Tax benefits'],
  },
  {
    title: 'Diaspora Investment',
    icon: Plane,
    description: 'Remote investing with verified titles',
    roi: '15-20% annual',
    minInvestment: '10M UGX',
    term: 'Flexible',
    color: 'from-cyan-600 to-blue-600',
    to: '/search?diaspora=true',
    features: ['Virtual tours', 'Remote closing', 'Blockchain escrow'],
  },
  {
    title: 'Commercial REITs',
    icon: Briefcase,
    description: 'Pooled commercial property investment',
    roi: '12-16% annual',
    minInvestment: '1M UGX',
    term: 'Quarterly liquidity',
    color: 'from-slate-600 to-gray-600',
    to: '/reits',
    features: ['Diversified portfolio', 'Professional management', 'Regular dividends'],
  },
];

export function InvestmentsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Wealth Building</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Investment Opportunities
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Diversify your portfolio with Uganda's highest-yielding real estate investments
          </p>
        </div>

        {/* Investment Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white/5 backdrop-blur rounded-xl p-4 text-center border border-white/10">
            <div className="text-2xl font-bold text-emerald-400">15-30%</div>
            <div className="text-xs text-slate-400">Average Annual ROI</div>
          </div>
          <div className="bg-white/5 backdrop-blur rounded-xl p-4 text-center border border-white/10">
            <div className="text-2xl font-bold text-blue-400">5M UGX</div>
            <div className="text-xs text-slate-400">Minimum Investment</div>
          </div>
          <div className="bg-white/5 backdrop-blur rounded-xl p-4 text-center border border-white/10">
            <div className="text-2xl font-bold text-amber-400">3-10 Yrs</div>
            <div className="text-xs text-slate-400">Investment Horizon</div>
          </div>
          <div className="bg-white/5 backdrop-blur rounded-xl p-4 text-center border border-white/10">
            <div className="text-2xl font-bold text-purple-400">12+</div>
            <div className="text-xs text-slate-400">Active Projects</div>
          </div>
        </div>

        {/* Investment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INVESTMENT_CATEGORIES.map((category) => (
            <Link
              key={category.title}
              to={category.to}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{category.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{category.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Expected ROI</span>
                    <span className="font-semibold text-emerald-600">{category.roi}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Min Investment</span>
                    <span className="font-semibold">{category.minInvestment}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Recommended Term</span>
                    <span className="font-semibold">{category.term}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {category.features.map((feature, idx) => (
                    <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Explore <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/investment-advisory"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all"
          >
            <Briefcase className="w-4 h-4" />
            Talk to Investment Advisor
          </Link>
        </div>
      </div>
    </section>
  );
}

export default InvestmentsSection;
