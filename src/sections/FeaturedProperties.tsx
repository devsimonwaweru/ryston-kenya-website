import { useState } from 'react';
import { MapPin, Bed, Bath, Maximize, ArrowRight, Heart } from 'lucide-react';
import { properties } from '@/data';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function FeaturedProperties() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const featuredProperties = properties.slice(0, 3);

  return (
    <section 
      id="properties" 
      ref={ref}
      className="py-20 lg:py-28 bg-white"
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
            <span className="text-[#f8b202] font-semibold uppercase tracking-wider text-sm">Our Portfolio</span>
            <div className="h-px w-12 bg-[#f8b202]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#092c6a] mb-4">
            Featured Properties
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium properties in Kenya's most desirable locations
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property, index) => (
            <div
              key={property.id}
              onClick={() => setSelectedProperty(property)}
              className={`group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    property.type === 'Featured'
                      ? 'bg-[#f8b202] text-[#092c6a]'
                      : property.type === 'New Listing'
                      ? 'bg-green-500 text-white'
                      : 'bg-[#092c6a] text-white'
                  }`}>
                    {property.type}
                  </span>
                </div>
                {/* Favorite Button */}
                <button
                  onClick={(e) => toggleFavorite(property.id, e)}
                  className="absolute top-4 right-4 p-2 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors"
                >
                  <Heart 
                    className={`w-4 h-4 transition-colors ${
                      favorites.has(property.id) 
                        ? 'fill-red-500 text-red-500' 
                        : 'text-gray-600'
                    }`} 
                  />
                </button>
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Quick View */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-flex items-center gap-2 text-white text-sm font-medium">
                    Click for Quick View
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-[#092c6a] group-hover:text-[#f8b202] transition-colors line-clamp-1">
                    {property.title}
                  </h3>
                </div>
                
                <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span>{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    <span>{property.size}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xl font-bold text-[#092c6a]">{property.price}</span>
                  <span className="text-sm text-gray-500">{property.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div 
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button className="group inline-flex items-center gap-2 px-8 py-4 bg-[#092c6a] text-white rounded-md font-semibold hover:bg-[#072155] transition-all duration-300">
            View All Properties
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Property Detail Dialog */}
      <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedProperty && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-[#092c6a]">
                  {selectedProperty.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="mt-4">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    selectedProperty.type === 'Featured'
                      ? 'bg-[#f8b202] text-[#092c6a]'
                      : selectedProperty.type === 'New Listing'
                      ? 'bg-green-500 text-white'
                      : 'bg-[#092c6a] text-white'
                  }`}>
                    {selectedProperty.type}
                  </span>
                  <span className="text-gray-500">{selectedProperty.category}</span>
                </div>

                <div className="flex items-center gap-1 text-gray-600 mb-4">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">{selectedProperty.location}</span>
                </div>

                <p className="text-gray-600 mb-6">{selectedProperty.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Bed className="w-6 h-6 mx-auto mb-2 text-[#092c6a]" />
                    <span className="block text-lg font-bold">{selectedProperty.beds}</span>
                    <span className="text-sm text-gray-500">Bedrooms</span>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Bath className="w-6 h-6 mx-auto mb-2 text-[#092c6a]" />
                    <span className="block text-lg font-bold">{selectedProperty.baths}</span>
                    <span className="text-sm text-gray-500">Bathrooms</span>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Maximize className="w-6 h-6 mx-auto mb-2 text-[#092c6a]" />
                    <span className="block text-lg font-bold">{selectedProperty.size}</span>
                    <span className="text-sm text-gray-500">Size</span>
                  </div>
                </div>

                {selectedProperty.amenities && (
                  <div className="mb-6">
                    <h4 className="font-semibold text-[#092c6a] mb-3">Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="px-3 py-1 bg-[#f8b202]/10 text-[#092c6a] text-sm rounded-full"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-6 border-t">
                  <div>
                    <span className="text-sm text-gray-500">Price</span>
                    <span className="block text-2xl font-bold text-[#092c6a]">
                      {selectedProperty.price}
                    </span>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedProperty(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn-primary"
                  >
                    Contact Agent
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
