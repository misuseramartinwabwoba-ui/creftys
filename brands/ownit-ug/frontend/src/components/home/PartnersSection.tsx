import { Building2, Landmark, Building, Crown, Globe, Shield as ShieldIcon } from 'lucide-react';

const partners = [
  {
    name: "Ministry of Lands, Housing & Urban Development",
    logo: "🏛️",
    description: "Official Government Partner",
    type: "government",
    icon: Landmark
  },
  {
    name: "Buganda Land Board",
    logo: "👑",
    description: "Traditional Land Authority",
    type: "government",
    icon: Crown
  },
  {
    name: "Uganda Bankers Association",
    logo: "🏦",
    description: "Financial Partner",
    type: "financial",
    icon: Building2
  },
  {
    name: "Real Estate Database (RED)",
    logo: "📊",
    description: "Data & Listings Partner",
    type: "data",
    icon: Building
  },
  {
    name: "Uganda Property Awards",
    logo: "🏆",
    description: "Industry Recognition",
    type: "recognition",
    icon: ShieldIcon
  },
  {
    name: "Diaspora Investment Summit",
    logo: "🌍",
    description: "Investment Partner",
    type: "investment",
    icon: Globe
  }
];

export const PartnersSection = () => {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Trusted By Industry Leaders
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Official partners and recognized by Uganda's premier real estate institutions
          </p>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {partner.logo}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-semibold text-green-600 uppercase tracking-wider">
                        {partner.type}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">
                      {partner.name}
                    </h3>
                    <p className="text-sm text-gray-500">{partner.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Metrics Strip */}
        <div className="bg-gradient-to-r from-green-700 to-green-800 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-1">12,400+</div>
              <div className="text-sm text-green-200">Verified Properties</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">450+</div>
              <div className="text-sm text-green-200">Trusted Agents</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">50,000+</div>
              <div className="text-sm text-green-200">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">100%</div>
              <div className="text-sm text-green-200">Title Verification</div>
            </div>
          </div>
        </div>

        {/* Certification Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm">
            <ShieldIcon className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-gray-700">
              Certified by Uganda Real Estate Professionals Association (UREPA)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
