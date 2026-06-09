import { Building, Home, Calculator, Briefcase, Users, Ruler, Shield } from 'lucide-react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const services = [
    {
      id: 'property-management',
      title: 'Property Management',
      icon: Building,
      description: 'Full‑service property management for residential and commercial properties. We handle tenants, maintenance, rent collection, and compliance.',
      features: ['Tenant screening & placement', '24/7 maintenance', 'Rent collection & financial reporting', 'Legal compliance (LC1, KCCA)']
    },
    {
      id: 'building-services',
      title: 'Building Services',
      icon: Home,
      description: 'Construction, renovation, and project management services for developers and homeowners.',
      features: ['Project planning & budgeting', 'Quality construction materials', 'Licensed contractors', 'Post‑construction support']
    },
    {
      id: 'valuation-surveying',
      title: 'Valuation & Surveying',
      icon: Ruler,
      description: 'Professional property valuation, land surveying, and title verification services.',
      features: ['Market valuation reports', 'Boundary surveying', 'Title verification (CPOL)', 'Investment feasibility studies']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">Our Professional Services</h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        We offer comprehensive real estate solutions tailored for Uganda’s market – from management to construction and valuation.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div key={service.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition border border-gray-100">
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <Shield size={14} className="text-green-600 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-medium">
                Enquire Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 bg-gray-50 rounded-2xl text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Need a custom solution?</h2>
        <p className="text-gray-600 mb-4">Contact our team to discuss your specific requirements.</p>
        <Link to="/contact" className="inline-block px-6 py-3 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
