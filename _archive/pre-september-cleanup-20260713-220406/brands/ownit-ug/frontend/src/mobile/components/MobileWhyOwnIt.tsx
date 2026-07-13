import { Shield, FileCheck, Users, Globe } from 'lucide-react';
export function MobileWhyOwnIt() {
  const features = [
    { icon: Shield, title: 'Verified Listings', desc: 'Every listing verified for authenticity' },
    { icon: FileCheck, title: 'Title Verification', desc: 'Check land titles before you commit' },
    { icon: Users, title: 'Verified Professionals', desc: 'Brokers, lawyers, surveyors you can trust' },
    { icon: Globe, title: 'Diaspora Services', desc: 'Remote buying and legal assistance' },
  ];
  return (
    <div className="px-4 my-10">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Why OwnIt UG?</h2>
      <div className="space-y-4">
        {features.map(f => (
          <div key={f.title} className="flex gap-3">
            <f.icon className="w-6 h-6 text-green-600 shrink-0" />
            <div><h3 className="font-semibold text-slate-800">{f.title}</h3><p className="text-sm text-slate-500">{f.desc}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
