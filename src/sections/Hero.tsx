import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <div 
          className={`absolute inset-0 transition-transform duration-[2000ms] ease-out ${
            isLoaded ? 'scale-100' : 'scale-110'
          }`}
        >
          <img
            src="/hero-house.jpg"
            alt="Luxury Home"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#092c6a]/90 via-[#092c6a]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Floating Gold Accents */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-[#f8b202]/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-40 right-40 w-48 h-48 bg-[#f8b202]/5 rounded-full blur-3xl animate-float" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="w-2 h-2 bg-[#f8b202] rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Trusted Real Estate Partner</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            <span 
              className={`block transition-all duration-700 delay-100 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Your Trusted
            </span>
            <span 
              className={`block transition-all duration-700 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Real Estate{' '}
              <span className="text-[#f8b202]">Partner</span>
            </span>
            <span 
              className={`block transition-all duration-700 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              in Kenya
            </span>
          </h1>

          {/* Subtext */}
          <p 
            className={`text-lg sm:text-xl text-white/80 mb-8 transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            Property Letting • Management • Investment Sales
          </p>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-wrap gap-4 mb-12 transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <button
              onClick={() => scrollToSection('#properties')}
              className="group flex items-center gap-2 btn-primary"
            >
              View Properties
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="flex items-center gap-2 px-6 py-3 border-2 border-white text-white rounded-md font-semibold hover:bg-white hover:text-[#092c6a] transition-all duration-300"
            >
              List Your Property
            </button>
          </div>

          {/* Search Bar */}
          <div 
            className={`bg-white rounded-xl shadow-2xl p-4 sm:p-6 transition-all duration-700 delay-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Location */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase">Location</label>
                <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#f8b202] focus:border-transparent transition-all">
                  <option>Select Location</option>
                  <option>Karen</option>
                  <option>Westlands</option>
                  <option>Lavington</option>
                  <option>Kilimani</option>
                  <option>Runda</option>
                </select>
              </div>

              {/* Property Type */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase">Property Type</label>
                <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#f8b202] focus:border-transparent transition-all">
                  <option>Select Type</option>
                  <option>Villa</option>
                  <option>Apartment</option>
                  <option>Townhouse</option>
                  <option>House</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase">Price Range</label>
                <select className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#f8b202] focus:border-transparent transition-all">
                  <option>Select Price</option>
                  <option>Under KSh 10M</option>
                  <option>KSh 10M - 30M</option>
                  <option>KSh 30M - 50M</option>
                  <option>Above KSh 50M</option>
                </select>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button
                  onClick={() => scrollToSection('#properties')}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 delay-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="text-white/60 text-sm">Scroll to explore</span>
        <ChevronDown className="w-5 h-5 text-white/60 animate-bounce" />
      </div>
    </section>
  );
}
