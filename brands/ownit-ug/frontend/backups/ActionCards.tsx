import { Link } from 'react-router-dom';
import { Home, Key, DollarSign, ArrowRight, Shield, Clock, Users, Sparkles, TrendingUp } from 'lucide-react';

const ACTION_CARDS = [
  {
    title: 'Buy a Property',
    icon: Home,
    description: 'Find your dream home or investment property in Uganda',
    color: 'from-blue-600 to-blue-700',
    badge: '12,400+ Listings',
    link: '/search?intent=FOR_SALE',
    features: [
      { text: 'Free consultation', icon: Users },
      { text: 'Title verification', icon: Shield },
      { text: 'Mortgage assistance', icon: Clock },
    ],
  },
  {
    title: 'Rent a Property',
    icon: Key,
    description: 'Discover rental homes, apartments, and commercial spaces',
    color: 'from-emerald-600 to-emerald-700',
    badge: '3,200+ Rentals',
    link: '/search?intent=FOR_RENT',
    features: [
      { text: 'Flexible terms', icon: Clock },
      { text: 'Virtual tours', icon: TrendingUp },
      { text: 'Lease support', icon: Shield },
    ],
  },
  {
    title: 'Sell a Property',
    icon: DollarSign,
    description: 'List your property with trusted agents and reach thousands of buyers',
    color: 'from-purple-600 to-purple-700',
    badge: '2,800+ Sold',
    link: '/agent/create',
    features: [
      { text: 'Free valuation', icon: TrendingUp },
      { text: 'Professional photos', icon: Users },
      { text: 'Fast closing', icon: Clock },
    ],
  },
];

export function ActionCards() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50/50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header - matches HeroSection badge style */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-xs font-medium text-blue-700 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>Start Your Journey</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Find Your Path in Real Estate
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Whether you're buying your first home, renting an apartment, or selling a property,
            we're here to guide you every step of the way.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACTION_CARDS.map((card) => (
            <Link
              key={card.title}
              to={card.link}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Card Content */}
              <div className="p-6">
                {/* Icon with gradient background */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} bg-opacity-10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-2">{card.title}</h3>
                
                {/* Description */}
                <p className="text-slate-500 text-sm mb-4">{card.description}</p>

                {/* Badge - matches HeroSection badge style */}
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600 mb-4">
                  <TrendingUp className="w-3 h-3" />
                  {card.badge}
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {card.features.map((feature) => (
                    <div key={feature.text} className="flex items-center gap-2 text-sm text-slate-600">
                      <feature.icon className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button - matches HeroSection button style */}
                <div className={`inline-flex items-center justify-between w-full px-5 py-3 bg-gradient-to-r ${card.color} text-white rounded-xl font-semibold text-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lg`}>
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Trust Badges - matches HeroSection filter styling */}
        <div className="flex flex-wrap justify-center gap-6 mt-12 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>List in 5 minutes</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>100% verified listings</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Users className="w-4 h-4 text-emerald-500" />
            <span>450+ trusted agents</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ActionCards;
