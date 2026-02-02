import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '../lib/utils';
import { NAV_LINKS } from '../constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out px-6 py-4",
        isScrolled 
          ? "bg-primary/95 backdrop-blur-md shadow-lg py-3" 
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex flex-col items-center group">
          <span className={cn(
            "text-2xl font-serif font-bold tracking-widest uppercase transition-colors",
            isScrolled ? "text-secondary" : "text-white"
          )}>
            Palm Beach
          </span>
          <span className={cn(
            "text-[10px] tracking-[0.3em] font-light transition-colors",
            isScrolled ? "text-white/80" : "text-white/80"
          )}>
            RESORT
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm uppercase tracking-wider font-medium hover:text-highlight transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-highlight after:transition-all after:duration-300 hover:after:w-full",
                isScrolled ? "text-white" : "text-white"
              )}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href="tel:+919876543210" 
            className={cn(
              "flex items-center space-x-2 text-sm font-medium transition-colors",
              isScrolled ? "text-secondary" : "text-white"
            )}
          >
             <Phone size={16} />
             <span>Call Us</span>
          </a>
          <button className="bg-highlight text-white px-6 py-2.5 text-sm uppercase tracking-widest hover:bg-highlight/90 transition-transform transform hover:scale-105 shadow-lg">
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 bg-primary z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 lg:hidden",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
         {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-2xl font-serif text-secondary hover:text-highlight transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-highlight text-white px-8 py-3 text-lg uppercase tracking-widest mt-8">
            Book Now
          </button>
      </div>
    </nav>
  );
};

export default Navbar;
