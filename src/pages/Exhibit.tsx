import React from 'react';
import { Users, Globe, Mic, BarChart3, Calendar, CheckCircle, Crown } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import TierCard from '../components/TierCard';
import CTAButton from '../components/CTAButton';
import FadeInSection from '../components/FadeInSection';

const Exhibit = () => {
  const benefits = [
    {
      icon: Users,
      title: '15,000+ Qualified Visitors',
      description: 'Direct access to serious investors, HNWIs, and industry decision-makers.',
    },
    {
      icon: Globe,
      title: '50+ Countries Represented',
      description: 'Reach a truly global audience from emerging and established markets.',
    },
    {
      icon: Mic,
      title: 'Speaking Opportunities',
      description: 'Position your brand as a thought leader with dedicated stage time.',
    },
    {
      icon: BarChart3,
      title: 'Proven ROI',
      description: 'Our exhibitors report average deal flow increases of 300%.',
    },
  ];

  const floorPlanFeatures = [
    'Prime corner locations',
    'High-traffic entrance positions',
    'VIP lounge adjacency',
    'Main stage visibility',
    'Food court proximity',
    'Meeting room access',
  ];

  return (
    <div>
      <PageHero 
        title="Showcase Your Vision" 
        subtitle="Connect with over 15,000 high-net-worth individuals and institutional investors at the world's premier real estate exhibition."
      />

      {/* Why Exhibit */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Why Exhibit at GPS?" 
            subtitle="Position your developments in front of the world's most qualified real estate investors."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <div key={i} className="text-center p-6 group">
                <div className="w-16 h-16 border border-gps-gold/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-gps-gold/10 transition-colors">
                  <benefit.icon className="w-7 h-7 text-gps-gold" />
                </div>
                <h3 className="font-serif text-lg text-white group-hover:text-gps-gold transition-colors mb-3">{benefit.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Booth Packages */}
      <section className="py-24 bg-gps-black-rich">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Exhibition Packages" 
            subtitle="Choose the package that best suits your objectives and budget."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <TierCard 
              name="Gold Tier" 
              price="From $5,000"
              description="Perfect for boutique developers seeking targeted exposure to qualified investors."
              features={[
                "9sqm Shell Scheme Booth",
                "Basic Directory Listing",
                "2 Exhibitor Passes",
                "Access to Networking Lounge",
                "Event Guide Listing"
              ]}
              ctaText="Select Package"
              ctaHref="/contact"
            />
            <TierCard 
              name="Platinum Tier" 
              featured={true}
              price="From $12,000"
              description="Premium placement and speaking opportunities for established developers."
              features={[
                "24sqm Island Stand",
                "Enhanced Online Profile",
                "5 Exhibitor Passes",
                "1 Dedicated Speaking Slot",
                "VIP Lounge Access",
                "Lead Capture Technology"
              ]}
              ctaText="Select Package"
              ctaHref="/contact"
            />
            <TierCard 
              name="Diamond Tier" 
              price="Custom Quote"
              description="Full event dominance with bespoke pavilions and comprehensive press coverage."
              features={[
                "Bespoke Pavilion Space",
                "Main Stage Keynote",
                "Unlimited Exhibitor Passes",
                "Private Meeting Suite",
                "Front-page Press Feature",
                "Dedicated Account Manager"
              ]}
              ctaText="Request Quote"
              ctaHref="/contact"
            />
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Floor Plan */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gps-gold text-xs uppercase tracking-[0.3em] mb-4">Strategic Positioning</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
                Secure Your Prime Location
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Our venue at the Orange County Convention Center offers over 200,000 sqft of exhibition space, 
                strategically designed to maximize visitor flow and exhibitor visibility.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {floorPlanFeatures.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-gps-gold flex-shrink-0" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <CTAButton href="/contact" icon>
                Request Floor Plan
              </CTAButton>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gps-gray-dark border border-gps-gold/20 p-6 overflow-hidden">
                {/* Floor Plan Visualization */}
                <div className="h-full flex flex-col">
                  {/* Header */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gps-gold text-xs uppercase tracking-widest">Exhibition Hall Layout</span>
                    <div className="flex gap-3">
                      <span className="flex items-center gap-1.5 text-xs text-white/50">
                        <span className="w-3 h-3 bg-gps-gold/30 border border-gps-gold/50"></span>
                        Available
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-white/50">
                        <span className="w-3 h-3 bg-gps-gold border border-gps-gold"></span>
                        Reserved
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-white/50">
                        <span className="w-3 h-3 bg-white/10 border border-white/20"></span>
                        Premium
                      </span>
                    </div>
                  </div>

                  {/* Floor Plan Grid */}
                  <div className="flex-1 grid grid-cols-8 gap-1.5">
                    {/* Main Entrance */}
                    <div className="col-span-8 h-6 bg-gps-gold/10 border border-gps-gold/20 flex items-center justify-center">
                      <span className="text-gps-gold text-xs uppercase tracking-widest">← Main Entrance</span>
                    </div>

                    {/* Aisle Row */}
                    <div className="col-span-8 h-8 flex items-center justify-center">
                      <span className="text-white/20 text-xs tracking-widest">Central Aisle</span>
                    </div>

                    {/* Booth Rows - Left Block */}
                    {[
                      ['A1', 'A2', 'A3', 'A4', '', 'B1', 'B2', 'B3'],
                      ['A5', 'A6', 'A7', 'A8', '', 'B4', 'B5', 'B6'],
                      ['A9', 'A10', 'A11', 'A12', '', 'B7', 'B8', 'B9'],
                    ].map((row, rowIdx) => (
                      <React.Fragment key={rowIdx}>
                        {row.map((booth, colIdx) => (
                          <div
                            key={`${rowIdx}-${colIdx}`}
                            className={`aspect-square flex items-center justify-center text-xs font-mono transition-all hover:scale-105 cursor-pointer ${
                              booth === ''
                                ? 'bg-transparent border-0'
                                : Math.random() > 0.6
                                ? 'bg-gps-gold/30 border border-gps-gold/50 text-gps-gold/80 hover:bg-gps-gold/40'
                                : Math.random() > 0.3
                                ? 'bg-gps-gold border border-gps-gold text-black hover:bg-white'
                                : 'bg-white/5 border border-white/20 text-white/50 hover:bg-white/10'
                            }`}
                          >
                            {booth}
                          </div>
                        ))}
                      </React.Fragment>
                    ))}

                    {/* VIP Lounge */}
                    <div className="col-span-3 row-span-3 border-2 border-gps-gold/30 bg-gps-gold/5 flex items-center justify-center">
                      <div className="text-center">
                        <Crown className="w-5 h-5 text-gps-gold/60 mx-auto mb-1" />
                        <span className="text-gps-gold/60 text-xs uppercase tracking-widest">VIP Lounge</span>
                      </div>
                    </div>

                    {/* Main Stage */}
                    <div className="col-span-2 row-span-3 border-2 border-gps-gold/30 bg-gps-gold/5 flex items-center justify-center">
                      <div className="text-center">
                        <Mic className="w-5 h-5 text-gps-gold/60 mx-auto mb-1" />
                        <span className="text-gps-gold/60 text-xs uppercase tracking-widest">Main<br/>Stage</span>
                      </div>
                    </div>

                    {/* Right Side Booths */}
                    {[
                      ['', '', 'C1', 'C2', 'C3', 'C4', 'C5', ''],
                      ['', '', 'C6', 'C7', 'C8', 'C9', 'C10', ''],
                      ['', '', 'C11', 'C12', 'C13', 'C14', 'C15', ''],
                    ].map((row, rowIdx) => (
                      <React.Fragment key={`right-${rowIdx}`}>
                        {row.map((booth, colIdx) => (
                          <div
                            key={`right-${rowIdx}-${colIdx}`}
                            className={`aspect-square flex items-center justify-center text-xs font-mono transition-all hover:scale-105 cursor-pointer ${
                              booth === ''
                                ? 'bg-transparent border-0'
                                : Math.random() > 0.6
                                ? 'bg-gps-gold/30 border border-gps-gold/50 text-gps-gold/80 hover:bg-gps-gold/40'
                                : Math.random() > 0.3
                                ? 'bg-gps-gold border border-gps-gold text-black hover:bg-white'
                                : 'bg-white/5 border border-white/20 text-white/50 hover:bg-white/10'
                            }`}
                          >
                            {booth}
                          </div>
                        ))}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="mt-4 flex justify-between items-center text-xs text-white/40">
                    <span>Hall A: Premium (Island Stands)</span>
                    <span>Hall B: Standard (Shell Scheme)</span>
                    <span>Hall C: Economy</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gps-gold p-4 hidden lg:block">
                <div className="flex items-center gap-3 text-black">
                  <Calendar className="w-5 h-5" />
                  <span className="text-sm font-bold uppercase tracking-wider">Aug 15-17, 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="py-24 bg-gps-gray-dark">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="How to Exhibit" 
            subtitle="A simple four-step process to secure your place at GPS 2026."
          />
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { step: '01', title: 'Inquire', desc: 'Submit your interest via our contact form.' },
              { step: '02', title: 'Consult', desc: 'Discuss your needs with our exhibition team.' },
              { step: '03', title: 'Select', desc: 'Choose your package and floor position.' },
              { step: '04', title: 'Confirm', desc: 'Secure your space with a deposit.' },
            ].map((item, i) => (
              <div key={i} className="text-center relative">
                <div className="font-serif text-6xl text-gps-gold/20 mb-4">{item.step}</div>
                <h4 className="font-serif text-xl text-gps-gold mb-2 uppercase tracking-wider">{item.title}</h4>
                <p className="text-white/60 text-sm">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 w-full h-[2px] bg-gradient-to-r from-gps-gold/30 to-transparent -translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gps-gold">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-serif text-black mb-4">Ready to Showcase Your Projects?</h3>
          <p className="text-black/70 mb-8 max-w-xl mx-auto">
            Floor positions are filling fast. Early bird rates available until March 2026.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/contact" variant="secondary">
              Apply for Exhibition Space
            </CTAButton>
            <CTAButton href="/sponsorship" variant="outline" className="border-black/30 text-black hover:bg-black hover:text-white">
              View Sponsorship Options
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Exhibit;
