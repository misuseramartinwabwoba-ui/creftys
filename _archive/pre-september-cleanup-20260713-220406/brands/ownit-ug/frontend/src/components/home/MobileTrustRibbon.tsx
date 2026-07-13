import { Shield, Users, TrendingUp, CheckCircle } from 'lucide-react';
export function MobileTrustRibbon() {
  return (
    <div className="bg-white border-b border-slate-100 py-2 overflow-x-auto no-scrollbar">
      <div className="flex gap-4 px-4 text-xs font-medium text-slate-600 whitespace-nowrap">
        <span className="flex items-center gap-1"><Shield className="w-3 h-3 text-green-600"/> Verified Listings</span>
        <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-600"/> Trust Scores</span>
        <span className="flex items-center gap-1"><Users className="w-3 h-3 text-green-600"/> Verified Pros</span>
        <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-green-600"/> Buyer Protection</span>
      </div>
    </div>
  );
}
