import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hexagon, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <nav 
        className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${
          scrolled 
            ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-slate-200/50 py-3 lg:py-4' 
            : 'bg-transparent py-5 lg:py-8'
        }`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:bg-lobo-accent focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:z-[60]">
          Skip to main content
        </a>

        <div className="container mx-auto px-5 md:px-8 max-w-7xl flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group relative z-50 focus:outline-none" aria-label="Lobo Innovation Hive Home">
            <div className="relative">
               <Hexagon className={`w-9 h-9 lg:w-10 lg:h-10 text-lobo-navy fill-lobo-navy transform group-hover:rotate-180 transition-transform duration-700 ease-in-out`} />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-lobo-accent rounded-full animate-pulse"></div>
               </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-extrabold tracking-tighter leading-none text-lobo-navy">
                LOBO
              </span>
              <span className="text-[10px] lg:text-[11px] font-bold tracking-[0.2em] uppercase leading-none text-lobo-accent mt-0.5">
                Innovation
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            <div className={`flex items-center p-1.5 rounded-full transition-all duration-300 ${
              scrolled 
                ? 'bg-slate-100/80 border border-slate-200 shadow-inner' 
                : 'bg-white/70 backdrop-blur-md border border-white/60 shadow-sm'
            }`}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-lobo-accent ${
                    location.pathname === link.path 
                      ? 'text-lobo-navy bg-white shadow-sm ring-1 ring-black/5' 
                      : 'text-slate-600 hover:text-lobo-navy hover:bg-white/50'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                </Link>
              ))}
            </div>
            
            <Link to="/contact">
              <button className="bg-lobo-navy text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 group active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lobo-navy">
                Let's Talk
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Mobile Toggle - Styled Pill */}
          <button 
            className="md:hidden flex items-center gap-2.5 bg-lobo-navy text-white pl-5 pr-4 py-2.5 rounded-full shadow-lg hover:bg-slate-800 transition-all active:scale-95 z-50 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lobo-navy"
            onClick={() => setIsOpen(true)}
            aria-label="Open Menu"
            aria-expanded={isOpen}
          >
            <span className="text-xs font-bold uppercase tracking-widest">Menu</span>
            <div className="w-6 h-6 flex flex-col justify-center items-end gap-[5px]">
                <span className="w-full h-0.5 bg-white rounded-full group-hover:w-4 transition-all duration-300"></span>
                <span className="w-4 h-0.5 bg-white rounded-full group-hover:w-full transition-all duration-300"></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`fixed inset-0 z-[100] md:hidden transition-all duration-500 ${isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsOpen(false)}
        />

        {/* Side Drawer */}
        <div 
          className={`absolute top-0 right-0 h-full w-[85%] max-w-[400px] bg-lobo-navy shadow-2xl transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col border-l border-white/5 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {/* Drawer Header */}
          <div className="flex justify-between items-center px-8 py-8 border-b border-white/5 bg-lobo-navy shrink-0">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Navigation</span>
            <button 
              onClick={() => setIsOpen(false)}
              className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-lobo-accent hover:text-white hover:rotate-90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 group"
              aria-label="Close Menu"
            >
              <X size={24} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Drawer Content - Scrollable area */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden py-10 px-8 flex flex-col justify-between">
            {/* Navigation Links */}
            <nav className="space-y-6">
              {navLinks.map((link, idx) => (
                <div key={link.name} className="overflow-hidden">
                   <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`group flex items-center justify-between text-3xl font-bold text-white/90 hover:text-lobo-accent transition-colors duration-300 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                    style={{ transitionDelay: `${100 + idx * 75}ms`, transitionDuration: '600ms', transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                  >
                    <span>{link.name}</span>
                    <ArrowRight size={24} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-lobo-accent" />
                  </Link>
                </div>
              ))}
            </nav>

            {/* Footer Info in Drawer */}
            <div className={`space-y-8 transition-opacity duration-700 delay-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
               <div className="space-y-5 pt-8 border-t border-white/10">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Get in Touch</h4>
                  
                  <a href="mailto:davidbulus117@gmail.com" className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-lobo-accent group-hover:text-white transition-all duration-300 border border-white/5 group-hover:border-lobo-accent">
                      <Mail size={16} />
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Email</span>
                      <span className="text-sm font-medium">davidbulus117@gmail.com</span>
                    </div>
                  </a>
                  
                  <a href="tel:+254700000000" className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-lobo-accent group-hover:text-white transition-all duration-300 border border-white/5 group-hover:border-lobo-accent">
                      <Phone size={16} />
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500 font-bold uppercase tracking-wider mb-0.5">Phone</span>
                      <span className="text-sm font-medium">+254 700 000 000</span>
                    </div>
                  </a>
               </div>

               <Link to="/contact" onClick={() => setIsOpen(false)} className="block">
                 <button className="w-full bg-gradient-to-r from-lobo-accent to-lobo-gold text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-900/20 active:scale-95 transition-all flex justify-center items-center gap-2 group hover:shadow-amber-500/20">
                   Start a Project 
                   <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                 </button>
               </Link>
            </div>
          </div>
          
          {/* Decorative Background Blob */}
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-lobo-accent/10 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none"></div>
        </div>
      </div>
    </>
  );
};

export default Navbar;