import { Globe, Video, FileCheck, Users, MessageCircle, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
export function DiasporaServices() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Buying From Abroad?</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">OwnIt UG helps diasporans buy property safely and remotely.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center"><div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3"><Globe className="w-8 h-8 text-blue-600"/></div><h3 className="font-bold">Remote Verification</h3><p className="text-sm text-slate-500">We verify properties on your behalf.</p></div>
          <div className="text-center"><div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3"><Video className="w-8 h-8 text-blue-600"/></div><h3 className="font-bold">Video Inspections</h3><p className="text-sm text-slate-500">Live tours and recorded walkthroughs.</p></div>
          <div className="text-center"><div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3"><FileCheck className="w-8 h-8 text-blue-600"/></div><h3 className="font-bold">Documentation Support</h3><p className="text-sm text-slate-500">Title checks, power of attorney, contracts.</p></div>
        </div>
        <div className="text-center mt-8"><Link to="/diaspora" className="inline-flex items-center gap-1 bg-green-600 text-white px-6 py-2 rounded-full font-medium">Explore Diaspora Services →</Link></div>
      </div>
    </section>
  );
}
