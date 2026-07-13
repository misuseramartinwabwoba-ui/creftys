import { CheckCircle, XCircle, MapPin, FileText } from 'lucide-react';
export function RealBuyerOutcomes() {
  const outcomes = [
    { title: 'Verified title before purchase', outcome: 'Avoided disputed land', icon: CheckCircle, color: 'text-green-600' },
    { title: 'Found a trusted broker', outcome: 'Closed deal in 2 weeks', icon: CheckCircle, color: 'text-green-600' },
    { title: 'Purchased remotely from UK', outcome: 'Peace of mind with CPOL', icon: CheckCircle, color: 'text-green-600' },
    { title: 'Compared prices across 5 listings', outcome: 'Saved UGX 15M', icon: CheckCircle, color: 'text-green-600' },
  ];
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">Real Buyer Outcomes</h2>
        <p className="text-center text-slate-600 mb-10">How OwnIt UG helped buyers avoid risks and close with confidence.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {outcomes.map((o,i) => <div key={i} className="bg-white rounded-xl p-5 shadow-sm"><div className="flex items-start gap-3"><o.icon className={`w-6 h-6 ${o.color} shrink-0 mt-0.5`} /><div><h3 className="font-bold text-slate-800">{o.title}</h3><p className="text-slate-500 text-sm">{o.outcome}</p></div></div></div>)}
        </div>
      </div>
    </section>
  );
}
