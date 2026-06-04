import { CreditCard, Users, TrendingUp, ChevronRight } from 'lucide-react';

const features = [
  {
    icon: CreditCard,
    title: "Flexible Payment Plans",
    description: "Customized installment plans tailored to your budget. Pay over 6-24 months.",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Users,
    title: "Fractional Ownership",
    description: "Invest in premium properties starting from UGX 5M. Own a share of high-value real estate.",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: TrendingUp,
    title: "Transaction Tracker",
    description: "Real-time updates on your property transactions. Track offers and payment schedules.",
    color: "from-green-500 to-green-600"
  }
];

export const ExploreFeatures = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Explore New Ways to Invest</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Innovative solutions to help you buy, invest, and track properties</p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                <button className="text-green-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExploreFeatures;
