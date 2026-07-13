import { TrendingUp, BarChart3, Map, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';
export function PropertyIntelligencePreview() {
  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4"><div className="text-center mb-8"><h2 className="text-3xl font-bold text-slate-900">Property Intelligence</h2><p className="text-slate-600">Market trends, rental yields, and growth corridor insights.</p></div>
      <div className="grid md:grid-cols-3 gap-6"><div className="bg-white p-6 rounded-2xl"><TrendingUp className="w-8 h-8 text-blue-600 mb-2"/><h3 className="font-bold">Price Trends</h3><p className="text-sm">See how property values change over time.</p></div><div className="bg-white p-6 rounded-2xl"><BarChart3 className="w-8 h-8 text-blue-600 mb-2"/><h3 className="font-bold">Rental Yields</h3><p className="text-sm">Estimate returns before you invest.</p></div><div className="bg-white p-6 rounded-2xl"><Map className="w-8 h-8 text-blue-600 mb-2"/><h3 className="font-bold">Growth Corridors</h3><p className="text-sm">Areas with infrastructure and population growth.</p></div></div>
      <div className="text-center mt-8"><Link to="/insights" className="text-blue-600 font-medium">Explore all insights →</Link></div></div>
    </section>
  );
}
