import React from 'react';
import { SECTION_ID } from '../types';
import { MapPin, Phone, Instagram, Clock } from 'lucide-react';
import { WA_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id={SECTION_ID.LOCATION} className="bg-stone-900 text-stone-300 pt-20 pb-10 border-t-8 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-yellow-400 font-cursive">Mie Ngangeni</h3>
            <p className="text-sm leading-relaxed max-w-xs text-stone-400">
              Tempat makan mie ayam dan bakso favorit keluarga. Rasa yang tak pernah berubah, selalu bikin kangen untuk kembali.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/mienganeni.kemlagi?igsh=ejBjOHh4ZzJlbWw4" target="_blank" rel="noopener noreferrer" className="bg-stone-800 p-2 rounded-lg hover:bg-pink-600 hover:text-white transition-all"><Instagram size={20} /></a>
              <a href="https://www.tiktok.com/@ngangeni.kemlagi?_r=1&_t=ZS-949ees0lYeL" target="_blank" rel="noopener noreferrer" className="bg-stone-800 p-2 rounded-lg hover:bg-black hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5v3a3 3 0 0 1-3-3v8a4 4 0 0 1-4-4z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider border-b border-stone-700 pb-2 inline-block">Kontak & Jam Buka</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 group">
                <MapPin className="text-red-500 flex-shrink-0 mt-1 group-hover:text-yellow-400 transition-colors" size={20} />
                <span className="text-sm group-hover:text-white transition-colors">
                  Jl. Raya Kemlagi, Kemlagi Lor, Kemlagi, Kec. Kemlagi, Kabupaten Mojokerto, Jawa Timur 61353
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone className="text-red-500 flex-shrink-0 group-hover:text-yellow-400 transition-colors" size={20} />
                <a href={`https://wa.me/${WA_NUMBER}`} className="text-sm group-hover:text-white transition-colors">
                  +{WA_NUMBER}
                </a>
              </div>
              <div className="flex items-start space-x-3 group">
                <Clock className="text-red-500 flex-shrink-0 mt-1 group-hover:text-yellow-400 transition-colors" size={20} />
                <div className="text-sm group-hover:text-white transition-colors">
                  <p>Senin - Minggu: 09:30 - 21:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed Placeholder */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider border-b border-stone-700 pb-2 inline-block">Lokasi Kami</h4>
            <div className="w-full h-40 bg-stone-800 rounded-xl overflow-hidden relative group border border-stone-700">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80"
                alt="Map Preview"
                className="w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity"
              />
              <a
                href="https://share.google/Gi5EK513Ap27Uf931"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center"
              >
                <MapPin size={32} className="mb-2 text-red-500 animate-bounce" />
                <span className="font-bold bg-black/70 px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors">Buka Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 text-center text-sm text-stone-600 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Warung Mie Ngangeni.</p>
          <p className="mt-2 md:mt-0">Rasanya Bikin Kangen.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;