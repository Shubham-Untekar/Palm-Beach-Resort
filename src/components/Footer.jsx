import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary pt-20 pb-10 border-t border-white/10 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0">
           <div className="text-center md:text-left">
              <h3 className="text-2xl font-serif font-bold uppercase tracking-widest text-secondary">Palm Beach</h3>
              <p className="text-[10px] tracking-[0.4em] uppercase opacity-70">Resort & Spa</p>
           </div>
           
           <div className="flex space-x-8 text-sm uppercase tracking-wider font-light">
             <a href="#about" className="hover:text-highlight transition-colors">About</a>
             <a href="#accommodation" className="hover:text-highlight transition-colors">Rooms</a>
             <a href="#gallery" className="hover:text-highlight transition-colors">Gallery</a>
             <a href="#events" className="hover:text-highlight transition-colors">Events</a>
           </div>

           <div className="flex space-x-4">
              {/* Social Icons Placeholder */}
              {['FB', 'IG', 'TW'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-highlight hover:border-highlight transition-all">
                      <span className="text-xs font-bold">{social}</span>
                  </a>
              ))}
           </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/40 text-xs tracking-wider">
           &copy; {new Date().getFullYear()} Palm Beach Resort. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
