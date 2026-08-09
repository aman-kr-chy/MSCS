import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const VisitorBadge = () => {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    // Changed the storage key so it completely resets the buggy 1200+ number back to 0
    const currentCount = parseInt(localStorage.getItem('ms_visitors_real') || '0', 10);
    const newCount = currentCount + 1;
    localStorage.setItem('ms_visitors_real', newCount.toString());
    
    animateCount(newCount);
  }, []);

  const animateCount = (target) => {
    let start = 0;
    const duration = 1000; // 1 second for snappy animation
    const interval = 30;
    const steps = duration / interval;
    const increment = Math.max(1, Math.ceil(target / steps));

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, interval);
  };

  return (
    <div className="flex h-5 items-center rounded overflow-hidden shadow-sm text-[11px] tracking-wide font-sans font-medium" style={{ textShadow: "0 1px 0 rgba(1,1,1,0.3)" }}>
      <div className="bg-[#555] text-white px-2 flex items-center h-full">
        visitors
      </div>
      <div className="bg-[#f97316] text-white px-2 flex items-center h-full font-bold">
        {count}
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t-4 border-accent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          {/* About */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <img src="./logo.png" alt="School Logo" className="h-20 w-auto object-contain bg-white rounded-2xl p-2 shadow-soft" />
              <div className="flex flex-col gap-1.5 border-l-2 border-slate-700 pl-4 py-1">
                <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                  <img src="/eye.png" alt="Eye Symbol" className="w-10 h-auto opacity-90" style={{ filter: 'grayscale(100%) invert(100%) contrast(500%)', mixBlendMode: 'screen' }} />
                  <span>Total Visitors</span>
                </div>
                <VisitorBadge />
              </div>
            </div>
            <p className="mb-8 leading-relaxed text-sm text-slate-400">
              Nurturing minds, building character, and empowering the next generation of leaders through quality education and holistic development.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/mountsummerconventschool/photos" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all hover:scale-110 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all hover:scale-110 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-all hover:scale-110 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.17 1 12 1 12s0 3.83.46 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.83 23 12 23 12s0-3.83-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-white mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link to="/about" className="hover:text-accent transition-colors flex items-center gap-2"><span className="text-secondary-light">›</span> About Us</Link></li>
              <li><Link to="/academics" className="hover:text-accent transition-colors flex items-center gap-2"><span className="text-secondary-light">›</span> Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-accent transition-colors flex items-center gap-2"><span className="text-secondary-light">›</span> Admissions</Link></li>
              <li><Link to="/gallery" className="hover:text-accent transition-colors flex items-center gap-2"><span className="text-secondary-light">›</span> Photo Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors flex items-center gap-2"><span className="text-secondary-light">›</span> Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-white mb-6 relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="text-secondary-light shrink-0 mt-0.5" size={18} />
                <span className="text-slate-400">Polo field road, K.M tank,<br/>Laheria Sarai, Darbhanga - 846001</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-secondary-light shrink-0" size={18} />
                <span className="text-slate-400">(+91) 9334391034</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-secondary-light shrink-0" size={18} />
                <a href="mailto:mountsummerconvent2012@gmail.com" className="text-slate-400 hover:text-accent transition-colors break-all">mountsummerconvent2012@gmail.com</a>
              </li>
            </ul>
          </div>


        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col justify-center items-center gap-4 text-xs text-slate-500 text-center">
          <p>&copy; {new Date().getFullYear()} Mount Summer Convent School. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
          <p className="text-accent font-bold text-sm sm:text-base mt-2">
            Designed And Developed By Aman Kumar (Contact: <a href="mailto:amankumar.web.pc@gmail.com" className="underline hover:text-white transition-colors">amankumar.web.pc@gmail.com</a>)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
