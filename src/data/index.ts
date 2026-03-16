// Property Types
export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  priceValue: number;
  beds: number;
  baths: number;
  size: string;
  type: 'For Sale' | 'For Rent' | 'Featured' | 'New Listing';
  category: 'Villa' | 'Apartment' | 'Townhouse' | 'House' | 'Land';
  image: string;
  description: string;
  amenities: string[];
  yearBuilt?: number;
  parking?: number;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Luxury 4-Bedroom Villa',
    location: 'Karen, Nairobi',
    price: 'KSh 45,000,000',
    priceValue: 45000000,
    beds: 4,
    baths: 3,
    size: '450 sqm',
    type: 'For Sale',
    category: 'Villa',
    image: '/property-villa.jpg',
    description: 'Stunning modern villa in the prestigious Karen neighborhood. Features spacious living areas, private swimming pool, manicured gardens, and state-of-the-art security. Perfect for luxury living.',
    amenities: ['Swimming Pool', 'Garden', 'Security System', 'Garage', 'Staff Quarters'],
    yearBuilt: 2022,
    parking: 2
  },
  {
    id: '2',
    title: 'Penthouse Apartment',
    location: 'Westlands, Nairobi',
    price: 'KSh 28,000,000',
    priceValue: 28000000,
    beds: 3,
    baths: 2,
    size: '280 sqm',
    type: 'Featured',
    category: 'Apartment',
    image: '/property-penthouse.jpg',
    description: 'Exclusive penthouse with panoramic city views. This luxury apartment features floor-to-ceiling windows, modern finishes, and access to premium building amenities.',
    amenities: ['City View', 'Gym Access', 'Elevator', '24/7 Security', 'Parking'],
    yearBuilt: 2023,
    parking: 2
  },
  {
    id: '3',
    title: 'Executive Townhouse',
    location: 'Lavington, Nairobi',
    price: 'KSh 35,000,000',
    priceValue: 35000000,
    beds: 4,
    baths: 3,
    size: '380 sqm',
    type: 'New Listing',
    category: 'Townhouse',
    image: '/property-townhouse.jpg',
    description: 'Elegant townhouse in a secure gated community. Features modern architecture, spacious rooms, and proximity to top schools and shopping centers.',
    amenities: ['Gated Community', 'Garden', 'Parking', 'Security', 'Play Area'],
    yearBuilt: 2023,
    parking: 2
  },
  {
    id: '4',
    title: 'Modern 3-Bedroom Apartment',
    location: 'Kilimani, Nairobi',
    price: 'KSh 18,000,000',
    priceValue: 18000000,
    beds: 3,
    baths: 2,
    size: '180 sqm',
    type: 'For Sale',
    category: 'Apartment',
    image: '/property-apartment.jpg',
    description: 'Contemporary apartment in the heart of Kilimani. Open-plan living, modern kitchen, and close to restaurants, malls, and business centers.',
    amenities: ['Open Plan', 'Modern Kitchen', 'Balcony', 'Parking', 'Elevator'],
    yearBuilt: 2022,
    parking: 1
  },
  {
    id: '5',
    title: '5-Bedroom Family Home',
    location: 'Runda, Nairobi',
    price: 'KSh 65,000,000',
    priceValue: 65000000,
    beds: 5,
    baths: 4,
    size: '600 sqm',
    type: 'Featured',
    category: 'House',
    image: '/property-family.jpg',
    description: 'Magnificent family home on a spacious plot in Runda. Features a large garden, mature trees, and elegant living spaces perfect for entertaining.',
    amenities: ['Large Garden', 'Mature Trees', 'Guest Wing', 'Garage', 'Security'],
    yearBuilt: 2020,
    parking: 3
  },
  {
    id: '6',
    title: 'Contemporary Villa',
    location: 'Kitisuru, Nairobi',
    price: 'KSh 52,000,000',
    priceValue: 52000000,
    beds: 4,
    baths: 3,
    size: '480 sqm',
    type: 'For Sale',
    category: 'Villa',
    image: '/hero-house.jpg',
    description: 'Beautiful contemporary villa with modern architecture. Features large windows, open spaces, and a perfect blend of indoor-outdoor living.',
    amenities: ['Modern Design', 'Large Windows', 'Garden', 'Parking', 'Security'],
    yearBuilt: 2023,
    parking: 2
  }
];

// Agent Types
export interface Agent {
  id: string;
  name: string;
  position: string;
  phone: string;
  email: string;
  image: string;
  bio: string;
  listings: number;
  experience: string;
}

export const agents: Agent[] = [
  {
    id: '1',
    name: 'James Mwangi',
    position: 'Managing Director',
    phone: '+254 712 345 678',
    email: 'james@rystonkenya.co.ke',
    image: '/agent-1.jpg',
    bio: 'With over 20 years of experience in Kenyan real estate, James leads our team with expertise in luxury properties and investment advisory.',
    listings: 45,
    experience: '20+ years'
  },
  {
    id: '2',
    name: 'Sarah Ochieng',
    position: 'Senior Property Consultant',
    phone: '+254 723 456 789',
    email: 'sarah@rystonkenya.co.ke',
    image: '/agent-2.jpg',
    bio: 'Sarah specializes in residential sales and has helped hundreds of families find their dream homes across Nairobi.',
    listings: 32,
    experience: '8 years'
  },
  {
    id: '3',
    name: 'David Kimani',
    position: 'Investment Advisor',
    phone: '+254 734 567 890',
    email: 'david@rystonkenya.co.ke',
    image: '/agent-3.jpg',
    bio: 'David brings analytical expertise to property investment, helping clients maximize returns on their real estate portfolios.',
    listings: 28,
    experience: '10 years'
  },
  {
    id: '4',
    name: 'Grace Wanjiku',
    position: 'Property Manager',
    phone: '+254 745 678 901',
    email: 'grace@rystonkenya.co.ke',
    image: '/agent-4.jpg',
    bio: 'Grace ensures seamless property management for landlords, handling everything from tenant relations to maintenance coordination.',
    listings: 56,
    experience: '12 years'
  }
];

// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Property Letting',
    description: 'We connect landlords with qualified tenants, handling viewings, background checks, and lease agreements to ensure a smooth rental process.',
    icon: 'Key',
    features: [
      'Tenant screening and verification',
      'Property viewings coordination',
      'Lease agreement preparation',
      'Rent collection services',
      'Tenant relationship management'
    ]
  },
  {
    id: '2',
    title: 'Property Management',
    description: 'Full-service management including rent collection, maintenance coordination, and tenant relations for hassle-free property ownership.',
    icon: 'Building',
    features: [
      'Rent collection and accounting',
      'Maintenance coordination',
      'Regular property inspections',
      'Tenant communication',
      'Financial reporting'
    ]
  },
  {
    id: '3',
    title: 'Investment Sales',
    description: 'Strategic property acquisitions and disposals with focus on maximizing your returns and building long-term wealth.',
    icon: 'TrendingUp',
    features: [
      'Market analysis and research',
      'Investment strategy development',
      'Property portfolio management',
      'ROI optimization',
      'Exit strategy planning'
    ]
  },
  {
    id: '4',
    title: 'Real Estate Consultancy',
    description: 'Expert advice on market trends, property valuation, and investment strategies tailored to your goals.',
    icon: 'Clipboard',
    features: [
      'Property valuation services',
      'Market trend analysis',
      'Feasibility studies',
      'Development consulting',
      'Legal and regulatory guidance'
    ]
  }
];

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'James Mwangi',
    role: 'Property Investor',
    quote: 'Ryston Kenya helped me build a portfolio worth over KSh 100M. Their market insights are unmatched, and their team is incredibly professional.',
    rating: 5
  },
  {
    id: '2',
    name: 'Sarah Ochieng',
    role: 'Homeowner',
    quote: 'They found us our dream home in Karen within 2 weeks. The team was dedicated, professional, and truly understood our needs.',
    rating: 5
  },
  {
    id: '3',
    name: 'David Kimani',
    role: 'Landlord',
    quote: 'Their property management service has made being a landlord effortless. I highly recommend them to any property owner.',
    rating: 5
  },
  {
    id: '4',
    name: 'Grace Wanjiku',
    role: 'First-time Buyer',
    quote: 'As a first-time buyer, I was nervous about the process. Ryston Kenya guided me every step of the way. Exceptional service!',
    rating: 5
  }
];

// Blog Post Types
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Top 10 Areas to Invest in Nairobi 2024',
    excerpt: 'Discover the emerging neighborhoods offering the best returns on investment, from Westlands to satellite towns like Ruaka and Syokimau.',
    category: 'Investment',
    date: 'March 15, 2024',
    readTime: '5 min read',
    image: '/blog-skyline.jpg',
    slug: 'top-areas-invest-nairobi-2024'
  },
  {
    id: '2',
    title: 'First-Time Buyer\'s Guide to Kenyan Real Estate',
    excerpt: 'Everything you need to know about buying your first property in Kenya, from financing options to legal requirements.',
    category: 'Buying Guide',
    date: 'March 10, 2024',
    readTime: '8 min read',
    image: '/blog-keys.jpg',
    slug: 'first-time-buyer-guide'
  },
  {
    id: '3',
    title: 'Understanding Property Taxes in Kenya',
    excerpt: 'A comprehensive guide to property taxes, stamp duty, and other legal obligations for property owners in Kenya.',
    category: 'Legal',
    date: 'March 5, 2024',
    readTime: '6 min read',
    image: '/blog-legal.jpg',
    slug: 'property-taxes-kenya'
  }
];

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'How do I list my property with Ryston Kenya?',
    answer: 'You can list your property by contacting us through our website, calling our office, or visiting us in person. Our team will schedule a property valuation and discuss your goals before listing.'
  },
  {
    id: '2',
    question: 'How do I schedule a property viewing?',
    answer: 'Simply contact us via phone, WhatsApp, or email with the property you are interested in. Our agents will arrange a convenient time for your viewing.'
  },
  {
    id: '3',
    question: 'Do you manage rental properties?',
    answer: 'Yes, we offer comprehensive property management services including tenant screening, rent collection, maintenance coordination, and regular property inspections.'
  },
  {
    id: '4',
    question: 'What areas do you cover?',
    answer: 'We primarily operate in Nairobi and its environs, including Karen, Westlands, Lavington, Kilimani, Runda, Kitisuru, and satellite towns like Ruaka and Syokimau.'
  },
  {
    id: '5',
    question: 'What are your commission rates?',
    answer: 'Our commission rates vary depending on the service. For sales, we typically charge 3-5% of the property value. For property management, we charge a percentage of the monthly rent. Contact us for a detailed quote.'
  }
];

// Location and Price Filter Options
export const locations = [
  'All Locations',
  'Karen',
  'Westlands',
  'Lavington',
  'Kilimani',
  'Runda',
  'Kitisuru',
  'Ruaka',
  'Syokimau'
];

export const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under KSh 10M', min: 0, max: 10000000 },
  { label: 'KSh 10M - 30M', min: 10000000, max: 30000000 },
  { label: 'KSh 30M - 50M', min: 30000000, max: 50000000 },
  { label: 'Above KSh 50M', min: 50000000, max: Infinity }
];

export const propertyTypes = [
  'All Types',
  'Villa',
  'Apartment',
  'Townhouse',
  'House',
  'Land'
];

export const bedroomOptions = [
  'Any',
  '1',
  '2',
  '3',
  '4',
  '5+'
];
