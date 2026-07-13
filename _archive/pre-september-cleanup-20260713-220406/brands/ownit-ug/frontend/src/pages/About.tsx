import { ShieldCheck, Users, Globe, Award, Heart, Building2, Phone, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-neutral-900 mb-4">About OwnIt UG</h1>
        <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
          Uganda's most trusted property marketplace – built for transparency, verified titles, and seamless transactions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Our Mission</h2>
          <p className="text-neutral-600 leading-relaxed">
            To democratize property ownership in Uganda by providing a secure, transparent, and efficient platform where buyers, sellers, and agents can transact with absolute confidence. We combine local expertise with modern technology to solve the biggest challenges in real estate: trust, verification, and accessibility.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Why OwnIt UG?</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3"><ShieldCheck className="w-5 h-5 text-secondary-600 mt-0.5" /><span className="text-neutral-600">All properties are CPOL‑verified for title authenticity</span></li>
            <li className="flex items-start gap-3"><Users className="w-5 h-5 text-secondary-600 mt-0.5" /><span className="text-neutral-600">Direct access to verified agents and professional brokers</span></li>
            <li className="flex items-start gap-3"><Globe className="w-5 h-5 text-secondary-600 mt-0.5" /><span className="text-neutral-600">Diaspora‑friendly – buy land remotely with full LC1 documentation</span></li>
            <li className="flex items-start gap-3"><Award className="w-5 h-5 text-secondary-600 mt-0.5" /><span className="text-neutral-600">Powered by Creftys Labs – a Ugandan technology company</span></li>
          </ul>
        </div>
      </div>

      <div className="bg-neutral-50 rounded-2xl p-8 mb-16">
        <h2 className="text-2xl font-semibold text-neutral-900 text-center mb-8">Our Leadership</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-neutral-200 rounded-full mx-auto mb-4 flex items-center justify-center"><Building2 className="w-12 h-12 text-neutral-500" /></div>
            <h3 className="font-semibold text-neutral-900">Misusera Wabwoba Martin</h3>
            <p className="text-sm text-neutral-500">Founder & Chief Architect</p>
            <p className="text-xs text-neutral-400 mt-2">15+ years in tech & real estate</p>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 bg-neutral-200 rounded-full mx-auto mb-4 flex items-center justify-center"><Heart className="w-12 h-12 text-neutral-500" /></div>
            <h3 className="font-semibold text-neutral-900">Creftys Labs Team</h3>
            <p className="text-sm text-neutral-500">Engineering & Product</p>
            <p className="text-xs text-neutral-400 mt-2">Building Uganda's property OS</p>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 bg-neutral-200 rounded-full mx-auto mb-4 flex items-center justify-center"><Users className="w-12 h-12 text-neutral-500" /></div>
            <h3 className="font-semibold text-neutral-900">Advisory Board</h3>
            <p className="text-sm text-neutral-500">Real Estate & Legal Experts</p>
            <p className="text-xs text-neutral-400 mt-2">Ensuring compliance & trust</p>
          </div>
        </div>
      </div>

      {/* Contact Us Section */}
      <div className="bg-secondary-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Get in Touch</h2>
        <p className="text-neutral-600 mb-6">Have questions? Our team is here to help.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="tel:+256705162000" className="inline-flex items-center gap-2 px-6 py-3 bg-secondary-600 text-white rounded-xl hover:bg-secondary-700 transition">
            <Phone size={18} /> Call Us
          </a>
          <a href="https://wa.me/256705162000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </div>
        <p className="text-sm text-neutral-500 mt-6">Email: hello@ownitug.com</p>
      </div>

      <div className="text-center mt-8">
        <p className="text-neutral-500">© 2026 OwnIt UG. Built in Uganda by Creftys Labs.</p>
      </div>
    </div>
  );
}
