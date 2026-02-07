import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import FadeInSection from '../components/FadeInSection';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Event Venue',
      lines: ['Orange County Convention Center', 'Orlando, FL 32819', 'United States'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      lines: ['General: info@gps-2026.com', 'Sales: exhibit@gps-2026.com', 'Press: media@gps-2026.com'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      lines: ['+1 (407) 555-0123', '+44 (0) 20 7946 0958', 'Mon-Fri, 9am-6pm EST'],
    },
    {
      icon: Clock,
      title: 'Event Dates',
      lines: ['August 15-17, 2026', 'VIP Preview: August 14', 'Gala: August 16 Evening'],
    },
  ];

  return (
    <div>
      <PageHero 
        title="Get In Touch" 
        subtitle="Our team is here to assist you with exhibition, sponsorship, or visitor inquiries."
      />

      {/* Contact Grid */}
      <section className="py-20 bg-gps-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-14 h-14 border border-gps-gold/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <info.icon className="w-6 h-6 text-gps-gold" />
                </div>
                <h4 className="text-gps-gold font-serif text-lg uppercase tracking-wider mb-4">{info.title}</h4>
                {info.lines.map((line, j) => (
                  <p key={j} className="text-white/70 text-sm leading-relaxed">{line}</p>
                ))}
              </div>
            ))}
          </div>
          </FadeInSection>

          {/* Form and Map */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <FadeInSection>
            <div className="bg-gps-gray-dark border border-white/5 p-8 md:p-12">
              <h3 className="font-serif text-2xl text-gps-gold mb-2">Send Us a Message</h3>
              <p className="text-white/50 mb-8">We typically respond within 24-48 business hours.</p>
              <ContactForm />
            </div>
            </FadeInSection>

            {/* Map Placeholder + Office Hours */}
            <FadeInSection delay={0.2}>
            <div className="space-y-8">
              {/* Map */}
              <div className="aspect-video bg-gps-gray-dark border border-white/5 relative overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3518.3459235871234!2d-81.4709159!3d28.4338456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e77f9a9f6e7c8f%3A0x9c5e8e8e8e8e8e8e!2sOrange+County+Convention+Center!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Orange County Convention Center - GPS 2026 Venue"
                  className="hover:grayscale-0 hover:invert-0 transition-all duration-500"
                />
                {/* Map Overlay with Location Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gps-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-white font-medium text-sm">Orange County Convention Center</h5>
                      <p className="text-white/60 text-xs mt-0.5">9800 International Drive, Orlando, FL 32819</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gps-gold p-6 text-center">
                  <h5 className="text-black font-bold uppercase text-sm tracking-wider mb-2">For Exhibitors</h5>
                  <p className="text-black/70 text-xs mb-3">Booth inquiries & floor plans</p>
                  <a href="mailto:exhibit@gps-2026.com" className="text-black underline text-sm">exhibit@gps-2026.com</a>
                </div>
                <div className="bg-white p-6 text-center">
                  <h5 className="text-black font-bold uppercase text-sm tracking-wider mb-2">For Sponsors</h5>
                  <p className="text-black/70 text-xs mb-3">Partnership opportunities</p>
                  <a href="mailto:partners@gps-2026.com" className="text-black underline text-sm">partners@gps-2026.com</a>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-gps-gray-dark border border-white/5 p-6">
                <h4 className="text-gps-gold font-serif text-lg mb-4">Follow the Journey</h4>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: 'LinkedIn', handle: '/gps-2026' },
                    { name: 'Instagram', handle: '@gps2026' },
                    { name: 'X', handle: '@GPS_2026' },
                    { name: 'Facebook', handle: '/GlobalPropertyShowcase' },
                  ].map((social, i) => (
                    <a 
                      key={i}
                      href="#"
                      className="flex-1 min-w-[120px] bg-black p-4 text-center hover:bg-gps-gold/10 transition-colors group"
                    >
                      <span className="text-white group-hover:text-gps-gold transition-colors text-sm font-medium block">{social.name}</span>
                      <span className="text-white/40 text-xs">{social.handle}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <h3 className="font-serif text-2xl text-white mb-4">Have Questions?</h3>
          <p className="text-white/60 mb-8">
            Check our frequently asked questions for quick answers about exhibiting, visiting, and sponsorship.
          </p>
          <button className="px-8 py-3 border border-white/20 text-white uppercase tracking-widest text-sm hover:border-gps-gold hover:text-gps-gold transition-colors">
            View FAQ
          </button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
