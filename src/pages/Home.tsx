import { ArrowRight, Building2, Users, Globe, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import CTAButton from '../components/CTAButton';
import FadeInSection from '../components/FadeInSection';

export default function Home() {
  const features = [
    {
      icon: Building2,
      title: 'For Exhibitors',
      description: 'Showcase your developments to 15,000+ qualified investors from 50+ countries.',
      link: '/exhibit',
    },
    {
      icon: Users,
      title: 'For Visitors',
      description: 'Access exclusive investment opportunities and VIP networking experiences.',
      link: '/visitors',
    },
    {
      icon: Globe,
      title: 'For Partners',
      description: 'Align your brand with the world\'s premier real estate exhibition.',
      link: '/sponsorship',
    },
  ];

  const upcomingHighlights = [
    { date: 'Aug 14', event: 'VIP Preview Night', type: 'Exclusive' },
    { date: 'Aug 15', event: 'Opening Ceremony', type: 'Keynote' },
    { date: 'Aug 16', event: 'VIP Gala Dinner', type: 'Networking' },
    { date: 'Aug 17', event: 'Closing Ceremony', type: 'Awards' },
  ];

  return (
    <>
      <Hero />
      
      {/* Partners Strip */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gps-black py-16 border-b border-white/5"
      >
        <div className="container mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-white/30 mb-10">Strategic Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-serif text-white">ROLLS-ROYCE</span>
            <span className="text-2xl font-serif text-white">ORAA</span>
            <span className="text-2xl font-serif text-white">ADREC</span>
            <span className="text-2xl font-serif text-white">EMAAR</span>
          </div>
          <div className="text-center mt-10">
            <Link to="/partners" className="text-gps-gold/60 text-xs uppercase tracking-widest hover:text-gps-gold transition-colors">
              View All Partners →
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Intro Text */}
      <section className="py-32 bg-gps-black text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl text-gps-gold mb-8"
          >
            The Red Carpet of Real Estate
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/70 text-lg leading-relaxed mb-12"
          >
            GPS 2026 bridges continents by offering a platform where visionary developers meet global investors. 
            Hosted in Orlando, Florida, this exclusive exhibition features 200+ exhibitors and 15,000 VIP visitors 
            from over 50 nationalities.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link to="/about" className="text-gps-gold uppercase tracking-widest border-b border-gps-gold/30 pb-1 hover:text-white hover:border-white transition-colors">
              Read Our Vision
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black border-y border-white/5">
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

      {/* Three Pillars */}
      <section className="py-24 bg-gps-black">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Your Gateway to Global Real Estate" 
            subtitle="Whether you're showcasing, investing, or partnering — GPS 2026 is your platform."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link 
                  to={feature.link}
                  className="group block bg-gps-gray-dark border border-white/5 p-10 hover:border-gps-gold/30 transition-all duration-300 h-full"
                >
                  <feature.icon className="w-12 h-12 text-gps-gold mb-6" />
                  <h3 className="font-serif text-2xl text-white group-hover:text-gps-gold transition-colors mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed mb-6">{feature.description}</p>
                  <span className="text-gps-gold text-sm uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Countdown / Highlights */}
      <section className="py-24 bg-gps-black-rich">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gps-gold text-xs uppercase tracking-[0.3em] mb-4">Mark Your Calendar</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
                August 15-17, 2026
                <span className="block text-2xl text-white/50 font-light mt-2">Orlando, Florida</span>
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Three days of unparalleled access to global real estate opportunities, exclusive networking, 
                and industry-leading insights. VIP preview night on August 14th.
              </p>
              <div className="flex flex-wrap gap-4">
                <CTAButton href="/visitors" icon>Register Interest</CTAButton>
                <CTAButton href="/about" variant="outline">Learn More</CTAButton>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gps-gray-dark border border-white/5 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-5 h-5 text-gps-gold" />
                <span className="text-white/40 uppercase tracking-widest text-sm">Event Highlights</span>
              </div>
              <div className="space-y-4">
                {upcomingHighlights.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                    <div>
                      <span className="text-gps-gold font-medium">{item.date}</span>
                      <span className="text-white ml-4">{item.event}</span>
                    </div>
                    <span className="text-xs uppercase tracking-wider text-white/30 bg-white/5 px-3 py-1">
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial Preview */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <FadeInSection delay={0.1}>
            <p className="text-gps-gold text-xs uppercase tracking-[0.3em] mb-8">What People Say</p>
            <blockquote className="font-serif text-2xl md:text-3xl text-white/90 italic leading-relaxed mb-8">
              "GPS provided unparalleled access to serious investors. We closed three major deals directly from the floor. 
              The quality of attendees is unlike any other event in the industry."
            </blockquote>
            <div className="text-white/50">
              <span className="font-medium text-white">James Chen</span>
              <span className="mx-2">•</span>
              <span>Head of Sales, Pacific Developments</span>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Final CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-20 bg-gps-gold"
      >
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-serif text-black mb-4">Ready to Be Part of GPS 2026?</h3>
          <p className="text-black/70 mb-8 max-w-xl mx-auto">
            Whether you're looking to exhibit, attend, or partner — we'd love to hear from you.
          </p>
          <CTAButton href="/contact" variant="secondary" size="lg">
            Get in Touch
          </CTAButton>
        </div>
      </motion.section>
    </>
  );
}
