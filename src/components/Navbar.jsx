import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-primary/95 text-white py-4 backdrop-blur-sm'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src="./logo.png" alt="School Logo" className="h-12 md:h-16 w-auto object-contain" />
            <div className="flex flex-col hidden sm:flex">
              <span className={`font-bold font-heading text-lg md:text-xl leading-tight tracking-wide ${isScrolled ? 'text-primary' : 'text-white'}`}>
                MOUNT SUMMER
              </span>
              <span className={`font-semibold text-[10px] md:text-xs tracking-widest uppercase ${isScrolled ? 'text-slate-600' : 'text-slate-300'}`}>
                Convent School
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium text-sm uppercase tracking-wide hover:text-secondary transition-colors ${
                  location.pathname === link.path 
                    ? 'text-secondary font-bold' 
                    : isScrolled ? 'text-slate-700' : 'text-slate-100'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/admissions" 
              className={`px-5 py-2 rounded-full font-bold transition-transform hover:scale-105 ${
                isScrolled ? 'bg-primary text-white hover:bg-primary-dark' : 'bg-secondary text-primary hover:bg-secondary-light'
              }`}
            >
              Apply Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className={isScrolled ? 'text-slate-900' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
        <nav className="flex flex-col py-4 px-6 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-medium text-lg border-b border-slate-100 pb-2 ${
                location.pathname === link.path ? 'text-primary font-bold' : 'text-slate-700'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/admissions" 
            className="bg-primary text-white text-center py-3 rounded-md font-bold mt-2"
          >
            Apply for Admission
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
