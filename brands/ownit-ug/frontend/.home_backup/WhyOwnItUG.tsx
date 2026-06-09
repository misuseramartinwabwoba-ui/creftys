import { Compass, ShieldCheck, BookOpen, Handshake, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

const JOURNEY = [
  { icon: Compass, title: 'Discover', description: 'Find opportunities across Uganda.', link: '/search' },
  { icon: ShieldCheck, title: 'Verify', description: 'Review trust scores and verification details.', link: '/how-verification-works' },
  { icon: BookOpen, title: 'Understand', description: 'Learn tenure, pricing and location risks.', link: '/land-tenure-guide' },
  { icon: Handshake, title: 'Connect', description: 'Work with verified professionals.', link: '/professionals' },
  { icon: Home, title: 'Own', description: 'Complete transactions with confidence.', link: '/buyer-protection' },
];

export function WhyOwnItUG() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Your Journey to <span className="text-green-600">Confident Ownership</span></h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mt-2">OwnIt UG guides you through every step – from discovery to closing.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {JOURNEY.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-3"><Icon className="w-8 h-8 text-green-600" /></div>
                <h3 className="font-bold text-lg text-slate-900">{step.title}</h3>
                <p className="text-slate-500 text-sm mt-1">{step.description}</p>
                <Link to={step.link} className="text-green-600 text-sm font-medium mt-2 inline-block">Learn more →</Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
