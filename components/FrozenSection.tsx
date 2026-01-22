import React from 'react';
import { FROZEN_ITEMS, WA_NUMBER } from '../constants';
import { Snowflake, ArrowRight } from 'lucide-react';
import { SECTION_ID } from '../types';

const FrozenSection: React.FC = () => {
  const waLink = (itemName: string) => 
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo, saya mau pesan Frozen Food: ${itemName}`)}`;

  return (
    <section id={SECTION_ID.FROZEN} className="py-20 bg-yellow-400 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          <div className="text-center md:text-left mb-8 md:mb-0">
            <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-3 shadow-md transform -rotate-2">
              <Snowflake size={16} />
              <span>PRODUK BARU</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-cursive text-red-700 text-outline-white drop-shadow-sm">
              Frozen Food
            </h2>
            <p className="text-red-900 font-medium text-lg mt-2 max-w-md">
              Stok kenikmatan Mie Ngangeni di kulkasmu. Praktis, higienis, dan tinggal masak di rumah!
            </p>
          </div>
          
          <div className="hidden md:block">
            <img 
                src="https://cdn-icons-png.flaticon.com/512/3081/3081986.png" 
                alt="Freezer Icon" 
                className="w-32 h-32 opacity-20 rotate-12"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FROZEN_ITEMS.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-4 shadow-xl border-4 border-white transform transition hover:scale-105">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-4 bg-stone-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 bg-red-600 text-white px-3 py-1 rounded-tr-lg font-bold text-sm">
                  Tahan 1 Bulan
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-stone-900 mb-2">{item.name}</h3>
              <p className="text-stone-500 text-sm mb-4 min-h-[40px]">{item.description}</p>
              
              <div className="flex items-center justify-between border-t border-stone-100 pt-4">
                <span className="text-2xl font-black text-red-600">
                   {item.price.toLocaleString('id-ID')}
                </span>
                <a 
                  href={waLink(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 text-white p-3 rounded-xl hover:bg-red-700 transition shadow-lg flex items-center gap-2"
                >
                  <span className="font-bold text-sm">Beli</span>
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrozenSection;