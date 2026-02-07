import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, Instagram, Twitter } from 'lucide-react';
import { useState } from 'react';
import ChatWidget from '../components/ChatWidget';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Exhibit', path: '/exhibit' },
    { name: 'Sponsorship', path: '/sponsorship' },
    { name: 'Visitors', path: '/visitors' },
    { name: 'News', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-gps-black text-gps-white font-sans selection:bg-gps-gold selection:text-black">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isHome ? 'bg-black/80 backdrop-blur-md' : 'bg-gps-black border-b border-white/10'}`}>
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <span className="font-serif text-3xl font-bold text-gps-gold tracking-widest group-hover:text-white transition-colors">GPS</span>
            <span className="hidden lg:block text-xs uppercase tracking-[0.2em] text-white/80 mt-1 border-l border-white/20 pl-3">Global Property Showcase</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="text-sm uppercase tracking-widest hover:text-gps-gold transition-colors font-medium relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-0.5 after:bg-gps-gold after:transition-all hover:after:w-full"
              >
                {link.name}
              </Link>
            ))}
            <button className="px-6 py-2 border border-gps-gold text-gps-gold hover:bg-gps-gold hover:text-black transition-all uppercase tracking-wider text-xs font-bold">
              VIP Login
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black pt-24 px-6 lg:hidden">
          <div className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-gps-gold"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-0">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-20 mt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl text-gps-gold mb-6">GLOBAL PROPERTY SHOWCASE</h3>
            <p className="text-white/60 max-w-md leading-relaxed">
              The world's premier real estate exhibition connecting visionary developers with global capital. 
              <br/>Orlando, FL • August 2026
            </p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-white/40 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/exhibit" className="hover:text-gps-gold">For Exhibitors</Link></li>
              <li><Link to="/visitors" className="hover:text-gps-gold">For Investors</Link></li>
              <li><Link to="/media" className="hover:text-gps-gold">Media Kit</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-white/40 mb-6">Contact</h4>
            <ul className="space-y-4 text-white/80">
              <li>info@globalpropertyshowcase.com</li>
              <li>+1 (407) 555-0123</li>
              <li className="flex gap-4 mt-6">
                <a href="#" className="text-white/60 hover:text-gps-gold transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/60 hover:text-gps-gold transition-colors" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/60 hover:text-gps-gold transition-colors" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 mt-16 pt-8 text-center text-white/20 text-xs uppercase tracking-wider">
          © 2026 Global Property Showcase. All Rights Reserved.
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}
