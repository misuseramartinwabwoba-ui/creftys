import { Shield, Star, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
export function UnderstandingTrustScores() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">Understanding Trust Scores</h2>
        <p className="text-center text-slate-600 mb-12">Every property receives a score based on verification completeness and data quality.</p>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-green-50 rounded-2xl p-6 text-center"><div className="text-4xl font-bold text-green-700">95–100</div><div className="font-semibold mt-2">Fully Verified</div><p className="text-sm text-slate-600">Complete documentation and physical inspection.</p></div>
          <div className="bg-blue-50 rounded-2xl p-6 text-center"><div className="text-4xl font-bold text-blue-700">80–94</div><div className="font-semibold mt-2">Strong Confidence</div><p className="text-sm text-slate-600">Most checks passed; minor information missing.</p></div>
          <div className="bg-amber-50 rounded-2xl p-6 text-center"><div className="text-4xl font-bold text-amber-700">60–79</div><div className="font-semibold mt-2">Additional Review</div><p className="text-sm text-slate-600">Verify title and ownership independently.</p></div>
          <div className="bg-red-50 rounded-2xl p-6 text-center"><div className="text-4xl font-bold text-red-700">&lt;60</div><div className="font-semibold mt-2">Proceed Carefully</div><p className="text-sm text-slate-600">Seek professional advice before transacting.</p></div>
        </div>
      </div>
    </section>
  );
}
