import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { 
  TrendingUp, Briefcase, PieChart, Landmark, Building2, 
  Sprout, Plane, Wallet, ChevronRight, Sparkles, Shield, 
  Clock, BarChart3, Users, DollarSign, ArrowLeft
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
  },
  {
    title: 'Rental Properties',
    icon: Building2,
    description: 'Generate monthly cash flow',
    roi: '10-15% annual',
    minInvestment: '20M UGX',
    term: 'Long-term',
    color: 'from-blue-600 to-cyan-600',
    to: '/search?intent=FOR_RENT&investment=true',
  },
  {
    title: 'Farmland',
    icon: Sprout,
    description: 'Agricultural land with income',
    roi: '18-30% annual',
    minInvestment: '10M UGX',
    term: '5-10 years',
    color: 'from-green-600 to-emerald-600',
    to: '/search?type=FARM_LAND&investment=true',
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
  },
];

export default function InvestmentsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Investment Opportunities</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Diversify your portfolio with Uganda's highest-yielding real estate investments
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INVESTMENT_CATEGORIES.map((category) => (
          <Link
            key={category.title}
            to={category.to}
            className="group bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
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
                <span className="text-slate-500">Term</span>
                <span className="font-semibold">{category.term}</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <span className="text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Explore <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      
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
  );
}
