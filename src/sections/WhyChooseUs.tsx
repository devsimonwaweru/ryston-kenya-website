import { Shield, BadgeCheck, TrendingUp, Building2, Headphones, BarChart3 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  {
    icon: Shield,
    title: 'Trusted Real Estate Experts',
    description: 'Over 15 years of experience in the Kenyan property market, delivering exceptional results for our clients.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Property Listings',
    description: 'Every property is thoroughly vetted and verified to ensure accuracy and transparency.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Advisory',
    description: 'Expert guidance on property investments and ROI to help you make informed decisions.',
  },
  {
    icon: Building2,
    title: 'Property Management',
    description: 'End-to-end management services for landlords, from tenant screening to maintenance.',
  },
  {
    icon: Headphones,
    title: '24/7 Client Support',
    description: 'Round-the-clock assistance for all your real estate needs and inquiries.',
  },
  {
    icon: BarChart3,
    title: 'Market Insights',
    description: 'Data-driven advice on market trends to keep you ahead of the curve.',
  },
];

export default function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section 
      id="about"
      ref={ref}
      className="py-20 lg:py-28 bg-[#092c6a] relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating Accents */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#f8b202]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-[#f8b202]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div 
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#f8b202]" />
            <span className="text-[#f8b202] font-semibold uppercase tracking-wider text-sm">Why Us</span>
            <div className="h-px w-12 bg-[#f8b202]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose Ryston Kenya
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Your trusted partner in real estate excellence, committed to delivering exceptional service and results
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group p-8 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 hover:border-[#f8b202]/30 transition-all duration-500 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-[#f8b202]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#f8b202]/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-[#f8b202]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#f8b202] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Row */}
        <div 
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/10 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '500+', label: 'Properties Sold' },
            { value: '1000+', label: 'Happy Clients' },
            { value: '25+', label: 'Expert Agents' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#f8b202] mb-2">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
