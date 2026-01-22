import React, { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { SECTION_ID } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    scrolled ? 'bg-red-700/95 backdrop-blur-md shadow-md py-3' : 'bg-red-700/90 py-4'
  }`;

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div 
          className="flex items-center space-x-2 cursor-pointer" 
          onClick={() => scrollTo(SECTION_ID.HOME)}
        >
          <div className="bg-yellow-400 p-2 rounded-lg text-red-700 transform rotate-3">
            <UtensilsCrossed size={24} strokeWidth={3} />
          </div>
          <span className="text-2xl font-bold font-cursive text-yellow-300 tracking-wide text-outline">
            Mie Ngangeni
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {[
            { label: 'Beranda', id: SECTION_ID.HOME },
            { label: 'Menu Favorit', id: SECTION_ID.MENU },
            { label: 'Tentang Kami', id: SECTION_ID.ABOUT },
            { label: 'Lokasi', id: SECTION_ID.LOCATION },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="font-medium text-white hover:text-yellow-300 transition-colors uppercase text-sm tracking-wider"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white hover:text-yellow-300 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-red-800 shadow-xl border-t border-red-700 py-4 flex flex-col items-center space-y-4 animate-fadeIn">
          {[
             { label: 'Beranda', id: SECTION_ID.HOME },
             { label: 'Menu Favorit', id: SECTION_ID.MENU },
             { label: 'Tentang Kami', id: SECTION_ID.ABOUT },
             { label: 'Lokasi', id: SECTION_ID.LOCATION },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-white font-medium py-2 w-full text-center hover:bg-red-700 hover:text-yellow-300 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;