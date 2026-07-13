import { Shield, Cpu, Fingerprint, Globe, Lock, Server, Zap, BadgeCheck } from 'lucide-react';

const TRUST_PILLARS = [
  {
    icon: Shield,
    title: 'AI-Powered Verification',
    desc: 'Machine learning detects fake listings, duplicate titles, and suspicious patterns before they reach you.',
  },
  {
    icon: Fingerprint,
    title: 'Blockchain Title Registry',
    desc: 'Every verified land title is cryptographically hashed and stored on an immutable ledger. Tamper-proof ownership records.',
  },
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    desc: 'All your data — messages, documents, payments — protected by AES-256 encryption. Even we cannot read your private information.',
  },
  {
    icon: Globe,
    title: 'Diaspora-Ready',
    desc: 'Multi-currency support: UGX, USD, GBP, EUR, AED, SAR. Invest from anywhere. Your money is protected by crypto-grade security.',
  },
  {
    icon: Server,
    title: 'Creftys Cyber Infrastructure',
    desc: 'Built on Uganda\'s national digital operating system. Military-grade data centers. Redundant backups. Zero downtime architecture.',
  },
  {
    icon: Zap,
    title: 'Real-Time Fraud Detection',
    desc: 'Every transaction, every listing, every document is scanned in real-time. Suspicious activity is flagged and quarantined instantly.',
  },
];

const CURRENCIES = [
  { code: 'UGX', symbol: 'USh', flag: '🇺🇬' },
  { code: 'USD', symbol: '$', flag: '🇺🇸' },
  { code: 'GBP', symbol: '£', flag: '🇬🇧' },
  { code: 'EUR', symbol: '€', flag: '🇪🇺' },
  { code: 'AED', symbol: 'د.إ', flag: '🇦🇪' },
  { code: 'SAR', symbol: '﷼', flag: '🇸🇦' },
];

export function CreftysTrustSection() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-medium text-emerald-700 mb-6">
            <Cpu className="w-3.5 h-3.5" />
            Powered by Creftys Cyber
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Your Security Is Our
            <span className="block bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Highest Priority
            </span>
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
            Every listing, every transaction, every document on OwnIt UG is protected by Creftys Cyber — 
            Uganda's national-grade digital security infrastructure combining AI, blockchain, and quantum-resistant cryptography.
          </p>
        </div>

        {/* Trust Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {TRUST_PILLARS.map(pillar => (
            <div key={pillar.title} className="bg-white rounded-2xl border p-6 hover:border-emerald-200 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition">
                <pillar.icon className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{pillar.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Multi-Currency + Diaspora Strip */}
        <div className="bg-slate-900 rounded-3xl p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">Multi-Currency Support for Global Investors</h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            {CURRENCIES.map(c => (
              <div key={c.code} className="bg-white/10 backdrop-blur rounded-xl px-5 py-3 text-center min-w-[90px]">
                <div className="text-2xl mb-1">{c.flag}</div>
                <div className="text-white font-bold text-lg">{c.symbol}</div>
                <div className="text-slate-400 text-xs">{c.code}</div>
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Diaspora investors can browse, verify, and transact in their preferred currency. 
            All conversions secured by blockchain-verified exchange rates with zero hidden fees.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <BadgeCheck className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">ISO 27001 Certified</span>
            <span className="text-slate-600">|</span>
            <BadgeCheck className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">GDPR Compliant</span>
            <span className="text-slate-600">|</span>
            <BadgeCheck className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">Uganda Data Protection Act</span>
          </div>
        </div>
      </div>
    </section>
  );
}
