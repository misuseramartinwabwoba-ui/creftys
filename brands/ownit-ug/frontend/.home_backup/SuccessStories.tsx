import { Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
export function SuccessStories() {
  const stories = [
    { name: 'Sarah Mukasa', title: 'First-time buyer in Kololo', story: 'With OwnIt\'s verification, I bought my dream apartment without fear of fraud.', outcome: 'Purchased 3BR apartment' },
    { name: 'James Okello', title: 'Diaspora buyer in UK', story: 'I bought land in Mukono remotely – the CPOL soil‑truth gave me confidence.', outcome: 'Acquired 2 acres' },
  ];
  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4"><div className="text-center mb-8"><h2 className="text-3xl font-bold text-slate-900">Real Success Stories</h2><p className="text-slate-600">How real buyers found confidence and closed deals with OwnIt UG.</p></div>
      <div className="grid md:grid-cols-2 gap-6">{stories.map((s,i)=> <div key={i} className="bg-white rounded-2xl p-6 shadow-sm"><Quote className="w-8 h-8 text-green-200 mb-3"/><p className="text-slate-700 mb-4">{s.story}</p><div><p className="font-bold">{s.name}</p><p className="text-sm text-slate-500">{s.title}</p><p className="text-green-600 text-sm mt-2 font-semibold">✓ {s.outcome}</p></div></div>)}</div>
      <div className="text-center mt-8"><Link to="/success-stories" className="text-blue-600 font-medium">Read more stories →</Link></div></div>
    </section>
  );
}
