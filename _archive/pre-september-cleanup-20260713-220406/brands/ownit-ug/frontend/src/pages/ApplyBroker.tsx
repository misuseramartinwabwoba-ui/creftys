import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ShieldCheck, MessageCircle, User, Phone, Mail, Building2, CheckCircle } from 'lucide-react';

export default function ApplyBroker() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    experience: '',
    agencyId: '',
    agreeToTerms: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value;
    setForm({ ...form, [target.name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    setSubmitting(true);
    // TODO: send to backend /api/apply/broker
    console.log('Broker application:', form);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto p-6 text-center">
        <div className="bg-green-50 border border-green-200 rounded-xl p-8">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-green-800 mb-2">Application Submitted!</h1>
          <p className="text-gray-600 mb-4">Thank you for your interest. Our team will review your application and contact you within 48 hours via WhatsApp.</p>
          <button onClick={() => navigate('/')} className="bg-secondary-600 text-white px-6 py-2 rounded-lg">Return Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <Breadcrumbs />
      <div className="bg-white rounded-xl shadow-sm border p-6 md:p-8">
        <div className="text-center mb-6">
          <div className="mx-auto w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-3">
            <ShieldCheck className="w-8 h-8 text-secondary-600" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900">Become a Broker / Agent</h1>
          <p className="text-neutral-600 mt-1">Join Uganda's most trusted property network. Start earning commissions and grow your real estate career.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-6">
          <div className="space-y-2">
            <h2 className="font-semibold text-neutral-800">Why join OwnIt UG?</h2>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-600 mt-0.5" />Access to thousands of property listings</li>
              <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-600 mt-0.5" />Dedicated broker dashboard & lead management</li>
              <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-600 mt-0.5" />Training & WhatsApp community support</li>
              <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-600 mt-0.5" />Competitive commission structure</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h2 className="font-semibold text-neutral-800">What you'll need</h2>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-start gap-2"><CheckCircle size={16} className="text-secondary-500" />Valid Uganda phone number</li>
              <li className="flex items-start gap-2"><CheckCircle size={16} className="text-secondary-500" />Knowledge of local property market</li>
              <li className="flex items-start gap-2"><CheckCircle size={16} className="text-secondary-500" />Commitment to professional standards</li>
            </ul>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name *</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input type="text" name="name" required value={form.name} onChange={handleChange} className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500" placeholder="John Mukasa" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">WhatsApp Number *</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input type="tel" name="phone" required value={form.phone} onChange={handleChange} className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500" placeholder="+256 700 000 000" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Email (optional)</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Years of Experience *</label>
            <select name="experience" required value={form.experience} onChange={handleChange} className="w-full border border-neutral-300 rounded-lg px-3 py-2">
              <option value="">Select</option>
              <option>Less than 1 year</option>
              <option>1–3 years</option>
              <option>3–5 years</option>
              <option>5+ years</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Join an Agency (optional)</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <select name="agencyId" value={form.agencyId} onChange={handleChange} className="w-full pl-9 pr-3 py-2 border border-neutral-300 rounded-lg appearance-none">
                <option value="">Work independently / Start my own</option>
                <option value="1">Knight Frank (accepts new agents)</option>
                <option value="2">RE/MAX Uganda (accepts new agents)</option>
                <option value="3">Crane Management (experienced only)</option>
              </select>
            </div>
            <p className="text-xs text-neutral-500 mt-1">Selecting an agency will send them a request to join their team.</p>
          </div>
          <div className="flex items-start gap-2">
            <input type="checkbox" name="agreeToTerms" checked={form.agreeToTerms} onChange={handleChange} className="mt-1" />
            <label className="text-sm text-neutral-700">I agree to the <a href="/terms" className="text-secondary-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-secondary-600 hover:underline">Privacy Policy</a>.</label>
          </div>
          <button type="submit" disabled={submitting} className="w-full py-2.5 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2">
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
        <p className="text-center text-xs text-neutral-500 mt-4">After submitting, you'll receive a WhatsApp confirmation within 24 hours.</p>
      </div>
    </div>
  );
}
