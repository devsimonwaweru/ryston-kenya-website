import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import FeaturedProperties from '@/sections/FeaturedProperties';
import WhyChooseUs from '@/sections/WhyChooseUs';
import Services from '@/sections/Services';
import Investment from '@/sections/Investment';
import Testimonials from '@/sections/Testimonials';
import Blog from '@/sections/Blog';
import CTA from '@/sections/CTA';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <WhyChooseUs />
        <Services />
        <Investment />
        <Testimonials />
        <Blog />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
