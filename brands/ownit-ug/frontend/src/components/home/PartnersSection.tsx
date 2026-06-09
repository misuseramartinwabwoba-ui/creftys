import { Building2, Shield, Landmark, BarChart3, Trophy, Globe, Scale, Wallet } from 'lucide-react';

const INSTITUTIONS = [
  { name: 'Land Registry', icon: Landmark, description: 'Title verification' },
  { name: 'Banks', icon: Building2, description: 'Financing partners' },
  { name: 'Surveyors', icon: Scale, description: 'Boundary experts' },
  { name: 'Lawyers', icon: Shield, description: 'Legal assurance' },
  { name: 'Valuers', icon: Wallet, description: 'Market valuation' },
];

export function PartnersSection() {
  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8">Built Around Trusted Institutions</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {INSTITUTIONS.map((inst, idx) => (
            <div key={idx} className="flex-shrink-0 text-center">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm"><inst.icon className="w-8 h-8 text-gray-600" /></div>
              <p className="text-xs font-medium mt-2 text-gray-700">{inst.name}</p>
              <p className="text-[10px] text-gray-500">{inst.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
