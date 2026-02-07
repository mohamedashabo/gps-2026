import { Download, Mail, Phone, Calendar, ExternalLink } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CTAButton from '../components/CTAButton';
import FadeInSection from '../components/FadeInSection';

const Media = () => {
  const pressReleases = [
    {
      date: 'January 15, 2026',
      title: 'GPS 2026 Announces Rolls-Royce as Title Partner',
      excerpt: 'The luxury automotive brand joins as headline sponsor for the premier real estate exhibition.',
    },
    {
      date: 'December 20, 2025',
      title: 'Global Property Showcase Returns to Orlando',
      excerpt: 'After unprecedented success, GPS confirms Orlando Convention Center for August 2026.',
    },
    {
      date: 'November 5, 2025',
      title: 'GPS 2026 Opens Exhibitor Applications',
      excerpt: 'Early-bird rates now available for developers seeking premium floor positions.',
    },
  ];

  const mediaKitItems = [
    { name: 'GPS 2026 Logo Pack', format: 'ZIP', size: '2.4 MB' },
    { name: 'Brand Guidelines', format: 'PDF', size: '4.1 MB' },
    { name: 'Event Fact Sheet', format: 'PDF', size: '850 KB' },
    { name: 'Press Photos (Hi-Res)', format: 'ZIP', size: '45 MB' },
    { name: 'Executive Bios', format: 'PDF', size: '1.2 MB' },
  ];

  return (
    <div>
      <PageHero 
        title="Press & Media" 
        subtitle="Resources for journalists, bloggers, and media partners covering GPS 2026."
      />

      {/* Press Releases */}
      <section className="py-20 bg-gps-black">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Press Releases" 
            subtitle="The latest announcements from Global Property Showcase."
            align="left"
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="space-y-6">
            {pressReleases.map((release, i) => (
              <div 
                key={i} 
                className="bg-gps-gray-dark border border-white/5 p-8 hover:border-gps-gold/30 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 text-white/40 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {release.date}
                </div>
                <h3 className="font-serif text-2xl text-white group-hover:text-gps-gold transition-colors mb-3">
                  {release.title}
                </h3>
                <p className="text-white/60 mb-4">{release.excerpt}</p>
                <span className="text-gps-gold text-sm uppercase tracking-widest flex items-center gap-2">
                  Read Full Release <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            ))}
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Media Kit */}
      <section className="py-20 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <FadeInSection>
          <SectionHeader 
            title="Media Kit" 
            subtitle="Download official brand assets, logos, and press materials."
          />
          </FadeInSection>
          <FadeInSection delay={0.1}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {mediaKitItems.map((item, i) => (
              <div 
                key={i}
                className="bg-gps-gray-dark border border-white/10 p-6 flex items-center justify-between hover:border-gps-gold/30 transition-colors cursor-pointer group"
              >
                <div>
                  <h4 className="text-white group-hover:text-gps-gold transition-colors mb-1">{item.name}</h4>
                  <p className="text-white/40 text-sm">{item.format} • {item.size}</p>
                </div>
                <Download className="w-5 h-5 text-gps-gold" />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <CTAButton variant="outline">
              Download Complete Media Kit
            </CTAButton>
          </div>
          </FadeInSection>
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-20 bg-gps-black-rich border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <SectionHeader 
              title="Press Contact" 
              subtitle="For media inquiries, interviews, and press accreditation."
            />
            <div className="bg-gps-gray-dark border border-gps-gold/20 p-10 mt-8">
              <h4 className="font-serif text-xl text-gps-gold mb-6">Media Relations Team</h4>
              <div className="space-y-4 text-white/80">
                <p className="flex items-center justify-center gap-3">
                  <Mail className="w-5 h-5 text-gps-gold" />
                  press@globalpropertyshowcase.com
                </p>
                <p className="flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5 text-gps-gold" />
                  +1 (407) 555-0199
                </p>
              </div>
              <div className="border-t border-white/10 mt-8 pt-8">
                <p className="text-white/50 text-sm">
                  Media accreditation for GPS 2026 will open in May 2026.<br/>
                  Register your interest to receive priority notification.
                </p>
                <CTAButton href="/contact" variant="primary" className="mt-6">
                  Register Media Interest
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-20 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Event Gallery" 
            subtitle="Preview imagery from past GPS events and venue preparations."
          />

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {['All', 'Venue', 'Exhibitions', 'VIP Events', 'Awards', 'Networking'].map((cat, i) => (
              <button
                key={i}
                className={`px-5 py-2 text-xs uppercase tracking-widest transition-colors ${
                  i === 0
                    ? 'bg-gps-gold text-black'
                    : 'border border-white/20 text-white/50 hover:border-gps-gold hover:text-gps-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Main Hall', gradient: 'from-blue-900/40 to-purple-900/40' },
              { label: 'VIP Lounge', gradient: 'from-gps-gold/20 to-amber-900/30' },
              { label: 'Networking', gradient: 'from-emerald-900/40 to-teal-900/40' },
              { label: 'Awards Night', gradient: 'from-rose-900/40 to-pink-900/40' },
              { label: 'Opening Ceremony', gradient: 'from-indigo-900/40 to-blue-900/40' },
              { label: 'Exhibition', gradient: 'from-slate-800/40 to-gray-900/40' },
              { label: 'Press Room', gradient: 'from-red-900/40 to-orange-900/40' },
              { label: 'Gala Dinner', gradient: 'from-violet-900/40 to-purple-900/40' },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden bg-gps-gray-dark border border-white/5 cursor-pointer hover:border-gps-gold/30 transition-all duration-300"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-all duration-500 group-hover:scale-110`} />
                
                {/* Grid Pattern Overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: 'radial-gradient(circle, #C2A769 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />

                {/* Icon Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-gps-gold/50 transition-all duration-300">
                    <span className="text-2xl">📷</span>
                  </div>
                </div>

                {/* Label Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-gps-gold text-xs uppercase tracking-widest">{item.label}</span>
                </div>

                {/* Play Button on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-gps-gold rounded-full flex items-center justify-center">
                    <span className="text-black text-lg ml-1">▶</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Gallery Stats */}
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="font-serif text-3xl text-gps-gold">500+</div>
              <div className="text-white/50 text-xs uppercase tracking-wider mt-1">Photos</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-3xl text-gps-gold">45</div>
              <div className="text-white/50 text-xs uppercase tracking-wider mt-1">Videos</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-3xl text-gps-gold">2026</div>
              <div className="text-white/50 text-xs uppercase tracking-wider mt-1">Event</div>
            </div>
          </div>

          <p className="text-center text-white/40 text-sm mt-8">
            Full event gallery will be available during GPS 2026 • August 15-17, 2026
          </p>
        </div>
      </section>
    </div>
  );
};

export default Media;
