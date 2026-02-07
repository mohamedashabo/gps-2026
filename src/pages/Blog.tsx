import PageHero from '../components/PageHero';
import ArticleCard from '../components/ArticleCard';
import FadeInSection from '../components/FadeInSection';

const Blog = () => {
  const featuredArticle = {
    title: 'The Future of Luxury Real Estate: Trends Shaping 2026',
    excerpt: 'From AI-powered property matching to sustainable ultra-luxury developments, we explore the innovations defining the next era of global real estate investment.',
    date: 'January 28, 2026',
    category: 'Industry Insights',
    href: '/blog/future-of-luxury-real-estate',
  };

  const articles = [
    {
      title: 'GPS 2026: What Exhibitors Need to Know',
      excerpt: 'A comprehensive guide to maximizing your ROI at the Global Property Showcase.',
      date: 'January 20, 2026',
      category: 'Event Updates',
      href: '/blog/exhibitor-guide',
    },
    {
      title: 'Orlando: Why America\'s Playground is the Perfect Host',
      excerpt: 'Discover why Orlando was chosen as the venue for the world\'s premier real estate exhibition.',
      date: 'January 15, 2026',
      category: 'Event Updates',
      href: '/blog/orlando-venue',
    },
    {
      title: '5 Investment Hotspots to Watch in 2026',
      excerpt: 'From emerging markets to established luxury destinations, where smart money is flowing.',
      date: 'January 10, 2026',
      category: 'Industry Insights',
      href: '/blog/investment-hotspots-2026',
    },
    {
      title: 'The Rise of Digital Nomad Real Estate',
      excerpt: 'How remote work is reshaping property investment in resort destinations worldwide.',
      date: 'January 5, 2026',
      category: 'Industry Insights',
      href: '/blog/digital-nomad-real-estate',
    },
    {
      title: 'Meet Our Title Partner: Rolls-Royce',
      excerpt: 'An exclusive look at our partnership with the legendary luxury automotive brand.',
      date: 'December 28, 2025',
      category: 'Partnerships',
      href: '/blog/rolls-royce-partnership',
    },
    {
      title: 'VIP Experience: What to Expect at GPS 2026',
      excerpt: 'From private viewings to concierge services, the red carpet awaits.',
      date: 'December 20, 2025',
      category: 'Event Updates',
      href: '/blog/vip-experience',
    },
  ];

  const categories = ['All', 'Industry Insights', 'Event Updates', 'Partnerships', 'Market Analysis'];

  return (
    <div>
      <PageHero 
        title="Latest News" 
        subtitle="Insights, updates, and stories from the world of global real estate."
      />

      {/* Categories */}
      <section className="py-8 bg-gps-black-rich border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, i) => (
              <button
                key={i}
                className={`px-6 py-2 text-xs uppercase tracking-widest transition-colors ${
                  i === 0 
                    ? 'bg-gps-gold text-black' 
                    : 'border border-white/20 text-white/60 hover:border-gps-gold hover:text-gps-gold'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-gps-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <p className="text-xs uppercase tracking-[0.3em] text-gps-gold mb-8">Featured Story</p>
          <ArticleCard {...featuredArticle} featured />
          </FadeInSection>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-6">
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, i) => (
              <ArticleCard key={i} {...article} />
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Load More */}
      <section className="py-12 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <button className="px-8 py-3 border border-white/20 text-white/60 uppercase tracking-widest text-sm hover:border-gps-gold hover:text-gps-gold transition-colors">
            Load More Articles
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gps-gray-dark">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <FadeInSection delay={0.2}>
          <h3 className="font-serif text-3xl text-gps-gold mb-4">Stay Informed</h3>
          <p className="text-white/60 mb-8">
            Subscribe to receive the latest news, market insights, and GPS 2026 updates directly to your inbox.
          </p>
          <form className="flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-gps-black border border-white/10 px-6 py-4 text-white placeholder:text-white/30 focus:border-gps-gold focus:outline-none"
            />
            <button className="px-8 py-4 bg-gps-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Subscribe
            </button>
          </form>
          <p className="text-white/30 text-xs mt-4">
            By subscribing, you agree to receive marketing communications from GPS. Unsubscribe anytime.
          </p>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};

export default Blog;
