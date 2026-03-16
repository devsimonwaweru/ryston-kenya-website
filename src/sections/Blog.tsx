import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { blogPosts } from '@/data';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Blog() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const featuredPost = blogPosts[0];
  const sidePosts = blogPosts.slice(1);

  return (
    <section 
      id="blog"
      ref={ref}
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div 
          className={`flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-[#f8b202]" />
              <span className="text-[#f8b202] font-semibold uppercase tracking-wider text-sm">Insights</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#092c6a]">
              Latest Insights
            </h2>
          </div>
          <button className="group inline-flex items-center gap-2 text-[#092c6a] font-medium hover:text-[#f8b202] transition-colors">
            View All Articles
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          <div 
            className={`group cursor-pointer transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden mb-6">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-[#f8b202] text-[#092c6a] text-xs font-semibold rounded-full">
                  {featuredPost.category}
                </span>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-4 text-white/80 text-sm mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#f8b202] transition-colors">
                  {featuredPost.title}
                </h3>
              </div>
            </div>

            <p className="text-gray-600 line-clamp-2">{featuredPost.excerpt}</p>
          </div>

          {/* Side Posts */}
          <div className="space-y-8">
            {sidePosts.map((post, index) => (
              <div
                key={post.id}
                className={`group flex gap-6 cursor-pointer transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: `${(index + 2) * 150}ms` }}
              >
                {/* Image */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 flex-shrink-0 rounded-lg overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 py-1">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                    <span className="px-2 py-0.5 bg-[#092c6a]/10 text-[#092c6a] text-xs font-medium rounded">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#092c6a] group-hover:text-[#f8b202] transition-colors line-clamp-2 mb-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 text-sm line-clamp-2 hidden sm:block">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-1 text-[#092c6a] text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div 
          className={`mt-16 bg-[#092c6a] rounded-2xl p-8 sm:p-12 relative overflow-hidden transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#f8b202]/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-white/70">
                Get the latest real estate insights and market updates delivered to your inbox
              </p>
            </div>
            
            <form className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#f8b202] w-full sm:w-64"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#f8b202] text-[#092c6a] font-semibold rounded-lg hover:bg-[#e5a500] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
