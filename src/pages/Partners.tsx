import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import PartnerLogo from '../components/PartnerLogo';
import TestimonialCard from '../components/TestimonialCard';
import CTAButton from '../components/CTAButton';
import FadeInSection from '../components/FadeInSection';

const Partners = () => {
  const titlePartners = [
    { name: 'ROLLS-ROYCE' },
    { name: 'EMAAR' },
  ];

  const platinumPartners = [
    { name: 'ORAA' },
    { name: 'ADREC' },
    { name: 'DAMAC' },
    { name: 'SOBHA' },
  ];

  const goldPartners = [
    { name: 'ALDAR' },
    { name: 'MERAAS' },
    { name: 'NAKHEEL' },
    { name: 'AZIZI' },
    { name: 'ELLINGTON' },
    { name: 'OMNIYAT' },
  ];

  const testimonials = [
    {
      quote: "GPS provided unparalleled access to serious investors. We closed three major deals directly from the floor.",
      author: "James Chen",
      title: "Head of Sales",
      company: "Pacific Developments",
    },
    {
      quote: "The quality of attendees exceeded our expectations. Every conversation was with a qualified buyer.",
      author: "Sarah Al-Rashid",
      title: "Marketing Director",
      company: "Gulf Properties International",
    },
    {
      quote: "A masterclass in event organization. The VIP experience made our clients feel truly valued.",
      author: "Michael Torres",
      title: "CEO",
      company: "Meridian Real Estate Group",
    },
  ];

  return (
    <div>
      <PageHero 
        title="Our Strategic Partners" 
        subtitle="The world's most prestigious brands trust GPS to connect them with global opportunity."
      />

      {/* Title Partners */}
      <section className="py-20 bg-gps-black-rich">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <p className="text-center text-xs uppercase tracking-[0.3em] text-gps-gold mb-12">Title Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24">
            {titlePartners.map((partner, i) => (
              <PartnerLogo key={i} name={partner.name} tier="title" />
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Platinum Partners */}
      <section className="py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-white/40 mb-10">Platinum Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
            {platinumPartners.map((partner, i) => (
              <PartnerLogo key={i} name={partner.name} tier="platinum" />
            ))}
          </div>
        </div>
      </section>

      {/* Gold Partners */}
      <section className="py-16 bg-gps-gray-dark border-t border-white/5">
        <div className="container mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-white/40 mb-10">Gold Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {goldPartners.map((partner, i) => (
              <PartnerLogo key={i} name={partner.name} tier="gold" />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gps-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Partner Testimonials" 
            subtitle="Hear from organizations that have experienced the GPS difference."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={i} {...testimonial} />
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gps-gold">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-serif text-black mb-6">Join the World's Elite</h3>
          <p className="text-black/70 mb-10 max-w-xl mx-auto">
            Align your brand with the most prestigious real estate event of 2026. 
            Limited partnership positions available.
          </p>
          <CTAButton href="/contact" variant="secondary">
            Become a Partner
          </CTAButton>
        </div>
      </section>
    </div>
  );
};

export default Partners;
