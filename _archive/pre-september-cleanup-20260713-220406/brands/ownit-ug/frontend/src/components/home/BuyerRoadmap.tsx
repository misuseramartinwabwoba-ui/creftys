import { Compass, ShieldCheck, Search, Handshake, FileCheck, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
const STEPS = [
  { icon: Compass, title: 'Discover', desc: 'Find properties that match your needs', link: '/search' },
  { icon: ShieldCheck, title: 'Verify', desc: 'Review trust scores and verification', link: '/how-verification-works' },
  { icon: Search, title: 'Inspect', desc: 'Schedule viewings or virtual tours', link: '/buyer-guide#inspect' },
  { icon: Handshake, title: 'Negotiate', desc: 'Get help with offers and price', link: '/buyer-guide#negotiate' },
  { icon: FileCheck, title: 'Transfer', desc: 'Legal and title transfer support', link: '/buyer-guide#transfer' },
  { icon: Home, title: 'Own', desc: 'Complete your purchase with confidence', link: '/buyer-guide#own' },
];
export function BuyerRoadmap() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">Your Buyer's Roadmap</h2>
        <p className="text-center text-slate-600 mb-12">A clear path from discovery to ownership.</p>
        <div className="flex flex-wrap justify-center gap-6">
          {STEPS.map((step, idx) => (
            <div key={idx} className="flex-1 min-w-[140px] text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm"><step.icon className="w-8 h-8 text-green-600" /></div>
              <h3 className="font-bold text-slate-800">{step.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{step.desc}</p>
              <Link to={step.link} className="text-green-600 text-xs font-medium mt-2 inline-block">Learn →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
