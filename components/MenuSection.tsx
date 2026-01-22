import React, { useState } from 'react';
import { SECTION_ID, MenuItem } from '../types';
import { MENU_ITEMS, WA_NUMBER } from '../constants';
import { Star, Flame, ShoppingBag } from 'lucide-react';

const MenuSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'makanan' | 'minuman' | 'snack'>('all');

  const filteredItems = filter === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  const getWaLink = (item: MenuItem) => {
    const text = `Halo Mie Ngangeni, saya mau pesan ${item.name}`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id={SECTION_ID.MENU} className="py-20 bg-stone-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-red-600 font-bold tracking-wider uppercase text-sm bg-red-100 px-3 py-1 rounded-full">Menu Pilihan</span>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4 font-cursive">Favorit Pelanggan</h2>
          <div className="w-24 h-2 bg-yellow-400 mx-auto rounded-full"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap gap-y-2">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'makanan', label: 'Makanan' },
            { id: 'snack', label: 'Camilan' },
            { id: 'minuman', label: 'Minuman' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-6 py-2 rounded-full font-bold transition-all border-2 ${
                filter === cat.id 
                  ? 'bg-red-600 text-white border-red-600 shadow-lg transform scale-105' 
                  : 'bg-white text-stone-600 border-stone-200 hover:border-red-400 hover:text-red-500'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-stone-100 flex flex-col h-full">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                
                {item.isPopular && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-red-900 text-xs font-black px-3 py-1 rounded-full flex items-center shadow-lg transform rotate-2">
                    <Star size={12} className="mr-1 fill-red-900" /> FAVORIT
                  </div>
                )}
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-stone-900 group-hover:text-red-600 transition-colors">{item.name}</h3>
                  {item.spicyLevel && item.spicyLevel > 0 && (
                    <div className="flex bg-red-50 px-2 py-1 rounded-lg border border-red-100" title={`Tingkat pedas: ${item.spicyLevel}`}>
                      {[...Array(Math.min(item.spicyLevel, 3))].map((_, i) => (
                        <Flame key={i} size={14} className="fill-red-500 text-red-500" />
                      ))}
                    </div>
                  )}
                </div>
                
                <p className="text-stone-500 text-sm mb-6 line-clamp-2">{item.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-dashed border-stone-200">
                  <div className="flex flex-col">
                    <span className="text-xs text-stone-400 font-medium">Harga</span>
                    <span className="text-2xl font-black text-red-600">
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <a 
                    href={getWaLink(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center font-bold gap-2 active:scale-95"
                    aria-label={`Pesan ${item.name}`}
                  >
                    <span>Pesan</span>
                    <ShoppingBag size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;