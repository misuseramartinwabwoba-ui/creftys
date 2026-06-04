import { Link } from 'react-router-dom';
import { TrendingUp, MapPin, Calendar, Building2, Users, Shield, Award, Clock, ChevronRight, Sparkles } from 'lucide-react';

const LAND_BANKING_OPPORTUNITIES = [
  {
    name: 'Kitende-Kajjansi Corridor',
    location: 'Wakiso',
    size: '100 acres',
    pricePerAcre: '85M',
    minInvestment: '8.5M',
    projectedAppreciation: '+40% in 3 years',
    distanceToMainRoad: '1.5km',
    plannedInfrastructure: 'Entebbe Expressway extension',
    titleStatus: 'CLEAN',
    tenure: 'FREEHOLD',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop'
  },
  {
    name: 'Bulindo-Kira Growth Belt',
    location: 'Kira',
    size: '50 acres',
    pricePerAcre: '120M',
    minInvestment: '12M',
    projectedAppreciation: '+35% in 3 years',
    distanceToMainRoad: '2km',
    plannedInfrastructure: 'Northern Bypass extension',
    titleStatus: 'CLEAN',
    tenure: 'MAILO',
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=500&fit=crop'
  },
  {
    name: 'Seguku-Expressway Link',
    location: 'Seguku',
    size: '75 acres',
    pricePerAcre: '95M',
    minInvestment: '9.5M',
    projectedAppreciation: '+50% in 3 years',
    distanceToMainRoad: '1km',
    plannedInfrastructure: 'Kampala-Entebbe Expressway',
    titleStatus: 'CLEAN',
    tenure: 'LEASEHOLD',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=500&fit=crop'
  },
];

export function LandBankingSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-medium text-emerald-700 mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Wealth Through Land</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Land Banking Investment
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Buy undeveloped land in growth corridors. Hold for appreciation. Build generational wealth.
          </p>
        </div>

        {/* Why Land Banking in Uganda */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 border text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">15-25% Annual Appreciation</h3>
            <p className="text-sm text-slate-500">Land in growth corridors typically appreciates 15-25% annually</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border text-center">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Preferred Bank Collateral</h3>
            <p className="text-sm text-slate-500">Land is the #1 collateral for loans in Uganda (42% of applications)</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Fractional Ownership Available</h3>
            <p className="text-sm text-slate-500">Invest from as little as UGX 5M with co-investment opportunities</p>
          </div>
        </div>

        {/* Investment Opportunities */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900">Featured Land Banking Opportunities</h3>
            <Link to="/land-banking" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LAND_BANKING_OPPORTUNITIES.map((opportunity, idx) => (
              <Link
                key={idx}
                to={`/land-banking/${opportunity.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={opportunity.image} alt={opportunity.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-medium px-2 py-1 rounded-full">
                    {opportunity.tenure}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-slate-900 mb-1">{opportunity.name}</h4>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mb-2">
                    <MapPin className="w-3 h-3" />
                    <span>{opportunity.location}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Price per acre</span>
                    <span className="font-semibold">{opportunity.pricePerAcre} UGX</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Min investment</span>
                    <span className="font-semibold text-amber-600">{opportunity.minInvestment} UGX</span>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-2 mb-3 text-center">
                    <span className="text-xs font-semibold text-emerald-600">{opportunity.projectedAppreciation}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Long-term hold</span>
                    </div>
                    <span className="text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                      Invest →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-2">Start Your Land Banking Journey</h3>
          <p className="text-slate-300 mb-6">Whether you're a diaspora investor or local buyer, land banking builds wealth</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/land-banking/opportunities" className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-3 rounded-xl font-semibold transition-all">
              View Opportunities
            </Link>
            <Link to="/land-banking/calculator" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-all">
              Investment Calculator
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandBankingSection;
