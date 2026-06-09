import { Shield, Users, TrendingUp, FileCheck, BadgeCheck, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const OUTCOMES = [
  { icon: Shield, title: 'Reduce Property Fraud', description: 'Verified listings and title checks.', link: '/how-verification-works' },
  { icon: Users, title: 'Work With Verified Experts', description: 'Agents, brokers, valuers, lawyers.', link: '/professionals' },
  { icon: TrendingUp, title: 'Make Better Decisions', description: 'Market insights and price trends.', link: '/insights' },
  { icon: FileCheck, title: 'Understand What You Buy', description: 'Land tenure, risks, and location data.', link: '/land-tenure-guide' },
  { icon: BadgeCheck, title: 'Stay Protected', description: 'Buyer protection and transparent process.', link: '/buyer-protection' },
  { icon: Headphones, title: 'Get Help When Needed', description: 'Expert guidance at every step.', link: '/contact' },
];

export function WhyOwnItUG() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why Trust <span className="text-green-600">OwnIt UG?</span></h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mt-2">Every feature is designed to protect you and help you buy with confidence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {OUTCOMES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-slate-50 rounded-2xl p-6 hover:shadow-md transition">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm"><Icon className="w-6 h-6 text-green-600" /></div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 mb-4">{item.description}</p>
                <Link to={item.link} className="text-green-600 font-medium inline-flex items-center gap-1 hover:gap-2 transition">Learn more →</Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
