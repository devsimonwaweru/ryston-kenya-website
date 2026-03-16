import { useEffect } from 'react';
import { TrendingUp, ArrowRight, MapPin } from 'lucide-react';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';

const stats = [
  { value: 25, suffix: '%+', label: 'Average Annual ROI' },
  { value: 500, suffix: '+', label: 'Properties Sold' },
  { value: 2, suffix: 'B+', prefix: 'KSh ', label: 'Total Sales Volume' },
];

const investmentAreas = [
  {
    name: 'Westlands',
    type: 'Commercial & Residential',
    growth: 'High',
    description: 'Nairobi\'s business hub with strong rental demand',
  },
  {
    name: 'Karen',
    type: 'Luxury Residential',
    growth: 'Stable',
    description: 'Prestigious suburb with high property values',
  },
  {
    name: 'Ruaka',
    type: 'Residential',
    growth: 'Very High',
    description: 'Fast-growing area near Two Rivers Mall',
  },
  {
    name: 'Kilimani',
    type: 'Mixed-Use',
    growth: 'High',
    description: 'Popular with young professionals and expats',
  },
];

function StatCard({ value, suffix, prefix, label, isVisible }: { 
  value: number; 
  suffix: string; 
  prefix?: string;
  label: string; 
  isVisible: boolean;
}) {
  const { count, startAnimation } = useCountUp(value, 2000);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(startAnimation, 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, startAnimation]);

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-3xl sm:text-4xl font-bold text-[#092c6a] mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-gray-600 text-sm">{label}</div>
    </div>
  );
}

export default function Investment() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section 
      ref={ref}
      className="py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Side */}
          <div>
            {/* Section Header */}
            <div 
              className={`mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-[#f8b202]" />
                <span className="text-[#f8b202] font-semibold uppercase tracking-wider text-sm">Investment</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#092c6a] mb-4">
                Investment Opportunities
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Discover high-yield property investments in Kenya's most promising markets. 
                We identify emerging areas and growth corridors to help you make informed 
                investment decisions with confidence.
              </p>
            </div>

            {/* Stats Grid */}
            <div 
              className={`grid grid-cols-3 gap-4 mb-8 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {stats.map((stat) => (
                <StatCard
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  label={stat.label}
                  isVisible={isVisible}
                />
              ))}
            </div>

            {/* CTA */}
            <div 
              className={`transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group inline-flex items-center gap-2 btn-primary"
              >
                Explore Investments
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Image Side */}
          <div 
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/investment-aerial.jpg"
                alt="Real Estate Investment"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#092c6a]/80 via-transparent to-transparent" />
              
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#f8b202] rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[#092c6a]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#092c6a]">Growing Market</div>
                    <div className="text-sm text-gray-600">Kenya real estate continues to show strong growth</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#f8b202]/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#092c6a]/10 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Investment Areas */}
        <div 
          className={`mt-20 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-[#092c6a] mb-8 text-center">
            Top Investment Areas
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {investmentAreas.map((area) => (
              <div
                key={area.name}
                className="group bg-gray-50 rounded-xl p-6 hover:bg-[#092c6a] transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 bg-[#f8b202]/20 rounded-lg flex items-center justify-center group-hover:bg-[#f8b202] transition-colors">
                    <MapPin className="w-5 h-5 text-[#f8b202] group-hover:text-[#092c6a] transition-colors" />
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    area.growth === 'Very High' 
                      ? 'bg-green-100 text-green-700 group-hover:bg-green-400 group-hover:text-white' 
                      : area.growth === 'High'
                      ? 'bg-[#f8b202]/20 text-[#092c6a] group-hover:bg-[#f8b202]'
                      : 'bg-blue-100 text-blue-700 group-hover:bg-blue-400 group-hover:text-white'
                  } transition-colors`}>
                    {area.growth} Growth
                  </span>
                </div>
                
                <h4 className="font-bold text-[#092c6a] group-hover:text-white mb-1 transition-colors">
                  {area.name}
                </h4>
                <p className="text-sm text-gray-500 group-hover:text-white/70 mb-3 transition-colors">
                  {area.type}
                </p>
                <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
