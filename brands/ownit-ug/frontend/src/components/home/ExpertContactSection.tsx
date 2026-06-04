import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, Phone, Mail, Headphones, Globe, Briefcase, Users, 
  Clock, CheckCircle, Shield, Sparkles, ChevronDown, ChevronUp
} from 'lucide-react';

const SUPPORT_TYPES = [
  {
    icon: Globe,
    title: 'Diaspora Support',
    description: 'Buy property from anywhere in the world',
    longDescription: 'Virtual tours, remote contracts, title verification, and Power of Attorney support',
    whatsapp: '+256700123456',
    call: '+256312123456',
    email: 'diaspora@ownit.ug',
    availability: '24/7',
    features: ['Virtual tours', 'Remote contracts', 'Title verification', 'Power of Attorney'],
  },
  {
    icon: Briefcase,
    title: 'Investment Advisory',
    description: 'Portfolio guidance and market insights',
    longDescription: 'Market reports, ROI analysis, legal advisory, and tax guidance',
    whatsapp: '+256700123457',
    call: '+256312123457',
    email: 'invest@ownit.ug',
    availability: 'Mon-Fri, 9am-6pm',
    features: ['Market reports', 'ROI calculator', 'Legal advisory', 'Tax guidance'],
  },
  {
    icon: Users,
    title: 'Buyer & Seller Support',
    description: 'Transaction assistance and negotiations',
    longDescription: 'Price negotiation, documentation, handover support, and after-sale care',
    whatsapp: '+256700123458',
    call: '+256312123458',
    email: 'support@ownit.ug',
    availability: 'Mon-Sat, 8am-8pm',
    features: ['Price negotiation', 'Documentation', 'Handover support', 'After-sale care'],
  },
];

export function ExpertContactSection() {
  const [openTopic, setOpenTopic] = useState<string | null>(null);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackEmail, setCallbackEmail] = useState('');
  const [callbackTopic, setCallbackTopic] = useState('general');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const handleCallbackRequest = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Callback request:', { callbackName, callbackPhone, callbackEmail, callbackTopic });
    setCallbackSubmitted(true);
    setTimeout(() => setCallbackSubmitted(false), 5000);
    setCallbackName('');
    setCallbackPhone('');
    setCallbackEmail('');
    setCallbackTopic('general');
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-xs font-medium text-blue-700 mb-4">
            <Headphones className="w-3.5 h-3.5" />
            <span>Expert Support</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Need Help? Talk to Our Experts
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Get personalized guidance for your property journey
          </p>
        </div>

        {/* Support Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {SUPPORT_TYPES.map((support) => (
            <div
              key={support.title}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="p-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <support.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{support.title}</h3>
                <p className="text-slate-500 text-sm mb-3">{support.description}</p>
                
                <button
                  onClick={() => setOpenTopic(openTopic === support.title ? null : support.title)}
                  className="flex items-center gap-1 text-sm text-blue-600 font-medium mb-4"
                >
                  {openTopic === support.title ? (
                    <>Show less <ChevronUp className="w-4 h-4" /></>
                  ) : (
                    <>Learn more <ChevronDown className="w-4 h-4" /></>
                  )}
                </button>
                
                {openTopic === support.title && (
                  <div className="space-y-3 mb-4 pt-2 border-t border-slate-100 animate-in fade-in duration-200">
                    <p className="text-slate-600 text-sm">{support.longDescription}</p>
                    <div className="flex flex-wrap gap-2">
                      {support.features.map((feature) => (
                        <span key={feature} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      <span>{support.availability}</span>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2 mt-4 pt-4 border-t border-slate-100">
                  <a
                    href={`https://wa.me/${support.whatsapp}?text=Hi%20OwnIt%20UG%2C%20I%20need%20help%20with%20${encodeURIComponent(support.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                  <a
                    href={`tel:${support.call}`}
                    className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-800 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200"
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a
                    href={`mailto:${support.email}`}
                    className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200"
                  >
                    <Mail className="w-4 h-4" /> Email
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Callback Form */}
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold text-slate-900">Request a Callback</h3>
              <p className="text-slate-500 text-sm">Our team will call you within 24 hours</p>
            </div>

            {callbackSubmitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-green-600 font-semibold">Request Sent!</p>
                <p className="text-slate-500 text-sm">We'll contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleCallbackRequest} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={callbackName}
                  onChange={(e) => setCallbackName(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={callbackPhone}
                  onChange={(e) => setCallbackPhone(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
                <select
                  value={callbackTopic}
                  onChange={(e) => setCallbackTopic(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
                >
                  <option value="general">General Inquiry</option>
                  <option value="diaspora">Diaspora Investment</option>
                  <option value="buying">Buying Property</option>
                  <option value="selling">Selling Property</option>
                  <option value="renting">Renting Property</option>
                  <option value="tenure">Land Tenure Question</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2.5 rounded-xl font-semibold transition-all duration-200"
                >
                  Request Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExpertContactSection;
