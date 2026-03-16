import { Key, Building2, TrendingUp, Clipboard, ArrowRight } from 'lucide-react';
import { services } from '@/data';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useState } from 'react';

const iconMap: Record<string, React.ElementType> = {
  Key,
  Building: Building2,
  Building2,
  TrendingUp,
  Clipboard,
};

export default function Services() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section 
      id="services"
      ref={ref}
      className="py-20 lg:py-28 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#f8b202]" />
            <span className="text-[#f8b202] font-semibold uppercase tracking-wider text-sm">What We Do</span>
            <div className="h-px w-12 bg-[#f8b202]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#092c6a] mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to meet your unique needs and goals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Building2;
            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-transparent hover:border-[#f8b202]/30 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ 
                  transitionDelay: `${(index + 1) * 150}ms`,
                  transform: isVisible ? 'rotateY(0deg)' : 'rotateY(-10deg)',
                }}
              >
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-[#092c6a] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#f8b202] transition-colors duration-300">
                    <Icon className="w-8 h-8 text-white group-hover:text-[#092c6a] transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#092c6a] mb-3 group-hover:text-[#f8b202] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <button className="inline-flex items-center gap-2 text-[#092c6a] font-medium group-hover:text-[#f8b202] transition-colors">
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div 
          className={`text-center mt-16 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-gray-600 mb-4">Need a customized solution?</p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Talk to Our Team
          </button>
        </div>
      </div>

      {/* Service Detail Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl">
          {selectedService && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-[#092c6a] flex items-center gap-3">
                  {(() => {
                    const Icon = iconMap[selectedService.icon] || Building2;
                    return <Icon className="w-8 h-8 text-[#f8b202]" />;
                  })()}
                  {selectedService.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="mt-4">
                <p className="text-gray-600 mb-6">{selectedService.description}</p>
                
                <h4 className="font-semibold text-[#092c6a] mb-4">What We Offer:</h4>
                <ul className="space-y-3">
                  {selectedService.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-[#f8b202]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-[#f8b202] rounded-full" />
                      </div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t">
                  <button 
                    onClick={() => {
                      setSelectedService(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full btn-primary"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
