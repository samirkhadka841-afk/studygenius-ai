import { useState, useEffect, useRef, useCallback } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigate, currentPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-panel shadow-2xl shadow-indigo-500/10' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => scrollTo('#home')} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Study<span className="gradient-text">Genius</span>
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map(n => (
              <button key={n.id} onClick={() => scrollTo(n.href)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === n.id ? 'text-indigo-400 bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                {n.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button onClick={() => onNavigate('auth', 'login')} className="glass-btn-secondary text-sm">Sign In</button>
            <button onClick={() => onNavigate('auth', 'signup')} className="glass-btn text-sm">Get Started</button>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-gray-300 hover:text-white">
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden glass-panel mx-4 mb-4 rounded-2xl p-4 animate-slide-up">
          {NAV_ITEMS.map(n => (
            <button key={n.id} onClick={() => scrollTo(n.href)} className="w-full text-left px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
              {n.label}
            </button>
          ))}
          <div className="flex gap-2 mt-2 pt-2 border-t border-white/10">
            <button onClick={() => { onNavigate('auth', 'login'); setMobileOpen(false); }} className="flex-1 glass-btn-secondary text-sm">Sign In</button>
            <button onClick={() => { onNavigate('auth', 'signup'); setMobileOpen(false); }} className="flex-1 glass-btn text-sm">Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
}
