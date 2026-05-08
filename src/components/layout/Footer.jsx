import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30 group-hover:rotate-12 transition-transform">
                <Heart size={24} fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none tracking-tight">GLOBAL CARE</span>
                <span className="text-[10px] font-medium tracking-[0.2em] text-primary">FOUNDATION</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              We are dedicated to improving the lives of underserved communities through education, healthcare, and sustainable livelihood programs.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-light flex items-center justify-center hover:bg-primary transition-colors text-slate-300 hover:text-white">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-light flex items-center justify-center hover:bg-primary transition-colors text-slate-300 hover:text-white">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-light flex items-center justify-center hover:bg-primary transition-colors text-slate-300 hover:text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-light flex items-center justify-center hover:bg-primary transition-colors text-slate-300 hover:text-white">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              Quick Links
            </h4>
            <ul className="space-y-4">
              {['About Us', 'Our Events', 'Success Stories', 'Gallery', 'Volunteer', 'Donate'].map((link) => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase().replace(' ', '-')}`} className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-primary rounded-full"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin size={20} className="text-primary shrink-0" />
                <span className="text-sm">123 Charity Lane, NGO Plaza,<br />Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone size={20} className="text-primary shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail size={20} className="text-primary shrink-0" />
                <span className="text-sm">info@globalcare.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-primary rounded-full"></span>
              Newsletter
            </h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe to get updates on our latest drives and impact stories.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-navy-light border border-slate-700 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-primary transition-colors pr-12"
              />
              <button className="absolute right-2 top-2 bottom-2 w-9 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-primary-dark transition-colors">
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Global Care Foundation. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
            <a href="#" className="hover:text-primary">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
