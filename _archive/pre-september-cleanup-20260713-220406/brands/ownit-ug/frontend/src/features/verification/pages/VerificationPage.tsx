import { useVerification } from '../hooks/useVerification';
import { ShieldCheck, FileText, MapPin, Camera, CheckCircle, ChevronRight } from 'lucide-react';

export default function VerificationPage() {
  const { items, submit } = useVerification();

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-20">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Trust & Verification</h1>
      <p className="text-slate-600 mb-8">
        Verified properties get 3x more leads. Submit your documents to get the verified badge.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between hover:border-[#1A56DB] transition cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#1A56DB] group-hover:bg-[#1A56DB]/10 transition">
                {idx === 0 ? <FileText className="w-5 h-5" /> : idx === 1 ? <MapPin className="w-5 h-5" /> : idx === 2 ? <Camera className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-sm">{item.title}</h3>
                <p className="text-xs text-slate-500">{item.status}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#1A56DB]" />
          </div>
        ))}
      </div>

      <button
        onClick={submit}
        className="mt-8 w-full bg-[#1A56DB] text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Submit for Verification
      </button>
    </div>
  );
}