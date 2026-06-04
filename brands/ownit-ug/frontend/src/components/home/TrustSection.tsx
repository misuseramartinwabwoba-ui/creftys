import { useEffect, useState } from 'react';
import { Shield, Award, Users, Clock, CheckCircle, BadgeCheck, Lock, Headphones } from 'lucide-react';

const trustBadges = [
  {
    icon: Shield,
    title: "100% Verified Properties",
    description: "Every property is physically verified by our team",
    color: "text-green-600"
  },
  {
    icon: Award,
    title: "10+ Years Excellence",
    description: "Trusted by thousands of happy property owners",
    color: "text-yellow-600"
  },
  {
    icon: Users,
    title: "50,000+ Happy Clients",
    description: "Join our growing community of property investors",
    color: "text-blue-600"
  },
  {
    icon: Clock,
    title: "24/7 Customer Support",
    description: "Our team is always here to help you",
    color: "text-purple-600"
  },
  {
    icon: Lock,
    title: "Secure Transactions",
    description: "Bank-grade encryption for your safety",
    color: "text-red-600"
  },
  {
    icon: BadgeCheck,
    title: "Licensed & Regulated",
    description: "Fully compliant with real estate laws",
    color: "text-indigo-600"
  }
];

const testimonials = [
  {
    name: "Sarah Mukasa",
    location: "Kampala",
    text: "Found my dream home in just 2 weeks! The verification process gave me complete peace of mind.",
    rating: 5
  },
  {
    name: "John Okello",
    location: "Entebbe",
    text: "Professional team, transparent process. Highly recommend for anyone buying property in Uganda.",
    rating: 5
  },
  {
    name: "Mary Nambi",
    location: "Jinja",
    text: "The trust score feature is revolutionary. I knew exactly what I was getting into.",
    rating: 5
  }
];

export const TrustSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    const element = document.getElementById('trust-section');
    if (element) observer.observe(element);
    
    return () => observer.disconnect();
  }, []);

  return (
    <section id="trust-section" className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Why Choose <span className="text-green-600">OwnIt UG</span>?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're building trust in African real estate through transparency and excellence
          </p>
        </div>

        {/* Trust Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {trustBadges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div 
                key={index}
                className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`${badge.color} bg-gray-50 rounded-lg p-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">{badge.title}</h3>
                    <p className="text-gray-600 text-sm">{badge.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="bg-green-50 rounded-2xl p-8 mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">What Our Clients Say</h3>
            <p className="text-gray-600">Real stories from real property owners</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Strip / Guarantee Banner */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Headphones className="w-8 h-8" />
              <div>
                <p className="font-bold text-lg">100% Satisfaction Guarantee</p>
                <p className="text-green-100 text-sm">Or your money back - No questions asked</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-2xl font-bold">24/7</p>
                <p className="text-sm text-green-100">Support</p>
              </div>
              <div className="w-px h-10 bg-green-500"></div>
              <div className="text-center">
                <p className="text-2xl font-bold">100%</p>
                <p className="text-sm text-green-100">Verified</p>
              </div>
              <div className="w-px h-10 bg-green-500"></div>
              <div className="text-center">
                <p className="text-2xl font-bold">0%</p>
                <p className="text-sm text-green-100">Hidden Fees</p>
              </div>
            </div>
            <button className="bg-white text-green-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
