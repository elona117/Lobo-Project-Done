import React from 'react';
import { Link } from 'react-router-dom';
import { Hexagon, Mail, MapPin, Phone, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-lobo-navy text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <Hexagon className="w-8 h-8 text-lobo-accent fill-lobo-accent" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-none">LOBO</span>
                <span className="text-[10px] font-bold tracking-widest text-slate-500 leading-none">HIVE</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              Leveraging Opportunities Beyond Oceans. We deliver practical digital solutions and strategic consulting to scale impact.
            </p>
            <div className="flex gap-4">
              <a href="https://ng.linkedin.com/in/lobo-innovationhive-585066393" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 bg-slate-800 rounded-full hover:bg-lobo-accent hover:text-white transition-all duration-300"><Linkedin size={18} /></a>
              <a href="https://x.com/LOBOINHIVE" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="p-2 bg-slate-800 rounded-full hover:bg-lobo-accent hover:text-white transition-all duration-300"><Twitter size={18} /></a>
              <a href="https://www.facebook.com/profile.php?id=61584205393861" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 bg-slate-800 rounded-full hover:bg-lobo-accent hover:text-white transition-all duration-300"><Facebook size={18} /></a>
              <a href="https://www.instagram.com/loboinnovationhive/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 bg-slate-800 rounded-full hover:bg-lobo-accent hover:text-white transition-all duration-300"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-lobo-accent transition-colors text-sm">About Us</Link></li>
              <li><Link to="/projects" className="hover:text-lobo-accent transition-colors text-sm">Case Studies</Link></li>
              <li><Link to="/contact" className="hover:text-lobo-accent transition-colors text-sm">Contact</Link></li>
              <li><a href="#" className="hover:text-lobo-accent transition-colors text-sm">Careers</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Expertise</h4>
            <ul className="space-y-3">
              <li><Link to="/services#it-consulting" className="hover:text-lobo-accent transition-colors text-sm">IT Consulting</Link></li>
              <li><Link to="/services#dev-consulting" className="hover:text-lobo-accent transition-colors text-sm">Development Consulting</Link></li>
              <li><Link to="/services#communication" className="hover:text-lobo-accent transition-colors text-sm">Branding & Comms</Link></li>
              <li><Link to="/services#training" className="hover:text-lobo-accent transition-colors text-sm">Capacity Building</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-lobo-accent shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400">Innovation Hub, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-lobo-accent shrink-0" />
                <span className="text-sm text-slate-400">davidbulus117@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-lobo-accent shrink-0" />
                <span className="text-sm text-slate-400">+254 700 000 000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Lobo Innovation Hive. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;