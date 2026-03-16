import { ArrowRight, Phone, Mail } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function CTA() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section 
      ref={ref}
      className="py-20 lg:py-28 bg-[#092c6a] relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#092c6a] via-[#0a3a8a] to-[#092c6a]" />
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
        
        {/* Decorative Shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#f8b202]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#f8b202]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="w-2 h-2 bg-[#f8b202] rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Start Your Journey Today</span>
          </div>

          {/* Headline */}
          <h2 
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Ready to Find Your{' '}
            <span className="text-[#f8b202]">Perfect Property?</span>
          </h2>

          {/* Subtext */}
          <p 
            className={`text-lg text-white/70 mb-10 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Let our experts guide you through every step of your real estate journey. 
            Whether you're buying, selling, or investing, we're here to help.
          </p>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-2 px-8 py-4 bg-[#f8b202] text-[#092c6a] rounded-lg font-semibold hover:bg-[#e5a500] transition-all duration-300 hover:-translate-y-1"
            >
              Contact Us Today
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-lg font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Browse Properties
            </button>
          </div>

          {/* Contact Info */}
          <div 
            className={`flex flex-wrap justify-center gap-8 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a 
              href="tel:+254712345678"
              className="flex items-center gap-3 text-white/80 hover:text-[#f8b202] transition-colors"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs text-white/50">Call Us</div>
                <div className="font-medium">+254 712 345 678</div>
              </div>
            </a>
            
            <a 
              href="mailto:info@rystonkenya.co.ke"
              className="flex items-center gap-3 text-white/80 hover:text-[#f8b202] transition-colors"
            >
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs text-white/50">Email Us</div>
                <div className="font-medium">info@rystonkenya.co.ke</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
