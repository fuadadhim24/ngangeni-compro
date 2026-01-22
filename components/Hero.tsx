import React from 'react';
import { SECTION_ID } from '../types';
import { WA_NUMBER, DEFAULT_WA_MESSAGE } from '../constants';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';

const Hero: React.FC = () => {
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(DEFAULT_WA_MESSAGE)}`;
  const goFoodLink = "https://gofood.co.id/mojokerto/restaurant/warung-bakso-dan-mie-ngangeni-kemlagi-02717c29-a2da-4422-b5a7-a53b7d9c7d1f";

  return (
    <section 
      id={SECTION_ID.HOME}
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-32 md:pt-32 md:pb-48 overflow-hidden bg-gradient-to-br from-red-600 to-red-800"
    >
      {/* Texture/Pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="text-white space-y-6 animate-slideUp text-center md:text-left">
          {/* Banner Style Typography */}
          <div className="space-y-2">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter uppercase drop-shadow-md transform -rotate-1">
              Mie Ayam & Bakso Solo
            </h2>
            <h1 className="text-7xl md:text-9xl font-cursive text-yellow-400 text-outline leading-tight transform -rotate-3 p-2 inline-block">
              Ngangeni
            </h1>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-6">
              <span className="bg-white text-red-700 font-bold px-4 py-1 rounded-full text-sm md:text-base shadow-lg transform rotate-2">
                Mie Ayam
              </span>
              <span className="bg-yellow-400 text-red-800 font-bold px-4 py-1 rounded-full text-sm md:text-base shadow-lg transform -rotate-2">
                Mie Pedas
              </span>
              <span className="bg-white text-red-700 font-bold px-4 py-1 rounded-full text-sm md:text-base shadow-lg transform rotate-1">
                Bakso Solo
              </span>
              <span className="bg-yellow-400 text-red-800 font-bold px-4 py-1 rounded-full text-sm md:text-base shadow-lg transform -rotate-1">
                Dimsum
              </span>
            </div>
          </div>
          
          <p className="text-red-100 text-lg md:text-xl max-w-lg mx-auto md:mx-0 font-medium pt-4">
            "Rasanya bikin kangen, harganya bikin seneng." 
            Nikmati sensasi Mie Ayam dengan rasa otentik.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center md:justify-start">
            <a 
              href={goFoodLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-stone-100 text-red-700 px-8 py-4 rounded-full font-black text-xl transition-transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 uppercase tracking-wide border-b-4 border-stone-200 active:border-b-0 active:translate-y-1"
            >
              Order GoFood
              <ShoppingBag size={24} strokeWidth={3} />
            </a>
            <a 
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 hover:bg-yellow-300 text-red-800 px-8 py-4 rounded-full font-black text-xl transition-transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 uppercase tracking-wide border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1"
            >
              Chat WhatsApp
              <ArrowRight size={24} strokeWidth={3} />
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative animate-float md:mt-0 mt-8 flex justify-center md:justify-end">
           <div className="relative z-10 mx-auto max-w-sm md:max-w-md">
             {/* Circular Image Frame */}
             <div className="aspect-square rounded-full border-8 border-yellow-400 shadow-2xl overflow-hidden relative bg-red-800">
                <img 
                  src="https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80" 
                  alt="Mie Ayam Ngangeni" 
                  className="w-full h-full object-cover scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/60 to-transparent"></div>
             </div>
             
             {/* Floating Price Tag */}
             <div className="absolute bottom-10 -left-4 bg-white p-4 rounded-2xl shadow-xl transform rotate-3 border-b-4 border-stone-200">
                <p className="text-stone-500 text-xs font-bold uppercase">Mulai Dari</p>
                <p className="text-red-600 font-black text-3xl">Rp 10.000</p>
             </div>

             {/* Review Badge */}
             <div className="absolute top-10 -right-12 bg-yellow-400 p-3 rounded-full shadow-xl flex items-center gap-1 font-bold text-red-800 transform -rotate-6">
                <Star size={20} className="fill-red-800" />
                <span>5/5 di Google Map</span>
             </div>
           </div>
           
           {/* Background blobs */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-yellow-500/20 rounded-full blur-3xl -z-10 scale-125"></div>
        </div>
      </div>
      
      {/* Wave Divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block w-full h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-stone-50"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;