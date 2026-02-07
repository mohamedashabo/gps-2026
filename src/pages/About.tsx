import { Target, Globe, Users, TrendingUp } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import FadeInSection from '../components/FadeInSection';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We set the standard for premium real estate exhibitions, ensuring every detail reflects luxury and professionalism.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Connecting developers, investors, and industry leaders from over 50 countries under one roof.',
    },
    {
      icon: Users,
      title: 'Exclusivity',
      description: 'Curated attendance ensures meaningful connections between qualified buyers and premium properties.',
    },
    {
      icon: TrendingUp,
      title: 'Results',
      description: 'Focused on delivering measurable ROI for exhibitors and valuable opportunities for visitors.',
    },
  ];

  const timeline = [
    { date: 'Jan 2026', event: 'Global Exhibitor Applications Open', status: 'complete' },
    { date: 'Mar 2026', event: 'Sponsorship Tiers Finalized', status: 'complete' },
    { date: 'May 2026', event: 'VIP Registration Launch', status: 'upcoming' },
    { date: 'Jul 2026', event: 'Media Accreditation Opens', status: 'upcoming' },
    { date: 'Aug 14, 2026', event: 'VIP Preview Night', status: 'upcoming' },
    { date: 'Aug 15-17, 2026', event: 'GPS 2026 - Orlando, FL', status: 'upcoming' },
  ];

  return (
    <div>
      <PageHero 
        title="The Vision Behind GPS" 
        subtitle="Global Property Showcase 2026 is the definitive intersection of luxury real estate and global investment."
      />

      {/* Mission Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
            <div>
              <p className="text-gps-gold text-xs uppercase tracking-[0.3em] mb-4">Our Mission</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
                Defining the Future of Global Real Estate
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                Born from a need to bridge the gap between visionary developers and sophisticated global capital, 
                GPS 2026 serves as a high-octane catalyst for the international property market.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Based in the heart of Orlando, Florida, we provide an exclusive platform where the world's most 
                prestigious projects meet the investors who can bring them to life.
              </p>
              <p className="text-white/70 leading-relaxed">
                Our curated approach ensures every exhibitor showcases to qualified decision-makers, 
                while our visitors gain access to investment opportunities rarely seen in one place.
              </p>
            </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
            <div className="relative">
              <div className="aspect-[4/3] bg-gps-gray-dark border border-gps-gold/20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gps-gold/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/20 italic">Editorial Event Photography</span>
                </div>
              </div>
              {/* Floating Stats Card */}
              <div className="absolute -bottom-8 -left-8 bg-gps-gold p-6 hidden lg:block">
                <div className="text-black">
                  <span className="font-serif text-4xl font-bold">15K+</span>
                  <p className="text-sm uppercase tracking-wider mt-1">Expected Visitors</p>
                </div>
              </div>
            </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gps-black-rich border-y border-white/5">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard number="200+" label="Exhibitors" />
            <StatCard number="15,000+" label="VIP Visitors" />
            <StatCard number="50+" label="Countries" />
            <StatCard number="$10B+" label="Project Value" />
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Our Core Values" 
            subtitle="The principles that guide every aspect of the GPS experience."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <div key={i} className="text-center p-6 group">
                <div className="w-16 h-16 border border-gps-gold/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gps-gold/10 transition-colors">
                  <value.icon className="w-7 h-7 text-gps-gold" />
                </div>
                <h3 className="font-serif text-xl text-gps-gold mb-3 uppercase tracking-wider">{value.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gps-gray-dark">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="The Road to 2026" 
            subtitle="Key milestones on our journey to the premier real estate event."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-8 relative pb-12 last:pb-0">
                {/* Timeline Line */}
                {i !== timeline.length - 1 && (
                  <div className="absolute left-[7px] top-4 bottom-0 w-[2px] bg-white/10" />
                )}
                {/* Dot */}
                <div className={`w-4 h-4 rounded-full flex-shrink-0 mt-1 ${
                  item.status === 'complete' ? 'bg-gps-gold' : 'border-2 border-white/30 bg-transparent'
                }`} />
                {/* Content */}
                <div className="flex-1">
                  <div className={`text-sm uppercase tracking-widest mb-1 ${
                    item.status === 'complete' ? 'text-gps-gold' : 'text-white/40'
                  }`}>
                    {item.date}
                  </div>
                  <div className={`font-serif text-xl ${
                    item.status === 'complete' ? 'text-white' : 'text-white/60'
                  }`}>
                    {item.event}
                  </div>
                </div>
              </div>
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Leadership Placeholder */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Leadership Team" 
            subtitle="Meet the visionaries behind Global Property Showcase."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: 'Executive Director', role: 'Strategic Vision' },
              { name: 'Operations Director', role: 'Event Excellence' },
              { name: 'Partnerships Director', role: 'Global Relations' },
            ].map((leader, i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 bg-gps-gray-dark rounded-full mx-auto mb-6 border-2 border-gps-gold/20 flex items-center justify-center">
                  <span className="text-white/20 text-xs italic">Photo</span>
                </div>
                <h4 className="font-serif text-lg text-white mb-1">{leader.name}</h4>
                <p className="text-gps-gold text-sm uppercase tracking-wider">{leader.role}</p>
              </div>
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};

export default About;
