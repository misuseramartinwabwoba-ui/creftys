import { useState } from 'react';
import { MessageCircle, Phone, Mail, Headphones, Home, LandPlot, Building2, Globe, Shield, Clock, CheckCircle, TrendingUp } from 'lucide-react';

const EXPERT_CATEGORIES = [
  { name: 'Buying Property', icon: Home, description: 'Guidance from search to offer' },
  { name: 'Selling Property', icon: TrendingUp, description: 'Pricing, staging, marketing' },
  { name: 'Land & Titles', icon: LandPlot, description: 'Tenure, verification, surveys' },
  { name: 'Diaspora Support', icon: Globe, description: 'Remote buying, Power of Attorney' },
  { name: 'Investments', icon: Building2, description: 'ROI analysis, portfolio building' },
];

export function ExpertContactSection() {
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackTopic, setCallbackTopic] = useState('general');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ callbackName, callbackPhone, callbackTopic });
    setCallbackSubmitted(true);
    setTimeout(() => setCallbackSubmitted(false), 5000);
    setCallbackName(''); setCallbackPhone('');
  };

  return (
    <section className="py-12 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-xs font-medium text-blue-700 mb-4"><Headphones className="w-3.5 h-3.5" /><span>Talk To A Property Expert</span></div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Get Expert Guidance</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">Verified experts ready to help you with buying, selling, land, titles, and investments.</p>
        </div>
        <div className="grid md:grid-cols-5 gap-4 mb-10">
          {EXPERT_CATEGORIES.map(cat => { const Icon = cat.icon; return (<div key={cat.name} className="bg-white rounded-xl p-4 text-center border shadow-sm"><div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-2"><Icon className="w-6 h-6 text-blue-600" /></div><h3 className="font-semibold text-slate-800">{cat.name}</h3><p className="text-xs text-slate-500">{cat.description}</p></div>); })}
        </div>
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-bold text-center mb-4">Request a Callback</h3>
            {callbackSubmitted ? (<div className="text-center py-6"><div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3"><CheckCircle className="w-6 h-6 text-green-600" /></div><p className="text-green-600 font-semibold">Request Sent!</p><p className="text-slate-500 text-sm">We'll contact you within 24 hours.</p></div>) : (
              <form onSubmit={handleCallback} className="space-y-3">
                <input type="text" placeholder="Your Name" value={callbackName} onChange={e => setCallbackName(e.target.value)} required className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500" />
                <input type="tel" placeholder="Phone Number" value={callbackPhone} onChange={e => setCallbackPhone(e.target.value)} required className="w-full px-4 py-2.5 border rounded-xl" />
                <select value={callbackTopic} onChange={e => setCallbackTopic(e.target.value)} className="w-full px-4 py-2.5 border rounded-xl bg-white">
                  <option value="general">General Inquiry</option><option value="buying">Buying Property</option><option value="selling">Selling Property</option><option value="land">Land & Titles</option><option value="diaspora">Diaspora Support</option><option value="investment">Investments</option>
                </select>
                <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-xl font-semibold">Request Callback</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
