import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle, FileText, Scale, UserX } from 'lucide-react';
export function WhyVerificationMatters() {
  const risks = ['Duplicate titles', 'Fake brokers', 'Inflated prices', 'Boundary disputes'];
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Property Fraud Happens.</h2>
            <ul className="space-y-2 mb-6">{risks.map(r => <li key={r} className="flex items-center gap-2 text-slate-700"><AlertTriangle className="w-4 h-4 text-red-500" />{r}</li>)}</ul>
            <p className="text-slate-600">OwnIt UG helps reduce these risks through verification, trust scores, and professional accountability.</p>
            <Link to="/how-verification-works" className="inline-block mt-4 text-green-600 font-medium">Learn how we verify →</Link>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6 text-center"><CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3"/><h3 className="text-xl font-bold">90% of buyers</h3><p className="text-slate-500">feel more confident when a property has a trust score above 80.</p></div>
        </div>
      </div>
    </section>
  );
}
