import { FileText, ShieldCheck, MapPin, BadgeCheck, CheckCircle, Clock, Users } from 'lucide-react';

const VERIFICATION_STEPS = [
  { icon: FileText, title: 'Listing Submitted', description: 'Agent/broker submits property details' },
  { icon: ShieldCheck, title: 'Documentation Review', description: 'Title, owner ID, valuation checked' },
  { icon: MapPin, title: 'Physical Verification', description: 'Our team visits and geo‑tags property' },
  { icon: BadgeCheck, title: 'Trust Score Generated', description: 'Based on data quality and verification' },
  { icon: CheckCircle, title: 'Published', description: 'Visible with trust badge and verification status' },
];

export function TrustSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">How <span className="text-green-600">Verification Works</span></h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mt-2">Every listing goes through a rigorous process before you see it.</p>
        </div>
        <div className="flex flex-wrap justify-center items-start gap-4 md:gap-8">
          {VERIFICATION_STEPS.map((step, idx) => (
            <div key={idx} className="flex-1 min-w-[150px] text-center relative">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3"><step.icon className="w-8 h-8 text-green-600" /></div>
              <div className="text-sm font-semibold text-slate-800">{step.title}</div>
              <div className="text-xs text-slate-500 mt-1">{step.description}</div>
              {idx < VERIFICATION_STEPS.length-1 && <div className="hidden md:block absolute top-8 left-[70%] w-[calc(100%-4rem)] h-0.5 bg-green-200"></div>}
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap justify-center gap-6 text-sm text-slate-600">
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-600"/> 100% verification attempt</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-amber-600"/> 24‑72 hour turnaround</span>
            <span className="flex items-center gap-1"><Users className="w-4 h-4 text-blue-600"/> Team of local verifiers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
