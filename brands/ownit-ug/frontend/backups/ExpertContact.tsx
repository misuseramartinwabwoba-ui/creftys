import { MessageCircle, Phone, Mail, Headphones, Globe, Briefcase, Users, Clock, CheckCircle, Shield } from 'lucide-react';
import { useState } from 'react';

const SUPPORT_TYPES = [
  {
    icon: Globe,
    title: 'Diaspora Support',
    description: 'Buy property from anywhere in the world. We handle everything remotely.',
    whatsapp: '+256700123456',
    call: '+256312123456',
    email: 'diaspora@ownit.ug',
    availability: '24/7',
    features: ['Virtual tours', 'Remote contracts', 'Title verification'],
  },
  {
    icon: Briefcase,
    title: 'Investment Support',
    description: 'Portfolio guidance, market insights, and ROI analysis.',
    whatsapp: '+256700123457',
    call: '+256312123457',
    email: 'invest@ownit.ug',
    availability: 'Mon-Fri, 9am-6pm',
    features: ['Market reports', 'ROI calculator', 'Legal advisory'],
  },
  {
    icon: Users,
    title: 'Buyer & Seller Support',
    description: 'Transaction assistance, negotiations, and closing support.',
    whatsapp: '+256700123458',
    call: '+256312123458',
    email: 'support@ownit.ug',
    availability: 'Mon-Sat, 8am-8pm',
    features: ['Price negotiation', 'Documentation', 'Handover support'],
  },
];

export function ExpertContact() {
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackMessage, setCallbackMessage] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const handleCallbackRequest = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: send to API/email
    console.log('Callback request:', { callbackName, callbackPhone, callbackMessage });
    setCallbackSubmitted(true);
    setTimeout(() => setCallbackSubmitted(false), 3000);
    setCallbackName('');
    setCallbackPhone('');
    setCallbackMessage('');
  };

  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center text-white mb-12">
          <Headphones className="w-14 h-14 mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Talk to Our Experts</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Get personalized guidance for your property journey. Our team is here to help you every step of the way.
          </p>
        </div>

        {/* Support Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {SUPPORT_TYPES.map((support) => (
            <div
              key={support.title}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <support.icon className="w-12 h-12 mb-4 text-blue-200" />
              <h3 className="text-xl font-bold mb-2">{support.title}</h3>
              <p className="text-blue-100 text-sm mb-4">{support.description}</p>
              
              <div className="flex items-center gap-2 text-xs text-blue-200 mb-4">
                <Clock className="w-3 h-3" />
                <span>{support.availability}</span>
              </div>

              <div className="space-y-2 mb-4">
                {support.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-green-300" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mt-4 pt-4 border-t border-white/20">
                <a
                  href={`https://wa.me/${support.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
                <a
                  href={`tel:${support.call}`}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href={`mailto:${support.email}`}
                  className="flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all"
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Callback Request Form */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="text-center text-white mb-6">
            <h3 className="text-xl font-bold mb-2">Request a Callback</h3>
            <p className="text-blue-100 text-sm">Our team will call you within 24 hours</p>
          </div>

          {callbackSubmitted ? (
            <div className="text-center py-6">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <p className="text-white font-semibold">Callback Request Sent!</p>
              <p className="text-blue-100 text-sm">Our team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleCallbackRequest} className="max-w-md mx-auto space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                value={callbackName}
                onChange={(e) => setCallbackName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={callbackPhone}
                onChange={(e) => setCallbackPhone(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <textarea
                placeholder="Message (optional)"
                value={callbackMessage}
                onChange={(e) => setCallbackMessage(e.target.value)}
                rows={2}
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="w-full bg-white text-blue-600 py-2.5 rounded-lg font-semibold hover:bg-blue-50 transition-all"
              >
                Request Callback
              </button>
            </form>
          )}
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 pt-4">
          <div className="flex items-center gap-2 text-sm text-blue-100">
            <Shield className="w-4 h-4" />
            <span>100% Confidential</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-blue-100">
            <Clock className="w-4 h-4" />
            <span>24hr Response Time</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-blue-100">
            <CheckCircle className="w-4 h-4" />
            <span>Free Consultation</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExpertContact;
