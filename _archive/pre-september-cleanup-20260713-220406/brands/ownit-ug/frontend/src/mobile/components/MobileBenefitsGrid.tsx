import { Heart, Clock, Shield, Users } from 'lucide-react';
export function MobileBenefitsGrid() {
  return (
    <div className="mx-4 my-8">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Why Create an Account?</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-50 rounded-xl p-4 text-center"><Heart className="w-6 h-6 text-green-600 mx-auto mb-2" /><h4 className="font-semibold text-sm">Save Listings</h4><p className="text-xs text-slate-500">Keep favourites</p></div>
        <div className="bg-slate-50 rounded-xl p-4 text-center"><Clock className="w-6 h-6 text-green-600 mx-auto mb-2" /><h4 className="font-semibold text-sm">Track Properties</h4><p className="text-xs text-slate-500">Get updates</p></div>
        <div className="bg-slate-50 rounded-xl p-4 text-center"><Shield className="w-6 h-6 text-green-600 mx-auto mb-2" /><h4 className="font-semibold text-sm">Trusted Recommendations</h4><p className="text-xs text-slate-500">Better matches</p></div>
        <div className="bg-slate-50 rounded-xl p-4 text-center"><Users className="w-6 h-6 text-green-600 mx-auto mb-2" /><h4 className="font-semibold text-sm">Connect with Experts</h4><p className="text-xs text-slate-500">Verified pros</p></div>
      </div>
    </div>
  );
}
