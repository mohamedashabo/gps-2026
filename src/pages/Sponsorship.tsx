import { Award, Eye, Mic, Users, Zap } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import TierCard from '../components/TierCard';
import CTAButton from '../components/CTAButton';
import FadeInSection from '../components/FadeInSection';

const Sponsorship = () => {
  const benefitCategories = [
    {
      icon: Eye,
      title: 'Brand Visibility',
      benefits: ['Logo on all event materials', 'Digital screen rotations', 'Website homepage feature', 'Event guide advertising'],
    },
    {
      icon: Mic,
      title: 'Speaking & Content',
      benefits: ['Keynote opportunities', 'Panel moderator slots', 'Sponsored workshop sessions', 'Content marketing support'],
    },
    {
      icon: Users,
      title: 'Networking Access',
      benefits: ['VIP lounge access', 'Gala dinner tables', 'Private meeting suite', 'Executive roundtables'],
    },
    {
      icon: Zap,
      title: 'Lead Generation',
      benefits: ['Attendee list access', 'Lead capture technology', 'Post-event analytics', 'Follow-up support'],
    },
  ];

  const pastPartners = [
    'ROLLS-ROYCE', 'EMAAR', 'DAMAC', 'SOBHA', 'ORAA', 'ADREC', 
    'ALDAR', 'MERAAS', 'NAKHEEL', 'AZIZI', 'ELLINGTON', 'OMNIYAT'
  ];

  return (
    <div>
      <PageHero 
        title="Partner with Excellence" 
        subtitle="Align your brand with the world's premier real estate showcase and connect with global decision-makers."
      />

      {/* Why Sponsor */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gps-gold text-xs uppercase tracking-[0.3em] mb-4">Strategic Partnership</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
                Why Partner with GPS 2026?
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                GPS sponsorship offers unparalleled access to the world's most influential real estate professionals, 
                investors, and decision-makers gathered in one place.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                Our tiered partnership model ensures meaningful brand integration that delivers measurable results, 
                from lead generation to thought leadership positioning.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-gps-gold/10 border border-gps-gold/30 px-6 py-3">
                  <span className="text-gps-gold font-serif text-2xl">15K+</span>
                  <span className="text-white/60 text-sm ml-2">Attendees</span>
                </div>
                <div className="bg-gps-gold/10 border border-gps-gold/30 px-6 py-3">
                  <span className="text-gps-gold font-serif text-2xl">50+</span>
                  <span className="text-white/60 text-sm ml-2">Countries</span>
                </div>
                <div className="bg-gps-gold/10 border border-gps-gold/30 px-6 py-3">
                  <span className="text-gps-gold font-serif text-2xl">$10B+</span>
                  <span className="text-white/60 text-sm ml-2">Deal Flow</span>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {benefitCategories.map((category, i) => (
                <div key={i} className="bg-gps-gray-dark border border-white/5 p-6 flex gap-6">
                  <category.icon className="w-8 h-8 text-gps-gold flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-medium mb-2">{category.title}</h4>
                    <ul className="text-white/50 text-sm space-y-1">
                      {category.benefits.map((benefit, j) => (
                        <li key={j}>• {benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-24 bg-gps-black-rich">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Sponsorship Tiers" 
            subtitle="Select the partnership level that aligns with your marketing objectives."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <TierCard 
              name="Gold Partner" 
              price="$25,000"
              description="Comprehensive visibility package for established industry players."
              features={[
                "Logo on all digital collateral",
                "Full-page ad in Event Guide",
                "3 VIP Gala Dinner invites",
                "Social media spotlight campaign",
                "Networking lounge access"
              ]}
              ctaText="Learn More"
              ctaHref="/contact"
            />
            <TierCard 
              name="Platinum Partner" 
              featured={true}
              price="$50,000"
              description="High-impact visibility with exclusive networking and speaking opportunities."
              features={[
                "Premium logo placement",
                "VIP Lounge naming rights",
                "Dedicated press release",
                "6 VIP Gala Dinner invites",
                "Main hall speaking slot",
                "Executive roundtable access"
              ]}
              ctaText="Learn More"
              ctaHref="/contact"
            />
            <TierCard 
              name="Title Partner" 
              price="$100,000+"
              description="Ultimate brand integration as the headline sponsor of GPS 2026."
              features={[
                "Headline billing ('Presented by...')",
                "Exclusive gala sponsor",
                "Opening ceremony keynote",
                "10 VIP All-Access passes",
                "Permanent onsite brand activation",
                "Year-round marketing exposure"
              ]}
              ctaText="Contact for Details"
              ctaHref="/contact"
            />
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Benefits Matrix Preview */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Sponsorship Benefits at a Glance" 
            subtitle="A snapshot of what each tier includes."
          />
          <div className="overflow-x-auto">
            <table className="w-full max-w-4xl mx-auto">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 text-white/40 uppercase tracking-wider text-xs">Benefit</th>
                  <th className="text-center py-4 text-gps-gold uppercase tracking-wider text-xs">Gold</th>
                  <th className="text-center py-4 text-gps-gold uppercase tracking-wider text-xs">Platinum</th>
                  <th className="text-center py-4 text-gps-gold uppercase tracking-wider text-xs">Title</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { benefit: 'Logo on Website', gold: '✓', platinum: '✓', title: '✓ Featured' },
                  { benefit: 'Event Guide Advertising', gold: '1 Page', platinum: '2 Pages', title: 'Cover' },
                  { benefit: 'VIP Gala Invites', gold: '3', platinum: '6', title: '10+' },
                  { benefit: 'Speaking Opportunity', gold: '—', platinum: '1 Slot', title: 'Keynote' },
                  { benefit: 'Press Coverage', gold: 'Mention', platinum: 'Feature', title: 'Lead Story' },
                  { benefit: 'Dedicated Account Manager', gold: '—', platinum: '✓', title: '✓' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-4 text-white/70">{row.benefit}</td>
                    <td className="py-4 text-center text-white/50">{row.gold}</td>
                    <td className="py-4 text-center text-white">{row.platinum}</td>
                    <td className="py-4 text-center text-gps-gold font-medium">{row.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-10">
            <CTAButton href="/contact" variant="outline">
              Request Full Benefits Matrix
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Past Partners */}
      <section className="py-20 bg-gps-gray-dark">
        <div className="container mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-white/40 mb-10">Brands That Trust GPS</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
            {pastPartners.map((partner, i) => (
              <span key={i} className="font-serif text-xl text-white">{partner}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Partnership CTA */}
      <section className="py-20 bg-gps-gold">
        <div className="container mx-auto px-6 text-center">
          <Award className="w-16 h-16 text-black/20 mx-auto mb-6" />
          <h3 className="text-3xl font-serif text-black mb-4">Looking for Something Bespoke?</h3>
          <p className="text-black/70 mb-8 max-w-xl mx-auto">
            We offer tailored partnership packages designed to meet your specific strategic objectives. 
            Let's create something extraordinary together.
          </p>
          <CTAButton href="/contact" variant="secondary">
            Request Partnership Deck
          </CTAButton>
        </div>
      </section>
    </div>
  );
};

export default Sponsorship;
