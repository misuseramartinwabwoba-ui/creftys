import { BookOpen, Shield, FileCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
export function BuyersLearningCenter() {
  const topics = [
    { title: 'What Is Mailo Land?', icon: Shield, link: '/learn/mailo-land' },
    { title: 'How To Verify A Land Title', icon: FileCheck, link: '/learn/verify-title' },
    { title: 'Freehold vs Leasehold', icon: BookOpen, link: '/learn/freehold-leasehold' },
    { title: 'Buying Property From Abroad', icon: TrendingUp, link: '/learn/diaspora-buying' },
  ];
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4"><div className="text-center mb-8"><h2 className="text-3xl font-bold text-slate-900">Buyer's Learning Center</h2><p className="text-slate-600">Knowledge that protects your investment.</p></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{topics.map(t => { const Icon = t.icon; return (<Link key={t.title} to={t.link} className="bg-slate-50 p-4 rounded-xl text-center hover:shadow-md transition"><Icon className="w-8 h-8 text-blue-600 mx-auto mb-2"/><span className="text-sm font-medium text-slate-800">{t.title}</span></Link>); })}</div>
      <div className="text-center mt-8"><Link to="/learn" className="text-blue-600 font-medium">Browse all guides →</Link></div></div>
    </section>
  );
}
