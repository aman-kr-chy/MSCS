import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="./logo.png" alt="School Logo" className="h-16 w-auto object-contain bg-white rounded-full p-1" />
            </div>
            <p className="mb-6 leading-relaxed">
              Nurturing minds, building character, and empowering the next generation of leaders through quality education and holistic development.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/mountsummerconventschool/photos" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.17 1 12 1 12s0 3.83.46 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.83 23 12 23 12s0-3.83-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-white mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/about" className="hover:text-secondary transition-colors flex items-center gap-2"><span className="text-secondary">›</span> About Us</Link></li>
              <li><Link to="/academics" className="hover:text-secondary transition-colors flex items-center gap-2"><span className="text-secondary">›</span> Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-secondary transition-colors flex items-center gap-2"><span className="text-secondary">›</span> Admissions</Link></li>
              <li><Link to="/gallery" className="hover:text-secondary transition-colors flex items-center gap-2"><span className="text-secondary">›</span> Photo Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-secondary transition-colors flex items-center gap-2"><span className="text-secondary">›</span> Contact Us</Link></li>
            </ul>
          </div>



          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-white mb-6 relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-secondary rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 items-start">
                <MapPin className="text-secondary shrink-0 mt-1" size={20} />
                <span>Polo field road, K.M tank, Laheria Sarai, Darbhanga - 846001</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-secondary shrink-0" size={20} />
                <span>(+91) 9334391034</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-secondary shrink-0" size={20} />
                <a href="mailto:mountsummerconvent2012@gmail.com" className="hover:text-secondary transition-colors break-all">mountsummerconvent2012@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex justify-center items-center text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Mount Summer Convent School. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
