import { Crown, Building2, Users, Briefcase, Sparkles, Calendar, Wine, Eye } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CTAButton from '../components/CTAButton';
import FadeInSection from '../components/FadeInSection';

const Visitors = () => {
  const audienceTypes = [
    {
      icon: Briefcase,
      title: 'Private Investors',
      description: 'High-net-worth individuals seeking premium properties and diversified real estate portfolios.',
    },
    {
      icon: Building2,
      title: 'Institutional Buyers',
      description: 'Pension funds, family offices, and investment firms evaluating large-scale opportunities.',
    },
    {
      icon: Users,
      title: 'Brokers & Agents',
      description: 'Industry professionals connecting clients with exclusive global inventory.',
    },
    {
      icon: Crown,
      title: 'HNWI & UHNWI',
      description: 'Ultra-high-net-worth individuals seeking trophy assets and luxury residences.',
    },
  ];

  const vipBenefits = [
    {
      icon: Eye,
      title: 'Private Viewings',
      description: 'After-hours access to exclusive project presentations and model suites.',
    },
    {
      icon: Wine,
      title: 'VIP Gala Dinner',
      description: 'Black-tie networking event with top developers and industry leaders.',
    },
    {
      icon: Sparkles,
      title: 'Concierge Service',
      description: 'Dedicated travel, accommodation, and event assistance.',
    },
    {
      icon: Calendar,
      title: 'Priority Scheduling',
      description: 'Pre-book meetings with exhibitors before general admission.',
    },
  ];

  const expectations = [
    { number: '200+', label: 'Premium Exhibitors' },
    { number: '50+', label: 'Countries Represented' },
    { number: '3', label: 'Days of Networking' },
    { number: '$10B+', label: 'Projects on Display' },
  ];

  return (
    <div>
      <PageHero 
        title="Discover Global Opportunity" 
        subtitle="Access the world's most exclusive real estate projects under one roof."
      />

      {/* Who Should Attend */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Who Should Attend" 
            subtitle="GPS 2026 is curated for serious investors and industry professionals."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {audienceTypes.map((type, i) => (
              <div key={i} className="bg-gps-gray-dark border border-white/5 p-8 hover:border-gps-gold/20 transition-colors group">
                <type.icon className="w-10 h-10 text-gps-gold mb-6" />
                <h3 className="font-serif text-xl text-white group-hover:text-gps-gold transition-colors mb-3">
                  {type.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{type.description}</p>
              </div>
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-24 bg-gps-black-rich">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gps-gold text-xs uppercase tracking-[0.3em] mb-4">The Experience</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
                Three Days of Unparalleled Access
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                GPS 2026 isn't just an exhibition—it's a carefully curated environment where the world's 
                most prestigious developments meet qualified global capital.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                From intimate project presentations to large-scale networking events, every moment is 
                designed to facilitate meaningful connections and real opportunities.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {expectations.map((item, i) => (
                  <div key={i} className="border-l-2 border-gps-gold pl-4">
                    <div className="font-serif text-3xl text-gps-gold">{item.number}</div>
                    <div className="text-white/50 text-sm uppercase tracking-wider">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-gps-gray-dark border border-white/5 flex items-center justify-center">
                  <span className="text-white/20 text-sm italic">Event Photo {i}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VIP Experience */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block bg-gps-gold/10 border border-gps-gold/30 text-gps-gold text-xs uppercase tracking-widest px-4 py-2 mb-6">
              Exclusive Access
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">The VIP Experience</h2>
            <p className="text-white/70 text-lg">
              Elevate your GPS journey with our premium VIP package, designed for our most distinguished guests.
            </p>
          </div>
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vipBenefits.map((benefit, i) => (
              <div key={i} className="bg-gradient-to-b from-gps-gold/5 to-transparent border border-gps-gold/10 p-8 text-center hover:border-gps-gold/30 transition-colors">
                <div className="w-14 h-14 border border-gps-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-6 h-6 text-gps-gold" />
                </div>
                <h4 className="font-serif text-lg text-white mb-3 uppercase tracking-wide">{benefit.title}</h4>
                <p className="text-white/50 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Registration CTA */}
      <section className="py-20 bg-gps-gold">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-serif text-black mb-4">Secure Your Place</h3>
          <p className="text-black/70 mb-8 max-w-xl mx-auto">
            VIP registration opens May 2026. Register your interest now to receive priority notification.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/contact" variant="secondary">
              Register as VIP
            </CTAButton>
            <CTAButton href="/about" variant="outline" className="border-black/30 text-black hover:bg-black hover:text-white">
              Learn More
            </CTAButton>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h4 className="font-serif text-2xl text-white mb-8 text-center">Common Questions</h4>
            <div className="space-y-4">
              {[
                { q: 'Is GPS 2026 open to the general public?', a: 'GPS is a B2B event focused on industry professionals and qualified investors. Registration is required.' },
                { q: 'What is included in VIP registration?', a: 'VIP packages include all-access passes, gala dinner, private viewings, and dedicated concierge service.' },
                { q: 'Are there virtual attendance options?', a: 'Select sessions will be livestreamed. Virtual passes will be available closer to the event.' },
              ].map((faq, i) => (
                <div key={i} className="bg-gps-gray-dark border border-white/5 p-6">
                  <h5 className="text-gps-gold font-medium mb-2">{faq.q}</h5>
                  <p className="text-white/60 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Visitors;
